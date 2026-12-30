package uk.chrisj.photos;

import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/** One picture encrypted, as `ui/src/lib/sealed.js` does it: AES-256-GCM, bound to which picture it is and its size. */
final class Sealed {
    private static final int NONCE = 12;
    private static final int TAG = 128; // bits
    private static final SecureRandom RANDOM = new SecureRandom();

    private Sealed() {}

    static SecretKey key(byte[] given) {
        if (given.length != 32) throw new IllegalArgumentException("a key has 32 bytes");
        return new SecretKeySpec(given, "AES");
    }

    private static Cipher cipher(int mode, SecretKey key, byte[] nonce, String edge, String id) throws GeneralSecurityException {
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(mode, key, new GCMParameterSpec(TAG, nonce));
        cipher.updateAAD((edge + "/" + id).getBytes(StandardCharsets.US_ASCII));
        return cipher;
    }

    static byte[] seal(SecretKey key, String edge, String id, byte[] picture) {
        byte[] nonce = new byte[NONCE];
        RANDOM.nextBytes(nonce);
        try {
            byte[] body = cipher(Cipher.ENCRYPT_MODE, key, nonce, edge, id).doFinal(picture);
            return ByteBuffer.allocate(NONCE + body.length).put(nonce).put(body).array();
        } catch (GeneralSecurityException never) {
            throw new IllegalStateException(never);
        }
    }

    /** Null for anything that `seal` did not make of this picture with this key. */
    static byte[] open(SecretKey key, String edge, String id, byte[] sealed) {
        if (sealed.length < NONCE) return null;
        byte[] nonce = java.util.Arrays.copyOf(sealed, NONCE);
        try {
            return cipher(Cipher.DECRYPT_MODE, key, nonce, edge, id).doFinal(sealed, NONCE, sealed.length - NONCE);
        } catch (GeneralSecurityException other) {
            return null;
        }
    }
}
