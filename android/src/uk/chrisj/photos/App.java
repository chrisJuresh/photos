package uk.chrisj.photos;

import android.app.Application;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.text.format.Formatter;
import android.util.Log;
import android.webkit.CookieManager;
import android.webkit.WebSettings;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.HexFormat;
import java.util.List;
import java.util.TreeMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.FutureTask;
import java.util.concurrent.locks.ReentrantLock;
import java.util.function.Consumer;
import java.util.function.Supplier;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** What the window and the downloads share: what is kept, how far along it is, and whether it is locked. */
public final class App extends Application {
    static final int DOWNLOAD = 1; // the jobs, and the notification of the first
    static final int LOOK = 2;
    static final int TOLD = 3;
    static final int REST = 4;
    static final int UPDATE = 5; // the last two look for a later version of the app, the second soon after it was closed
    static final int SOON = 6;
    static final int LATER = 7; // the notification that there is one
    private static final String CHANNEL = "keeping";
    private static final String SESSION = "__Host-photos=";
    private static final String OWNER = ""; // what the server calls them, and an account by its id
    private static final long SPARE = 1_000_000_000; // bytes left free, near what Android calls a full phone
    private static final long HERE = 30_000_000; // bytes fetched with no more ado while the app is open
    private static final long PAUSE = 5_000; // ms
    private static final long EVERY = 6 * 60 * 60_000L; // ms between looks for new photographs with the app closed
    private static final long CLOSED = 15 * 60_000L; // ms after which nobody is likely to be coming straight back
    private static final long NOTED = 1_000; // ms between saying how far it is

    private final ExecutorService aside = Executors.newSingleThreadExecutor();
    private final ReentrantLock running = new ReentrantLock();
    private final ReentrantLock updating = new ReentrantLock(); // taken before `running`
    private FutureTask<Kept> reading;
    private File root;
    private SharedPreferences notes;
    private volatile Halt halt = new Halt();
    private volatile Consumer<String> page = state -> {};
    private volatile String agent;
    private volatile String minded; // the session the server said whose it is, by its digest, or ""
    private volatile int locks;
    private volatile boolean shown; // that the app is on the screen
    private volatile boolean lost; // that the last halt was for want of Wi-Fi

    private String state;
    private long done;
    private long total;
    private long said;

    @Override
    public void onCreate() {
        super.onCreate();
        notes = getSharedPreferences("notes", MODE_PRIVATE);
        minded = notes.getString("minded", "");
        state = notes.getString("state", "");
        done = notes.getLong("done", 0);
        total = notes.getLong("total", 0);
        root = new File(getNoBackupFilesDir(), "pictures");
        root.mkdirs();
        reading = new FutureTask<>(() -> {
            Kept kept = new Kept(root);
            synchronized (this) {
                byte[] key = minded.isEmpty() ? null : Locker.open(notes.getString("key", ""));
                if (key != null) kept.open(key);
                else minded = ""; // the server gives it again
            }
            return kept;
        });
        new Thread(reading, "reading").start();
        NotificationChannel channel = new NotificationChannel(CHANNEL, "Keeping photos", NotificationManager.IMPORTANCE_LOW);
        channel.setShowBadge(false);
        getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }

    private Kept kept() {
        try {
            return reading.get();
        } catch (Exception broken) {
            throw new IllegalStateException(broken);
        }
    }

    // --- the lock --------------------------------------------------------------

    /** The session's cookie, which the page's own sign-in left, or null. */
    private String session() {
        String all = CookieManager.getInstance().getCookie(Built.ORIGIN);
        for (String one : all == null ? new String[0] : all.split("; *")) {
            if (one.startsWith(SESSION) && one.length() > SESSION.length()) return one;
        }
        return null;
    }

    private static String digest(String session) {
        try {
            byte[] sum = MessageDigest.getInstance("SHA-256").digest(session.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(sum);
        } catch (NoSuchAlgorithmException never) {
            throw new IllegalStateException(never);
        }
    }

    /** Whether whoever is signed in is who the pictures were kept for, and their key is here. Nothing that is kept is shown before
     * the server has said so. */
    boolean open() {
        String session = session();
        return session != null && digest(session).equals(minded);
    }

    /** Shows nothing until the server says that the session holds, and whose it is, and gives the key again: with
     * that deleted, whoever has the phone can read none of it. */
    void lock() {
        halt.now();
        synchronized (this) {
            locks++;
            minded = "";
            notes.edit().putString("minded", minded).remove("key").commit();
            Locker.forget();
        }
        if (reading.isDone()) kept().close(); // or it is still to look whether there is a key
    }

    /** `lock`, by somebody who signs out: nothing is fetched, nor asked for, until they are back. */
    void leave() {
        lock();
        jobs().cancelAll();
    }

    /** `leave`, before the server has heard of it. */
    void leaving() {
        leave();
        notes.edit().putBoolean("drop", true).commit();
    }

    /** `leave`, by the server's word. What was kept before it was encrypted goes if somebody signed out, as there
     * is no locking it. If the app is closed first, it does when this is next said. */
    void left() {
        leave();
        if (!notes.getBoolean("drop", false)) return;
        aside.execute(() -> {
            running.lock();
            try {
                kept().dropPlain();
            } finally {
                running.unlock();
            }
            notes.edit().remove("drop").commit();
        });
    }

    /** Asks the server whose session this is, by whatever connection there is, and for the key, and opens what
     * is kept to them. Null if it did, or why not. */
    private Keeper.End mind() {
        int since = locks;
        String session = session();
        if (session == null) {
            lock(); // it ran out, and the key may still be here
            return Keeper.End.SIGNED_OUT;
        }
        Kept kept = kept();
        byte[] key;
        try {
            Site site = site(connectivity().getActiveNetwork(), false, () -> session);
            String who = asked(site, "/api/mark").optString("who", OWNER);
            if (!who.equals(notes.getString("whose", OWNER))) {
                if (since != locks || !handOver(who)) return Keeper.End.HALTED;
                since++; // its own
            }
            JSONObject given = asked(site, "/api/key");
            if (!given.getString("who").equals(who)) return Keeper.End.HALTED;
            key = HexFormat.of().parseHex(given.getString("key"));
        } catch (Site.SignedOut over) {
            if (since == locks) lock();
            return Keeper.End.SIGNED_OUT;
        } catch (IOException | JSONException | IllegalArgumentException still) {
            return Keeper.End.OFFLINE;
        }
        synchronized (this) {
            if (since != locks) return Keeper.End.HALTED;
            kept.open(key);
            minded = digest(session);
            notes.edit().putString("minded", minded).putString("key", Locker.close(key)).commit();
        }
        return null;
    }

    private static JSONObject asked(Site site, String path) throws IOException, JSONException {
        return new JSONObject(new String(site.get(path, new Halt()), StandardCharsets.UTF_8));
    }

    /** Somebody else has signed in, who may not be allowed what the last one was: nothing of theirs stays.
     * False if some of it would not go, and then it stays locked. */
    private boolean handOver(String who) {
        lock();
        running.lock(); // once the last one has stopped
        try {
            kept().dropAbove(0);
            if (!kept().empty()) return false;
        } finally {
            running.unlock();
        }
        notes.edit().putString("whose", who).commit();
        show("", 0, 0);
        return true;
    }

    // --- pictures --------------------------------------------------------------

    /** What is kept of what this address answers with, or null for the server to answer. */
    byte[] answer(String path) {
        if (!path.startsWith("/p/") && !path.startsWith("/cards/") || !open()) return null;
        return kept().answer(path, connectivity().getActiveNetwork() == null);
    }

    // --- keeping ---------------------------------------------------------------

    /** The largest size to keep, or 0. */
    int level() {
        return notes.getInt("level", 0);
    }

    void keep(int level) {
        notes.edit().putInt("level", level).putString("state", "").remove("told").commit();
        halt.now();
        jobs().cancel(DOWNLOAD);
        show(level == 0 ? "" : "working", 0, 0);
        aside.execute(() -> {
            running.lock(); // once the last one has stopped
            try {
                kept().dropAbove(level()); // now, and not when there is Wi-Fi: it may be to free some space
            } finally {
                running.unlock();
            }
            look();
        });
    }

    /** The page is open, and the server told it that somebody is signed in. */
    void sync() {
        aside.execute(this::look);
    }

    private void look() {
        boolean open = open() || mind() == null;
        int level = level();
        if (open && jobs().getPendingJob(UPDATE) == null) {
            jobs().schedule(job(UPDATE).setPeriodic(EVERY).setRequiresBatteryNotLow(true).build());
        }
        if (level == 0) {
            for (int id : new int[] {DOWNLOAD, LOOK, REST}) jobs().cancel(id);
            if (!running.tryLock()) return;
            try {
                kept().dropAbove(0);
            } finally {
                running.unlock();
            }
            show("", 0, 0);
            return;
        }
        if (!open) return;
        if (jobs().getPendingJob(LOOK) == null) {
            jobs().schedule(job(LOOK).setPeriodic(EVERY).setRequiresBatteryNotLow(true).build());
        }
        if (running.isLocked() || !sealOver()) return; // it is being seen to
        Network network = connectivity().getActiveNetwork();
        if (!free(network)) {
            if (!state().equals("kept")) {
                later();
                show("wifi", done, total);
            }
            return;
        }
        Keeper.End end = run(network, HERE, false);
        if (end == Keeper.End.MORE || end == Keeper.End.OFFLINE || end == Keeper.End.WIFI) later();
    }

    /** Encrypts what was kept before it was encrypted, for which it needs no connection. False if it was stopped
     * or the phone is full. */
    private boolean sealOver() {
        if (!kept().plain()) return true;
        if (!running.tryLock()) return false;
        try {
            Halt mine = halt = new Halt();
            if (!open()) return false;
            String was = state();
            long here = done;
            long all = total;
            show("sealing", 0, 0);
            kept().sealOver(mine, (done, total) -> far("sealing", done, total, false));
            notes.edit().remove("drop").commit(); // by a sign-out that did not get through: there is nothing left to drop
            show(was, here, all);
            return true;
        } catch (Kept.NoRoom full) {
            show("full", 0, 0);
            return false;
        } catch (IOException stopped) {
            return false;
        } finally {
            running.unlock();
        }
    }

    /** Has the system go on with it, whether or not the app is open. It has to be asked while it is. Asked
     * again, it forgets how often it was stopped, after which it waits for hours. */
    private void later() {
        if (jobs().schedule(job(DOWNLOAD).setUserInitiated(true).build()) == JobScheduler.RESULT_SUCCESS) return;
        jobs().schedule(job(REST).build()); // the app was closed meanwhile
    }

    /** It goes on after the phone was restarted, and by Wi-Fi that nobody pays for by the byte alone. */
    private JobInfo.Builder job(int id) {
        NetworkRequest wifi = new NetworkRequest.Builder()
                .addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
                .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                .addCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
                .addCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED)
                .removeCapability(NetworkCapabilities.NET_CAPABILITY_NOT_VPN)
                .build();
        return new JobInfo.Builder(id, new ComponentName(this, Work.class)).setRequiredNetwork(wifi).setPersisted(true);
    }

    /** Whether this network is Wi-Fi that nobody pays for by the byte. */
    boolean free(Network network) {
        NetworkCapabilities can = network == null ? null : connectivity().getNetworkCapabilities(network);
        return can != null
                && can.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                && !can.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                && can.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED);
    }

    /** Fetches by this network, unless that is being done already, which is null. `noticed` is that the
     * notification says how far it is. */
    Keeper.End run(Network network, long most, boolean noticed) {
        if (!running.tryLock()) return null;
        try {
            if (level() == 0) return Keeper.End.HALTED;
            Keeper.End shut = open() ? null : mind();
            if (shut != null) return shut;
            if (!sealOver()) return Keeper.End.HALTED;
            Halt mine = halt = new Halt();
            lost = false;
            int locksBefore = locks;
            show("working", done, total);
            Keeper.End end = new Keeper(kept(), root, SPARE, PAUSE)
                    .run(level(), most, site(network, true, this::session), App::read, mine,
                            (done, total) -> far("working", done, total, noticed && !mine.halted()));
            if (end == Keeper.End.SIGNED_OUT && locksBefore == locks) lock();
            if (end == Keeper.End.KEPT) notes.edit().remove("told").apply();
            show(
                    switch (end) {
                        case KEPT -> "kept";
                        case FULL -> "full";
                        case WIFI -> "wifi";
                        case OFFLINE -> "offline";
                        // Somebody else goes on with it, and says so.
                        case MORE, HALTED, SIGNED_OUT -> level() == 0 ? "" : lost ? "wifi" : "working";
                    },
                    done,
                    total);
            return end;
        } finally {
            running.unlock();
        }
    }

    /** Ends what is being fetched, for want of Wi-Fi or not. It is gone on with where it stopped. */
    void stop(boolean lost) {
        this.lost = lost;
        halt.now();
    }

    // --- a later version of the app --------------------------------------------

    /** Whether Android lets the app install one with nobody asked. The owner allows it once. */
    boolean updates() {
        return getPackageManager().canRequestPackageInstalls();
    }

    void shown(boolean shown) {
        this.shown = shown;
        if (shown) jobs().cancel(SOON);
        else if (open()) soon();
    }

    /** Looks for one once the app has been closed for a while. */
    void soon() {
        jobs().schedule(job(SOON).setMinimumLatency(CLOSED).build());
    }

    /** Fetches one, if the server has it, and installs it, unless the app is in use. The server gives it to nobody but
     * the owner. */
    void update(Network network) {
        if (shown || !open() && mind() != null || !updating.tryLock()) return;
        try {
            Update later = new Update(this);
            if (!later.take(site(network, true, this::session).get("/app", new Halt()))) return;
            if (!running.tryLock()) {
                soon(); // photographs are being fetched, or only looked for
                return;
            }
            try {
                if (later.install(() -> !shown && open()) != null) notifications().notify(LATER, newer());
            } finally {
                running.unlock();
            }
        } catch (IOException none) {
            Log.i("photos", "no update: " + none); // or no Wi-Fi, or Android refused it: it is looked for again
        } finally {
            updating.unlock();
        }
    }

    /** Installs one, as the owner has asked for it: the one that is here, or with `fetch` the server's, by whatever
     * connection there is. What `ask` is given is Android's own question. */
    void install(boolean fetch, Consumer<Intent> ask) {
        new Thread(() -> {
            String came = "failed"; // unless it is installed, which ends this process
            updating.lock();
            try {
                Update later = new Update(this);
                if (fetch) later.take(site(connectivity().getActiveNetwork(), false, this::session).get("/app", new Halt()));
                if (!later.here()) return;
                stop(false);
                running.lock();
                try {
                    Intent question = later.install(() -> true);
                    if (question != null) ask.accept(question);
                    came = "";
                } finally {
                    running.unlock();
                }
            } catch (IOException refused) {
                Log.w("photos", refused);
            } finally {
                updating.unlock();
                if (fetch) page.accept("{\"updating\":\"" + came + "\"}");
            }
            sync();
        }, "install").start();
    }

    /** This is the later one. A download that was under way goes on, as does looking for photographs and for the next,
     * unless nobody is signed in. */
    void updated() {
        new Update(this).drop();
        notifications().cancel(LATER);
        if (session() == null) return;
        if (level() > 0 && !state().equals("kept")) jobs().schedule(job(REST).build());
        for (int id : level() > 0 ? new int[] {LOOK, UPDATE} : new int[] {UPDATE}) {
            if (jobs().getPendingJob(id) == null) jobs().schedule(job(id).setPeriodic(EVERY).setRequiresBatteryNotLow(true).build());
        }
    }

    private Site site(Network network, boolean wifi, Supplier<String> cookie) {
        if (agent == null) agent = WebSettings.getDefaultUserAgent(this);
        return new Site(Built.ORIGIN, agent, cookie, url -> {
            // By that network and no other, so that nothing goes over mobile data when Wi-Fi is lost.
            if (network == null || wifi && !free(network)) throw new Site.NoWifi();
            return network.openConnection(url);
        });
    }

    private static List<Keeper.Size> read(byte[] answer) throws IOException {
        try {
            JSONObject told = new JSONObject(new String(answer, StandardCharsets.UTF_8));
            TreeMap<Integer, Long> bytes = new TreeMap<>();
            JSONObject given = told.getJSONObject("bytes");
            for (String edge : (Iterable<String>) given::keys) bytes.put(Integer.parseInt(edge), given.getLong(edge));
            JSONObject full = told.optJSONObject("full");
            return Keeper.sizes(
                    strings(told.getJSONArray("photos")),
                    bytes,
                    full == null ? null : full.getLong("bytes"),
                    full == null ? List.of() : strings(full.getJSONArray("without")));
        } catch (JSONException | NumberFormatException odd) {
            throw new IOException("/api/pictures", odd);
        }
    }

    private static List<String> strings(JSONArray given) throws JSONException {
        List<String> out = new ArrayList<>(given.length());
        for (int i = 0; i < given.length(); i++) out.add(given.getString(i));
        return out;
    }

    // --- saying how far it is --------------------------------------------------

    /** Has `page` told whenever it changes. */
    void tell(Consumer<String> page) {
        this.page = page;
    }

    synchronized String state() {
        return state;
    }

    synchronized String told() {
        try {
            return new JSONObject().put("state", state).put("done", done).put("total", total).toString();
        } catch (JSONException never) {
            throw new IllegalStateException(never);
        }
    }

    private void far(String state, long done, long total, boolean noticed) {
        synchronized (this) {
            this.done = done;
            this.total = total;
            long now = System.currentTimeMillis();
            if (Math.abs(now - said) < NOTED) return;
            said = now;
        }
        show(state, done, total);
        if (noticed) notifications().notify(DOWNLOAD, progress());
    }

    private void show(String state, long done, long total) {
        synchronized (this) {
            this.state = state;
            this.done = done;
            this.total = total;
            notes.edit().putString("state", state).putLong("done", done).putLong("total", total).apply();
        }
        page.accept(told());
    }

    synchronized Notification progress() {
        String far = total == 0
                ? "Starting…"
                : Formatter.formatShortFileSize(this, done) + " of " + Formatter.formatShortFileSize(this, total);
        return notification("Downloading photos", far)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setProgress(1000, total == 0 ? 0 : (int) (1000 * done / total), total == 0)
                .build();
    }

    /** What the owner has to see to, who may not have the app open. Once, and not at every look. */
    void say(Keeper.End end) {
        if (end.name().equals(notes.getString("told", ""))) return;
        notes.edit().putString("told", end.name()).apply();
        String text = end == Keeper.End.FULL ? "This phone is full. Choose a smaller size to free some space." : "Sign in again to go on.";
        notifications().notify(TOLD, notification("Photos stopped downloading", text).setAutoCancel(true).build());
    }

    /** It leads to `install`, by way of the window, as Android asks nothing of somebody who is not looking. */
    private Notification newer() {
        Intent install = new Intent(Shell.INSTALL, null, this, Shell.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return notification("There is a newer version of this app", "Tap to install it.")
                .setOnlyAlertOnce(true)
                .setAutoCancel(true)
                .setContentIntent(PendingIntent.getActivity(this, 0, install, PendingIntent.FLAG_IMMUTABLE))
                .build();
    }

    private Notification.Builder notification(String title, String text) {
        Intent open = new Intent(this, Shell.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return new Notification.Builder(this, CHANNEL)
                .setSmallIcon(R.drawable.small)
                .setContentTitle(title)
                .setContentText(text)
                .setContentIntent(PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE));
    }

    NotificationManager notifications() {
        return getSystemService(NotificationManager.class);
    }

    private JobScheduler jobs() {
        return getSystemService(JobScheduler.class);
    }

    private ConnectivityManager connectivity() {
        return getSystemService(ConnectivityManager.class);
    }
}
