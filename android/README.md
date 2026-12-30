# The Android app

The hosted gallery (https://gallery.chrisj.uk) in an app of its own. It shows the site in a `WebView`, so a
release of the site reaches it without a new version of the app. What it adds is what a web app cannot do: it
fetches the photographs with the app closed, and keeps them in its own storage and not in Chrome's.

- `Shell` is the screen. `App` is what goes on without it: whether the phone is signed in, when to fetch, the
  notifications. `Work` is what Android starts, on Wi-Fi only.
- `Keeper` decides what to fetch and what has left the gallery, `Site` asks the site for it, and `Kept` is the
  files, which answer the page's `/p/` and `/cards/` in the server's place. These are plain Java, which
  `tests/test_android.py` runs against the real server with made-up photographs.
- The page's half is `ui/src/lib/native.js`. In a browser it is nothing, and `keeper.js` does as it did.

It needs Android 14. It has no libraries, no Gradle and no analytics. It is signed in with the page's own
cookie, which it sends to the site it was built for and nowhere else. Signed out, it keeps the pictures and
shows none of them. After a sign-in it asks the server whose session that is before it shows any. Somebody
else's (`photolib/accounts.py`) has it delete them all first, as do "Nothing" on the phone's panel and removing
the app.

## Building

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File android\tools.ps1
python android/build.py
```

The first is needed once. It fetches a JDK and Google's Android SDK into `%USERPROFILE%\Android` and asks you to
accept Google's terms. The second writes `android/build/photos.apk`, which git ignores.

Raise `VERSION` in `build.py` for each one that goes on a phone.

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
