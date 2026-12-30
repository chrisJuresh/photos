"""Builds the Android app, with a JDK and Google's own tools and nothing else. See `android/README.md`.

    python android/build.py                                  photos-<version>.apk, signed with the owner's key and beside it
    python android/build.py --record                         note which version the source as it is will be
    python android/build.py --try https://10.0.2.2:8443 --trust ca.pem      one to try on an emulator

The first is what a phone takes as an update of the one it has, as long as the key is the same. That is
made the first time, beside the library's own (`photolib.config.hosted_root`), and is never in here.
"""

from __future__ import annotations

import argparse
import hashlib
import inspect
import json
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
TOOLS = Path.home() / "Android"  # where tools.ps1 puts them
VERSION = 6  # one more for each that goes on the phone, which takes none but a later one
ORIGIN = "https://gallery.chrisj.uk"
MIN_SDK, SDK, BUILD_TOOLS = 34, 36, "36.0.0"
ALIAS = "photos"
ICON = ROOT / "photolib/static/icon-512.png"
MADE = HERE / "made.json"  # the version that goes on phones, and what it is made of


def parts() -> str:
    """A digest of all that goes into the app, however its lines end."""
    of = hashlib.sha256(json.dumps([ORIGIN, MIN_SDK, SDK, BUILD_TOOLS, inspect.getsource(build)]).encode())
    files = [HERE / "AndroidManifest.xml", *(HERE / "src").rglob("*.*"), *(HERE / "res").rglob("*.*")]
    for path in sorted(files, key=lambda path: path.relative_to(HERE).as_posix()):
        of.update(path.relative_to(HERE).as_posix().encode() + b"\0" + path.read_bytes().replace(b"\r\n", b"\n") + b"\0")
    of.update(ICON.read_bytes())
    return of.hexdigest()


def record(folder: Path) -> None:
    """Phones take nothing but a later version, so once one was signed whatever changes has to be the next."""
    now = {"version": VERSION, "parts": parts()}
    signed, of = folder / f"photos-{VERSION}.apk", folder / f"photos-{VERSION}.parts"
    if signed.exists() and not (of.exists() and of.read_text("utf-8") == now["parts"]):
        sys.exit(f"The app has changed since version {VERSION} was made: raise VERSION in android/build.py")
    if json.loads(MADE.read_text("utf-8")) != now:
        MADE.write_text(json.dumps(now, indent=2) + "\n", "utf-8")


def run(*command: object) -> None:
    done = subprocess.run([str(part) for part in command], capture_output=True, text=True, errors="replace")
    if done.returncode:
        sys.exit(f"{Path(str(command[0])).name} failed\n{done.stdout}{done.stderr}")


def signing_key(folder: Path) -> tuple[Path, Path]:
    """The key and the file with its password, made if there is neither."""
    key, password = folder / "photos.p12", folder / "password"
    if key.exists() and password.exists():
        return key, password
    if key.exists() or password.exists():
        sys.exit(f"{folder} has only one of {key.name} and {password.name}, and both are needed")
    folder.mkdir(parents=True, exist_ok=True)
    password.write_text(secrets.token_urlsafe(32), "ascii")
    run(TOOLS / "jdk/bin/keytool", "-genkeypair", "-keystore", key, "-storetype", "PKCS12",
        "-storepass:file", password, "-alias", ALIAS, "-dname", "CN=Photos",
        "-keyalg", "RSA", "-keysize", 4096, "-validity", 36500)
    print(f"Made the signing key in {folder}. Keep a copy of both files: without them no later version\n"
          "installs over this one, and removing the app removes the photographs it keeps.")
    return key, password


def build(out: Path, key: Path, password: Path, origin: str, trust: Path | None, version: int, work: Path) -> None:
    tools, platform = TOOLS / "sdk/build-tools" / BUILD_TOOLS, TOOLS / f"sdk/platforms/android-{SDK}/android.jar"
    manifest = (HERE / "AndroidManifest.xml").read_text("utf-8")
    shutil.copytree(HERE / "res", work / "res")
    # A plain picture, and not an adaptive icon: a launcher fills what one of those leaves empty, with black on the
    # owner's phone, and shows the picture smaller to have room for its own shape.
    (work / "res/mipmap-xxxhdpi").mkdir()
    shutil.copy(ICON, work / "res/mipmap-xxxhdpi/icon.png")
    if trust:  # a certificate of one's own, which only this build believes
        (work / "res/raw").mkdir()
        shutil.copy(trust, work / "res/raw/trust.pem")
        (work / "res/xml/network.xml").write_text(
            '<network-security-config><base-config><trust-anchors><certificates src="@raw/trust"/>'
            "</trust-anchors></base-config></network-security-config>", "utf-8")
        manifest = manifest.replace(
            "<application", '<application android:debuggable="true" android:networkSecurityConfig="@xml/network"')
    (work / "AndroidManifest.xml").write_text(manifest, "utf-8")

    run(tools / "aapt2", "compile", "--dir", work / "res", "-o", work / "res.zip")
    run(tools / "aapt2", "link", "-I", platform, "--manifest", work / "AndroidManifest.xml", "--java", work / "java",
        "--min-sdk-version", MIN_SDK, "--target-sdk-version", SDK, "--version-code", version,
        "--version-name", version, "-o", work / "bare.apk", work / "res.zip")
    built = work / "java/uk/chrisj/photos/Built.java"
    built.write_text(
        "package uk.chrisj.photos;\n\nfinal class Built {\n"
        f'    static final String ORIGIN = "{origin}";\n    static final boolean DEBUG = {str(bool(trust)).lower()};\n'
        f"    static final int VERSION = {version};\n}}\n",
        "utf-8")
    sources = [*(HERE / "src").rglob("*.java"), *(work / "java").rglob("*.java")]
    run(TOOLS / "jdk/bin/javac", "-encoding", "utf-8", "-Xlint:all,-serial", "-Werror", "--release", 17,
        "-classpath", platform, "-d", work / "classes", *sources)
    run(TOOLS / "jdk/bin/java", "-cp", tools / "lib/d8.jar", "com.android.tools.r8.D8", "--release",
        "--min-api", MIN_SDK, "--lib", platform, "--output", work, *(work / "classes").rglob("*.class"))
    with zipfile.ZipFile(work / "bare.apk", "a", zipfile.ZIP_DEFLATED) as apk:
        apk.write(work / "classes.dex", "classes.dex")
    run(tools / "zipalign", "-f", 4, work / "bare.apk", work / "aligned.apk")
    run(TOOLS / "jdk/bin/java", "-jar", tools / "lib/apksigner.jar", "sign", "--ks", key, "--ks-key-alias", ALIAS,
        "--ks-pass", f"file:{password}", "--v4-signing-enabled", "false", "--out", work / "signed.apk", work / "aligned.apk")
    part = out.with_suffix(".part")  # or half of one, if this is stopped, would pass for one that was signed
    shutil.copyfile(work / "signed.apk", part)
    part.replace(out)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python android/build.py")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--key", type=Path, help="the folder of the signing key; default beside the library's")
    parser.add_argument("--try", dest="origin", help="https://name[:port] of a site to try it on")
    parser.add_argument("--trust", type=Path, help="with --try, the certificate that site goes by")
    parser.add_argument("--version", type=int, default=VERSION, help="with --try, to have one that is later than another")
    parser.add_argument("--record", action="store_true")
    args = parser.parse_args(argv)
    if bool(args.origin) != bool(args.trust):
        parser.error("--try and --trust go together")
    if args.origin and not re.fullmatch(r"https://[a-z0-9.-]+(:\d+)?", args.origin):
        parser.error("--try is https:// and a name")
    if args.version != VERSION and not args.trust:
        parser.error("--version goes with --try")
    if args.trust:
        args.out = args.out or HERE / "build/photos.apk"
        args.key = args.key or args.out.parent / "try-key"  # nobody's phone gets one of these
    else:
        if not args.key:
            sys.path.insert(0, str(ROOT))
            from photolib import config

            args.key = config.hosted_root(config.load().catalog_db).parent / "android"
        record(args.key)
        if args.record:
            return 0
    args.out = args.out or args.key / f"photos-{VERSION}.apk"  # where `photolib.publish` looks for it
    args.out.parent.mkdir(parents=True, exist_ok=True)
    key, password = signing_key(args.key)
    if not args.trust:
        args.out.with_suffix(".parts").write_text(parts(), "utf-8")  # for `record` and `photolib.publish`
    with tempfile.TemporaryDirectory() as work:
        build(args.out, key, password, args.origin or ORIGIN, args.trust, args.version, Path(work))
    print(args.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
