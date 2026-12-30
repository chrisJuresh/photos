# The Android app

The hosted gallery (https://gallery.chrisj.uk) in an app of its own. It shows the site in a `WebView`, so a
release of the site reaches it without a new version of the app. What it adds is what a web app cannot do: it
fetches the photographs with the app closed, and keeps them in its own storage and not in Chrome's.

- `Shell` is the screen. `App` is what goes on without it: whether the phone is signed in, when to fetch, the
  notifications. `Work` is what Android starts, on Wi-Fi only.
- `Update` puts a later version of the app in the place of this one, and `Updated` is what the new one does first.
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
asks the server and what the page asks the app (`native.js`) may be added to, and what is there never changes. The one
exception is `/app` (see "How a phone updates it").

## Building

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File android\tools.ps1
python android/build.py
```

The first is needed once. It fetches a JDK and Google's Android SDK into `%USERPROFILE%\Android` and asks you to
accept Google's terms. The second writes `photos-<version>.apk` beside the signing key.

## A change to the app is a new version

Phones get the app from the site, so whoever changes what goes into the app also sends it there. The owner has
asked for that for good. It is part of releasing, for a session on this computer and not for GitHub, as the signing key
is only here:

1. Raise `VERSION` in `build.py` and run `python android/build.py --record`, which writes in `made.json` what that version is
   made of. `tests/test_publish.py` fails while that is not so. Until a version is signed it can take in more: record it again.
2. Try it (below), and land it.
3. Once the release is on the site, as a phone may have the app minutes later and it may ask for what is new there, build,
   sign and send it from an up-to-date checkout:

```powershell
python -m photolib.publish app
```

It goes there encrypted, and never in place of a later one. A backup sends it too, if it was signed and not sent.

## How a phone updates it

Only when somebody asks it to. While the site has a later version, the phone icon has a red mark and the panel under it begins with "Update", which
only the owner's sign-in shows. From version 6 the app then fetches and installs it there and then, by whatever connection
there is, if it is this app, by the same key, and later. Android ends the app to do it, so it is opened again by hand, and
`Updated` has a download go on. The first time, Android leads to its "Allow from this source". An older one has the phone's
browser download it, to be installed by hand, from a link that needs no sign-in for a quarter of an hour (`/api/app` in
`photolib/hosted.py`).

Nothing looks for a version with the app closed, says there is one, or installs it, and nothing may: versions 3 to 5 did, and
Android put its question about it over whatever the owner was doing. Even where it is allowed, Android may ask. Those versions
look at `/app`, which therefore stays empty: the later ones ask for `/app/latest`.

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

For an update, build the later one with `--version`, seal it into the made-up site as `send_app` in `photolib/publish.py` does,
and press "Update". Worth trying: the same in the middle of a download, on mobile data, a file signed with another key,
without the permission, and leaving the app at once.

Chrome is on that phone too, for the other two ways. It opens the made-up site if `/data/local/tmp/chrome-command-line`
holds `chrome --ignore-certificate-errors-spki-list=<the certificate's>` and Chrome is the debug app (`adb shell am
set-debug-app --persistent com.android.chrome`).

## For an app of another site

Nothing in these is about photographs: `build.py`, `tools.ps1`, `Halt`, `Work`, and `Shell` but for the two types in
`answer`. In `App`, the lock, the jobs, the rule about Wi-Fi and the notifications serve as they are, but for the name of
the cookie and the words. `Kept`, `Keeper` and `Site` are the gallery's: its sizes, its packs and its addresses.
