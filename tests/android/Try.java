package uk.chrisj.photos;

import java.io.File;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HexFormat;
import java.util.List;
import java.util.TreeMap;

/** What `tests/test_android.py` asks of the app's own classes, a line at a time, answered a line at a time.
 * Android's are not here, so its JSON reader is not either: the sizes come as lines of the answer. */
final class Try {
    public static void main(String[] args) throws Exception {
        File root = new File(args[0]);
        Kept kept = new Kept(root);
        byte[] key = new byte[32];
        kept.open(key);
        for (String line; (line = readLine()) != null; ) {
            String[] ask = line.split(" ", -1);
            String said =
                    switch (ask[0]) {
                        case "owed" -> String.join(",", kept.owed(Kept.edgeOf(ask[1]), list(ask[2])));
                        case "put" -> {
                            List<byte[]> bodies = new ArrayList<>();
                            for (String body : list(ask[3])) bodies.add(body.getBytes(StandardCharsets.US_ASCII));
                            kept.put(Kept.edgeOf(ask[1]), list(ask[2]), bodies);
                            yield "";
                        }
                        case "answer" -> {
                            byte[] body = kept.answer(ask[1], Boolean.parseBoolean(ask[2]));
                            yield body == null ? "none" : HexFormat.of().formatHex(body);
                        }
                        case "drop" -> {
                            kept.dropAbove(Kept.edgeOf(ask[1]));
                            yield "";
                        }
                        case "empty" -> String.valueOf(kept.empty());
                        case "reopen" -> {
                            kept = new Kept(root);
                            if (key != null) kept.open(key);
                            yield "";
                        }
                        case "key" -> { // KEY, or nothing to lock them
                            key = ask[1].isEmpty() ? null : HexFormat.of().parseHex(ask[1]);
                            if (key == null) kept.close();
                            else kept.open(key);
                            yield "";
                        }
                        case "seal" -> {
                            long[] far = {0, 0};
                            kept.sealOver(new Halt(), (done, total) -> {
                                far[0] = done;
                                far[1] = total;
                            });
                            yield far[0] + " " + far[1];
                        }
                        case "plain" -> {
                            kept.dropPlain();
                            yield "";
                        }
                        case "once" -> String.valueOf(Keeper.atOnce(Kept.edgeOf(ask[1])));
                        case "run" -> run(kept, root, ask);
                        case "get" -> new String(site(ask[1], ask[2], new int[] {1}).get(ask[3], new Halt()), StandardCharsets.UTF_8);
                        default -> throw new IllegalArgumentException(line);
                    };
            System.out.println("= " + said);
        }
    }

    /** run LEVEL MOST SPARE WIFI ORIGIN COOKIE: how it ended, and how far it said it was. */
    private static String run(Kept kept, File root, String[] ask) throws Exception {
        long[] far = {0, 0};
        int[] left = {Integer.parseInt(ask[4])}; // requests before the Wi-Fi goes
        Site site = site(ask[5], ask[6], left);
        Keeper.End end = new Keeper(kept, root, Long.parseLong(ask[3]), 1)
                .run(Kept.edgeOf(ask[1]), Long.parseLong(ask[2]), site, Try::read, new Halt(), (done, total) -> {
                    far[0] = done;
                    far[1] = total;
                });
        return end + " " + far[0] + " " + far[1];
    }

    private static Site site(String origin, String cookie, int[] left) {
        return new Site(origin, "try", () -> cookie.isEmpty() ? null : cookie, url -> {
            synchronized (left) {
                if (left[0]-- <= 0) throw new Site.NoWifi();
            }
            var asked = new URL(url.toString()).openConnection();
            asked.setRequestProperty("Host", "gallery.test"); // allowed by a flag that the test gives
            return asked;
        });
    }

    /** Only as much of the answer as there is no reader for here, by hand. */
    private static List<Keeper.Size> read(byte[] answer) {
        String told = new String(answer, StandardCharsets.UTF_8);
        TreeMap<Integer, Long> bytes = new TreeMap<>();
        for (String one : between(told, "\"bytes\":{", "}").split(",")) {
            String[] pair = one.replace("\"", "").split(":");
            bytes.put(Integer.parseInt(pair[0]), Long.parseLong(pair[1]));
        }
        List<String> photos = list(between(told, "\"photos\":[", "]").replace("\"", ""));
        if (!told.contains("\"full\"")) return Keeper.sizes(photos, bytes, null, List.of());
        Long full = Long.parseLong(between(told, "\"full\":{\"bytes\":", ","));
        return Keeper.sizes(photos, bytes, full, list(between(told, "\"without\":[", "]").replace("\"", "")));
    }

    private static String between(String text, String from, String to) {
        int at = text.indexOf(from) + from.length();
        return text.substring(at, text.indexOf(to, at));
    }

    private static List<String> list(String given) {
        return given.isEmpty() ? List.of() : Arrays.asList(given.split(","));
    }

    private static String readLine() throws Exception {
        StringBuilder out = new StringBuilder();
        for (int c; (c = System.in.read()) != '\n'; out.append((char) c)) if (c < 0) return null;
        return out.toString().replace("\r", "");
    }
}
