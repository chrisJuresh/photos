# photos

A local-first photo and video vault. Photographs are published into a content-addressed vault
on a USB disk and browsed through a website that runs on this machine only.

There are no photos in this repository. Media, databases, derivatives and logs live on the
vault disks and are git-ignored, so GitHub is not a backup of any of it. **`G:\vault` itself
has no backup.**

## Opening it

Double-click **`Open Photo Vault.cmd`**, which opens the page if the vault is already running, or run:

```bash
python -m photolib.grid --open
```

It serves `http://127.0.0.1:8770/`, bound to loopback. Closing the console window stops it.
There are two modes: the grid, and the triage screens, which decide what the grid shows.

## Setting up

Python 3.14 with `pytest`, `pillow`, `numpy`, `rawpy`, `opencv-python` and `torch`, plus
`ffmpeg` and `exiftool` on PATH. Only the fingerprint and people passes need `torch`. Node 22
is needed only to rebuild the UI. Every path is in `config.toml`.

## Working on it

[`CLAUDE.md`](CLAUDE.md) has the layout, the commands, the rules and how changes land.
