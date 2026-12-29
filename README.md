# photos

A local-first photo and video vault. Photographs are published into a content-addressed vault
on a USB disk and browsed through a website that runs on this machine only.

There are no photos in this repository. Media, databases, derivatives and logs live on the
vault disks and are git-ignored, so GitHub is not a backup of any of it. **`G:\vault` itself
has no backup.**

## Opening it

Double-click **`Open Photo Vault.pyw`**. It opens in a window of its own, and closing that window
stops the server and whatever it was running. Its log is `app\server.log` beside the catalog.

For the server alone, in a browser tab:

```bash
python -m photolib.grid --open
```

It serves `http://127.0.0.1:8770/`, bound to loopback.
There are two modes: the grid, and the triage screens, which decide what the grid shows.

## Setting up

Python 3.14 with `pytest`, `pillow`, `numpy`, `rawpy`, `opencv-python` and `torch`, plus
`ffmpeg` and `exiftool` on PATH. Only the fingerprint and people passes need `torch`. Node 22
is needed only to rebuild the UI. Every path is in `config.toml`.

## Working on it

[`CLAUDE.md`](CLAUDE.md) has the layout, the commands, the rules and how changes land.
