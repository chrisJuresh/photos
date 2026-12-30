# The Android app

The hosted gallery (https://gallery.chrisj.uk) in an app of its own. It shows the site in a `WebView`, so a
release of the site reaches it without a new version of the app. What it adds is what a web app cannot do: it
fetches the photographs with the app closed, and keeps them in its own storage and not in Chrome's.

- `Shell` is the screen. `App` is what goes on without it: whether the phone is signed in, when to fetch, the
  notifications. `Work` is what Android starts, on Wi-Fi only.
- `Keeper` decides what to fetch and what has left the gallery, `Site` asks the site for it, and `Kept` is the
  files, which answer the page's `/p/` and `/cards/` in the server's place. `Sealed` encrypts each picture in them. These are plain Java, which
  `tests/test_android.py` runs against the real server with made-up photographs.
- The page's half is `ui/src/lib/inapp.js`, by way of `native.js`.

It needs Android 14. It has no libraries, no Gradle and no analytics. It is signed in with the page's own
cookie, which it sends to the site it was built for and nowhere else. Signed out, it keeps the pictures and
can open none of them: they are encrypted with a key from the site, which `Locker` holds by the phone's own keystore and
signing out deletes. Versions 1 and 2 kept them as they were, and a later one encrypts those where they are. After a sign-in it asks the server whose session that is before it shows any. Somebody
else's (`photolib/accounts.py`) has it delete them all first, as do "Nothing" on the phone's panel and removing
the app.

## One gallery, three ways to open it

This app, the web app installed from Chrome and the site in a phone's browser are one page of one release, and stay so.
Only where the pictures are kept differs: `ui/src/lib/keeper.js` has two stores, `inbrowser.js` and `inapp.js`, and
all the rest is the same for both. `Keeper` and `Kept` repeat in Java some of the sums of `kept.js`.
`tests/test_keeping.py` puts both through the same things, against the real server, so a change to one that forgets
the other fails there. Each keeps its own copy: on one phone neither touches the other's.

The app on a phone is as old as the day it was installed, and the site is newer with each release. So what the app
asks the server and what the page asks the app (`native.js`) may be added to, and what is there never changes.

## Building

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File android\tools.ps1
python android/build.py
```

The first is needed once. It fetches a JDK and Google's Android SDK into `%USERPROFILE%\Android` and asks you to
accept Google's terms. The second writes `photos-<version>.apk` beside the signing key.

Raise `VERSION` in `build.py` for each one that goes on a phone, try it, and then send the newest to the site:

```powershell
python -m photolib.publish app
```

It goes there encrypted. The owner, and nobody else, gets it on a phone from the panel under the phone icon, in Chrome. In
an older app that panel says that there is a newer one. An app cannot fetch it itself.

**The signing key is not in the repository.** It is two files, `photos.p12` and `password`, in `android` beside
the library's key (`E:\photolib\android`). Android takes a later version only if the same key signed it. Without
both files the app has to be removed first, and the pictures it keeps go with it.

## Trying it

Never on the real site: that takes the owner's password. Serve a made-up library over https with a certificate
of your own, and build one that believes it, which gets a throwaway key:

```powershell
python android/build.py --try https://10.0.2.2:8443 --trust ca.pem --out <scratchpad>\photos.apk
```

`tools.ps1 -Emulator` adds a phone to run it on. Worth trying after a change: closing the app in the middle,
Wi-Fi off with mobile data on, a restart, a full phone, signing out without a connection, signing in as
somebody else, and a session that ended while the app was closed (`adb shell cmd jobscheduler run -f uk.chrisj.photos 2` looks at once).

Chrome is on that phone too, for the other two ways. It opens the made-up site if `/data/local/tmp/chrome-command-line`
holds `chrome --ignore-certificate-errors-spki-list=<the certificate's>` and Chrome is the debug app (`adb shell am
set-debug-app --persistent com.android.chrome`).

## For an app of another site

Nothing in these is about photographs: `build.py`, `tools.ps1`, `Halt`, `Work`, and `Shell` but for the two types in
`answer`. In `App`, the lock, the jobs, the rule about Wi-Fi and the notifications serve as they are, but for the name of
the cookie and the words. `Kept`, `Keeper` and `Site` are the gallery's: its sizes, its packs and its addresses.
