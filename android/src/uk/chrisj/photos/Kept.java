package uk.chrisj.photos;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The photographs on this phone, as files only this app can read. Those of one request to the server are
 * one file, a pack, as in `ui/src/lib/packs.js`: one by one they would be a hundred thousand.
 *
 * Each size has a folder, with an index of a line to a pack: its name, then `id:bytes` for each picture in
 * it, in order. A line is added once its pack is whole on the disk. One whose pack is not there counts
 * for nothing.
 */
final class Kept {
    /** A photograph at its own size, which goes above every size in pixels. */
    static final int FULL = Integer.MAX_VALUE;

    /** The phone is full. */
    static final class NoRoom extends IOException {
        NoRoom(Throwable cause) {
            super("could not be written", cause);
        }
    }

    private record Place(String pack, int from, int bytes) {}

    private record Pack(List<String> ids, List<Integer> bytes) {}

    private static final class Size {
        final File folder;
        final Map<String, Pack> packs = new LinkedHashMap<>();
        final Map<String, Place> at = new ConcurrentHashMap<>();

        Size(File folder) {
            this.folder = folder;
        }
    }

    private static final Pattern FOLDER = Pattern.compile("(\\d{1,5}|full)");
    private static final Pattern PICTURE = Pattern.compile("/p/(\\d{1,5}|full)/([0-9a-f]{16})");
    private static final Pattern CARDS = Pattern.compile("/cards/([0-9a-f]{16}(?:,[0-9a-f]{16}){0,63})");
    private static final int CARD = 160;
    private static final String INDEX = "index";

    private final File root;
    private final TreeMap<Integer, Size> sizes = new TreeMap<>();
    private final AtomicInteger made = new AtomicInteger();

    /** Reads what is there, which takes a moment. */
    Kept(File root) {
        this.root = root;
        String[] names = root.list();
        for (String name : names == null ? new String[0] : names) {
            if (FOLDER.matcher(name).matches()) sizes.put(edgeOf(name), read(new File(root, name)));
        }
    }

    static String nameOf(int edge) {
        return edge == FULL ? "full" : String.valueOf(edge);
    }

    static int edgeOf(String name) {
        return name.equals("full") ? FULL : Integer.parseInt(name);
    }

    // --- reading ---------------------------------------------------------------

    /** A picture, or null where it is not here. */
    byte[] picture(int edge, String id) {
        Size size;
        synchronized (this) {
            size = sizes.get(edge);
        }
        Place place = size == null ? null : size.at.get(id);
        if (place == null) return null;
        try (RandomAccessFile pack = new RandomAccessFile(new File(size.folder, place.pack), "r")) {
            byte[] body = new byte[place.bytes];
            pack.seek(place.from);
            pack.readFully(body);
            return body;
        } catch (IOException gone) {
            return null; // dropped a moment ago
        }
    }

    /** What the server would answer at this address, or null if it is not all here. `alone` is that there
     * is no server to ask, when another size does: the next larger, or else the largest there is. */
    byte[] answer(String path, boolean alone) {
        Matcher asked = PICTURE.matcher(path);
        if (asked.matches()) {
            int edge = edgeOf(asked.group(1));
            byte[] here = picture(edge, asked.group(2));
            if (here != null || !alone || edge == FULL) return here; // the page has the next one under it
            for (int other : instead(edge)) if ((here = picture(other, asked.group(2))) != null) return here;
            return null;
        }
        Matcher list = CARDS.matcher(path);
        if (!list.matches()) return null;
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        for (String id : list.group(1).split(",")) {
            byte[] here = picture(CARD, id);
            if (here == null) return null;
            for (int shift = 24; shift >= 0; shift -= 8) out.write(here.length >> shift);
            out.write(here, 0, here.length);
        }
        return out.toByteArray();
    }

    private synchronized List<Integer> instead(int edge) {
        List<Integer> others = new ArrayList<>(sizes.tailMap(edge, false).keySet());
        others.addAll(sizes.headMap(edge, false).descendingKeySet());
        return others;
    }

    // --- keeping ---------------------------------------------------------------
    //
    // One at a time, but for `put`.

    /** Keep no size above this one, and nothing at 0. */
    void dropAbove(int level) {
        List<Size> gone = new ArrayList<>();
        synchronized (this) {
            var above = sizes.tailMap(level, false);
            gone.addAll(above.values());
            above.clear();
        }
        for (Size size : gone) {
            // Without its index first, so that one cut short leaves nothing that is thought to be here.
            new File(size.folder, INDEX).delete();
            for (File file : files(size.folder)) file.delete();
            size.folder.delete();
        }
    }

    /** Whether nothing is here, by the disk and not by what was read of it. */
    boolean empty() {
        String[] names = root.list();
        return names != null && names.length == 0;
    }

    /** Drop what has left the gallery, and say what is missing, in the gallery's order. */
    List<String> owed(int edge, List<String> gallery) throws NoRoom {
        Size size;
        synchronized (this) {
            size = sizes.computeIfAbsent(edge, one -> new Size(new File(root, nameOf(one))));
        }
        size.folder.mkdirs();
        Set<String> wanted = new HashSet<>(gallery);
        List<String> spoilt = new ArrayList<>();
        size.packs.forEach((name, pack) -> {
            if (!wanted.containsAll(pack.ids)) spoilt.add(name);
        });
        for (String name : spoilt) {
            List<String> stay = new ArrayList<>();
            List<byte[]> bodies = new ArrayList<>();
            for (String id : size.packs.get(name).ids) {
                Place place = size.at.get(id);
                if (place == null || !place.pack.equals(name)) continue;
                byte[] body = wanted.contains(id) ? picture(edge, id) : null;
                if (body == null) {
                    size.at.remove(id);
                } else {
                    stay.add(id);
                    bodies.add(body);
                }
            }
            try {
                if (!stay.isEmpty()) put(edge, stay, bodies);
            } catch (NoRoom full) {
                stay.forEach(size.at::remove); // fetched again, when there is
            }
            size.packs.remove(name);
        }
        // Dropped just now, or half written by an app that was stopped.
        boolean strays = !spoilt.isEmpty();
        for (File file : files(size.folder)) {
            if (!file.getName().equals(INDEX) && !size.packs.containsKey(file.getName())) strays |= file.delete();
        }
        if (strays) rewrite(size);
        List<String> missing = new ArrayList<>();
        for (String id : gallery) if (!size.at.containsKey(id)) missing.add(id);
        return missing;
    }

    /** Keep these. Several may at once. */
    void put(int edge, List<String> ids, List<byte[]> bodies) throws NoRoom {
        Size size;
        synchronized (this) {
            size = sizes.get(edge);
        }
        String name = Long.toString(System.currentTimeMillis(), 36) + "-" + made.incrementAndGet();
        Pack pack = new Pack(ids, bodies.stream().map(body -> body.length).toList());
        File part = new File(size.folder, name + ".part");
        try {
            try (FileOutputStream out = new FileOutputStream(part)) {
                for (byte[] body : bodies) out.write(body);
                out.getFD().sync();
            }
            if (!part.renameTo(new File(size.folder, name))) throw new IOException("rename");
            synchronized (size) {
                try (FileOutputStream out = new FileOutputStream(new File(size.folder, INDEX), true)) {
                    out.write(line(name, pack));
                }
                place(size, name, pack);
            }
        } catch (IOException cause) {
            part.delete();
            throw new NoRoom(cause);
        }
    }

    private static void place(Size size, String name, Pack pack) {
        size.packs.put(name, pack);
        int from = 0;
        for (int i = 0; i < pack.ids.size(); i++) {
            size.at.put(pack.ids.get(i), new Place(name, from, pack.bytes.get(i)));
            from += pack.bytes.get(i);
        }
    }

    private static byte[] line(String name, Pack pack) {
        StringBuilder out = new StringBuilder(name);
        for (int i = 0; i < pack.ids.size(); i++) out.append(' ').append(pack.ids.get(i)).append(':').append(pack.bytes.get(i));
        return out.append('\n').toString().getBytes(StandardCharsets.US_ASCII);
    }

    private static Size read(File folder) {
        Size size = new Size(folder);
        Map<String, Long> there = new HashMap<>();
        for (File file : files(folder)) there.put(file.getName(), file.length());
        String text;
        try {
            text = new String(Files.readAllBytes(new File(folder, INDEX).toPath()), StandardCharsets.US_ASCII);
        } catch (IOException none) {
            return size;
        }
        boolean whole = text.isEmpty() || text.endsWith("\n");
        for (String line : text.split("\n")) {
            String[] parts = line.split(" ");
            List<String> ids = new ArrayList<>();
            List<Integer> bytes = new ArrayList<>();
            try {
                for (String one : Arrays.asList(parts).subList(1, parts.length)) {
                    ids.add(one.substring(0, 16));
                    bytes.add(Integer.parseInt(one.substring(17)));
                }
            } catch (RuntimeException torn) {
                whole = false; // the phone went off while it was written
                continue;
            }
            long sum = bytes.stream().mapToLong(one -> one).sum();
            if (sum > 0 && there.getOrDefault(parts[0], -1L) == sum) place(size, parts[0], new Pack(ids, bytes));
        }
        if (!whole) rewrite(size); // or the next line would be joined to it
        return size;
    }

    private static void rewrite(Size size) {
        File part = new File(size.folder, INDEX + ".part");
        synchronized (size) {
            try {
                try (FileOutputStream out = new FileOutputStream(part)) {
                    for (var pack : size.packs.entrySet()) out.write(line(pack.getKey(), pack.getValue()));
                    out.getFD().sync();
                }
                Files.move(part.toPath(), new File(size.folder, INDEX).toPath(), StandardCopyOption.REPLACE_EXISTING);
            } catch (IOException full) {
                part.delete(); // the old one still holds, but for packs that are gone, which it passes over
            }
        }
    }

    private static File[] files(File folder) {
        File[] found = folder.listFiles();
        return found == null ? new File[0] : found;
    }
}
