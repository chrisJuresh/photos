package uk.chrisj.photos;

import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.security.Key;
import java.security.KeyStore;
import java.util.Arrays;
import java.util.HexFormat;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.spec.GCMParameterSpec;

/** Holds the key of the photographs between one start of the app and the next, encrypted by a key that never
 * leaves the phone's own keystore. Once that one is deleted nothing left on the phone opens the photographs. */
final class Locker {
    private static final String STORE = "AndroidKeyStore";
    private static final String NAME = "kept";
    private static final String HOW = "AES/GCM/NoPadding";
    private static final int NONCE = 12;

    private Locker() {}

    private static KeyStore store() throws GeneralSecurityException, IOException {
        KeyStore store = KeyStore.getInstance(STORE);
        store.load(null);
        return store;
    }

    /** What to write down, or "" if this phone cannot. */
    static String close(byte[] key) {
        try {
            KeyGenerator maker = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, STORE);
            maker.init(new KeyGenParameterSpec.Builder(NAME, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                    .setKeySize(256)
                    .build());
            Cipher cipher = Cipher.getInstance(HOW);
            cipher.init(Cipher.ENCRYPT_MODE, maker.generateKey());
            HexFormat hex = HexFormat.of();
            return hex.formatHex(cipher.getIV()) + hex.formatHex(cipher.doFinal(key));
        } catch (GeneralSecurityException | RuntimeException broken) {
            return "";
        }
    }

    /** The key that was written down so, or null. */
    static byte[] open(String written) {
        if (written.isEmpty()) return null;
        try {
            byte[] all = HexFormat.of().parseHex(written);
            Key key = store().getKey(NAME, null);
            if (key == null) return null;
            Cipher cipher = Cipher.getInstance(HOW);
            cipher.init(Cipher.DECRYPT_MODE, key, new GCMParameterSpec(128, Arrays.copyOf(all, NONCE)));
            return cipher.doFinal(all, NONCE, all.length - NONCE);
        } catch (GeneralSecurityException | IOException | RuntimeException broken) {
            return null;
        }
    }

    static void forget() {
        try {
            store().deleteEntry(NAME);
        } catch (GeneralSecurityException | IOException | RuntimeException broken) {
            // What it encrypted is gone from the notes all the same.
        }
    }
}
