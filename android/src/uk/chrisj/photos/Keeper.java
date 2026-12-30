package uk.chrisj.photos;

import java.io.File;
import java.io.IOException;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Queue;
import java.util.Set;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.BiConsumer;

/**
 * Brings what is kept in step with the gallery: fetches what is new and drops what has left it. The same
 * as `ui/src/lib/keeper.js` does in a browser, but that this needs no page to be open.
 */
final class Keeper {
    /** One size there is, about how many bytes it is altogether, and the photographs that have it. */
    record Size(int edge, long bytes, List<String> photos) {}

    /** Reads the answer to `/api/pictures`: its sizes, smallest first. */
    interface Reader {
        List<Size> read(byte[] answer) throws IOException;
    }

    /** How it ended, by the names `PhoneKeep.svelte` knows them by, and three that it is not. */
    enum End { KEPT, WIFI, OFFLINE, FULL, SIGNED_OUT, HALTED, MORE }

    private record Job(int edge, List<String> ids, long each) {}

    private static final int REQUESTS = 4;
    private static final int TRIES = 5; // in a row, with nothing fetched in between

    private final Kept kept;
    private final File root;
    private final long spare; // bytes to leave free on the phone, which works badly without
    private final long pause; // ms before the second try, and twice that before the next

    Keeper(Kept kept, File root, long spare, long pause) {
        this.kept = kept;
        this.root = root;
        this.spare = spare;
        this.pause = pause;
    }

    /** `most` is how many bytes to fetch: with more to do it fetches none and ends in MORE. `far` is told
     * how many bytes are here, and of how many. */
    End run(int level, long most, Site site, Reader reader, Halt halt, BiConsumer<Long, Long> far) {
        for (int failed = 0; ; ) {
            long[] fetched = {0};
            try {
                return pass(level, most, site, reader, halt, far, fetched);
            } catch (Site.SignedOut over) {
                return End.SIGNED_OUT;
            } catch (Site.NoWifi none) {
                return halt.halted() ? End.HALTED : End.WIFI;
            } catch (Kept.NoRoom full) {
                return halt.halted() ? End.HALTED : End.FULL;
            } catch (IOException lost) {
                if (halt.halted()) return End.HALTED;
                failed = fetched[0] > 0 ? 1 : failed + 1;
                if (failed >= TRIES) return End.OFFLINE;
            }
            try {
                halt.rest(pause << (failed - 1));
            } catch (InterruptedException stop) {
                return End.HALTED;
            }
            if (halt.halted()) return End.HALTED;
        }
    }

    private End pass(int level, long most, Site site, Reader reader, Halt halt, BiConsumer<Long, Long> far, long[] fetched)
            throws IOException {
        kept.dropAbove(level);
        if (level == 0) return End.KEPT;
        Queue<Job> work = new ArrayDeque<>();
        long done = 0;
        long total = 0;
        for (Size size : reader.read(site.get("/api/pictures", halt))) {
            if (size.edge > level || size.photos.isEmpty()) continue;
            List<String> missing = kept.owed(size.edge, size.photos);
            long each = size.bytes / size.photos.size();
            total += size.bytes;
            done += each * (size.photos.size() - missing.size());
            int once = atOnce(size.edge);
            for (int at = 0; at < missing.size(); at += once) {
                work.add(new Job(size.edge, missing.subList(at, Math.min(missing.size(), at + once)), each));
            }
        }
        long all = total;
        long[] here = {done};
        far.accept(done, all);
        if (work.isEmpty()) return End.KEPT;
        room(); // before anybody is told that it goes on
        if (all - done > most) return End.MORE;

        // When one fails the others stop too, and are waited for: they may be in the middle of a pack.
        AtomicReference<IOException> failed = new AtomicReference<>();
        List<Thread> threads = new ArrayList<>();
        for (int i = 0; i < REQUESTS; i++) {
            Thread thread = new Thread(() -> {
                try {
                    for (Job job; failed.get() == null; ) {
                        synchronized (work) {
                            job = work.poll();
                        }
                        if (job == null) return;
                        int came = bring(job, site, halt);
                        synchronized (here) {
                            fetched[0] += came;
                            far.accept(here[0] += job.each * job.ids.size(), all);
                        }
                    }
                } catch (IOException error) {
                    failed.compareAndSet(null, error);
                }
            }, "keep-" + i);
            threads.add(thread);
            thread.start();
        }
        for (Thread thread : threads) {
            for (boolean over = false; !over; ) {
                try {
                    thread.join();
                    over = true;
                } catch (InterruptedException stop) {
                    halt.now();
                }
            }
        }
        if (failed.get() != null) throw failed.get();
        far.accept(all, all);
        return End.KEPT;
    }

    private void room() throws Kept.NoRoom {
        if (root.getUsableSpace() < spare) throw new Kept.NoRoom(null);
    }

    /** How many came. */
    private int bring(Job job, Site site, Halt halt) throws IOException {
        room();
        List<byte[]> came = site.many(job.edge, job.ids, halt);
        // One that is not to be had is asked for again next time: the next backup may bring it.
        List<String> ids = new ArrayList<>();
        List<byte[]> bodies = new ArrayList<>();
        for (int i = 0; i < came.size(); i++) {
            if (came.get(i) == null) continue;
            ids.add(job.ids.get(i));
            bodies.add(came.get(i));
        }
        if (halt.halted()) throw new Halt.Halted();
        if (!ids.isEmpty()) kept.put(job.edge, ids, bodies);
        return ids.size();
    }

    /** How many pictures to ask for at once, as `atOnce` in `ui/src/lib/kept.js`. */
    static int atOnce(int edge) {
        return edge <= 384 ? 64 : edge <= 768 ? 32 : edge <= 1536 ? 12 : 4;
    }

    /** The sizes of an answer: every photograph has each, but for `without`, which have none of their own size. */
    static List<Size> sizes(List<String> photos, java.util.SortedMap<Integer, Long> bytes, Long full, List<String> without) {
        List<Size> out = new ArrayList<>();
        bytes.forEach((edge, all) -> out.add(new Size(edge, all, photos)));
        if (full != null) {
            Set<String> none = new HashSet<>(without);
            out.add(new Size(Kept.FULL, full, photos.stream().filter(id -> !none.contains(id)).toList()));
        }
        return out;
    }
}
