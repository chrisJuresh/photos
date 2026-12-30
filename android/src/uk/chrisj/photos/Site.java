package uk.chrisj.photos;

import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLConnection;
import java.nio.ByteBuffer;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Supplier;

/** What the app asks the gallery for itself, with the page's own session. */
final class Site {
    /** The session is over, or there was none. */
    static final class SignedOut extends IOException {}

    /** There is no Wi-Fi to ask by. */
    static final class NoWifi extends IOException {}

    /** Opens a connection by the network that may be used, or throws NoWifi. */
    interface Way {
        URLConnection open(URL url) throws IOException;
    }

    private static final int PATIENCE = 60_000; // ms, of which the server may use some to read its catalogue

    private final String origin;
    private final String agent;
    private final Supplier<String> cookie;
    private final Way way;

    /** `cookie` gives what to send as the session, or null when nobody is signed in. */
    Site(String origin, String agent, Supplier<String> cookie, Way way) {
        this.origin = origin;
        this.agent = agent;
        this.cookie = cookie;
        this.way = way;
    }

    byte[] get(String path, Halt halt) throws IOException {
        String session = cookie.get();
        if (session == null) throw new SignedOut();
        HttpURLConnection asked = (HttpURLConnection) way.open(new URL(origin + path));
        asked.setInstanceFollowRedirects(false);
        asked.setConnectTimeout(PATIENCE);
        asked.setReadTimeout(PATIENCE);
        asked.setUseCaches(false);
        asked.setRequestProperty("Cookie", session);
        asked.setRequestProperty("User-Agent", agent);
        asked.setRequestProperty("X-Who", "1"); // that whose it is will be minded: see `WHO` in `hosted.py`
        halt.add(asked);
        try {
            int status = asked.getResponseCode();
            if (status == 401) throw new SignedOut();
            if (status != 200) throw new IOException(path.split("\\?")[0] + " " + status);
            long length = asked.getContentLengthLong();
            try (InputStream in = asked.getInputStream()) {
                byte[] body = in.readAllBytes();
                if (length >= 0 && body.length != length) throw new IOException("cut short");
                return body;
            }
        } finally {
            halt.remove(asked);
            asked.disconnect();
        }
    }

    /** These pictures, with null for one that is not to be had: each comes after its length in four bytes,
     * which `_cards` in `photolib/hosted.py` writes. */
    List<byte[]> many(int edge, List<String> ids, Halt halt) throws IOException {
        ByteBuffer body = ByteBuffer.wrap(get("/many/" + Kept.nameOf(edge) + "/" + String.join(",", ids), halt));
        List<byte[]> out = new ArrayList<>();
        while (body.remaining() >= 4) {
            int bytes = body.getInt();
            if (bytes < 0 || bytes > body.remaining()) break;
            byte[] one = new byte[bytes];
            body.get(one);
            out.add(bytes == 0 ? null : one);
        }
        // One cut short would be taken for photographs that are not there.
        if (out.size() != ids.size() || body.hasRemaining()) throw new IOException("/many was cut short");
        return out;
    }
}
