"""Everything that turns a file on disk into a tile in the catalog.

The website imports nothing from here; `photolib.rebuild` runs `backup_state` and
`group` as subprocesses. The rest are the building blocks for adding photos:

    store     hash, copy-and-verify, atomic writes, where vault objects live
    exif      exiftool readings and the capture-time chain
    derive    decode a still, RAW or video into its derivatives and scalars
    decode    the worker pool `derive` runs in, with timeout and memory caps
    features  perceptual hashes, ThumbHash and quality scalars
    group     files -> tiles: RAW+JPEG pairing, whole-corpus and incremental
    triage_survey, backup_state, origins
"""
