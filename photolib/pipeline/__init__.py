"""Everything that turns a file on disk into a tile in the catalog.

The website imports nothing from here; `photolib.rebuild` runs `backup_state` and
`group` as subprocesses, and `photolib.import_api` runs `importer`:

    store     hash, copy-and-verify, atomic writes, where vault objects live
    exif      exiftool readings and the capture-time chain
    derive    decode a still, RAW or video into its derivatives and scalars
    decode    the worker pool `derive` runs in, with timeout and memory caps
    features  perceptual hashes, ThumbHash and quality scalars
    group     files -> tiles: RAW+JPEG pairing, whole-corpus and incremental
    importer  scan a folder or card, and add what the owner kept
    triage_survey, backup_state, origins
"""
