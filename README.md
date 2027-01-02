# photos

A private photo library that runs on my own computer. It found 23,512 photographs in 1.37 million old files, stacks the
ones that are of the same thing, and uses models I trained on my own graphics card to choose which one goes on top.

[![The grid: rows of photographs of London and the coast, most of them the top card of a stack, under a bar that reads 23,512 photos, 3,333 stacks](https://chrisj.uk/portfolio/video/photos-grid.webp)](https://chrisj.uk/portfolio)

My photographs were spread over years of backups: 315,680 folders, with 263,931 photo and video files that turned out to
be 146,034 different ones, most of them not worth keeping. Once the good ones were in one place there was a second
problem. Most are one of several shots of the same thing, so looking through the library meant scrolling past the same
building again and again. I wanted to see each thing once, at its best.

## What it does

- **Stacks similar shots.** 23,512 photographs become 5,263 things to look at, 3,333 of them stacks. It knows a statue
  again from its other side, and can stack by same subject, by what was taken in a row, or by day.
- **Chooses the cover.** Two models look at each stack. On 864 stacks they had not learned from, they picked one of
  Claude Opus's favourites 82% of the time. Chance is about 40%, and Opus agrees with itself 87 to 89% of the time.
- **Sorts by how good a photograph is**, learned from what I have posted on Instagram, with sliders for styles such as
  moody, minimal or neon.
- **Finds people and pets**, once I have named them. A stack's cover has to show everybody I know who is in the stack.
- **Scrolls the whole library without grey boxes**, by drawing it on the graphics card.
- **Goes with me.** A password-protected copy runs on my server and works offline on a phone. Nothing on the server's
  disk can be read without the password.

There are no photographs, databases or trained models in this repository, only the code and how it was all made.

## How it works

```mermaid
flowchart TD
    A["Old backups<br>1,374,328 files"] -->|"SHA-256"| B["146,034 different<br>photos and videos"]
    B -->|"triage by rules<br>and by hand"| C["Vault<br>38,376 files, never changed"]
    C -->|"RAW and JPEG joined,<br>a few more taken out"| D["23,512 photographs<br>and 164 videos"]
    D --> E["Compare every two<br>from the same day"]
    E -->|"close calls"| F["Vision model<br>Same subject?"]
    E --> G["Stacks"]
    F --> G
    G --> H["Two models<br>choose the cover"]
    H --> I["The grid, on this computer"]
    H -->|"encrypted first"| J["The server and phone"]
```

### Deciding what belongs together

Time alone doesn't work, because one burst can run straight into another of something else. Likeness alone doesn't
either: two animals of one kind can look more alike than one flower from both sides.

So every two photographs of a day are measured in several ways: two DINO networks compare them whole, another looks for
parts of one inside the other, and colour, layout and the time between them count too. Small logistic regressions turn
that into the odds that they show the same subject. They were fitted to sheets of photographs that Claude had judged.

Groups then merge, best match first. How well two groups fit depends partly on the average of all their pairs, not only
on the closest one. Without that, a chain of small steps joins a whole afternoon into one stack.

Where the odds are close, a vision model (Qwen3-VL-2B) looks at up to three pairs and says whether they are the same
thing. Before training it was wrong on 41% of the close calls, worse than the measurements it was meant to help. After
an hour's training it was wrong on 17%, and the measurements alone on 21%. On a test made mostly of the hardest cases, the
share of sheets stacked entirely correctly went from 53% to 78%. On ordinary ones it went from 87% to 90%. It has
answered 38,364 pairs so far, each once.

[How the stacks are made](docs/methods/stacks.md) has the fitting, the results and what didn't help.

### Choosing the cover

"Which of these is best?" is a different question from "how good is this photograph?", so there are two models with an
equal say:

| | Sees | Right |
|---|---|---|
| SigLIP2, fine-tuned | one photograph at a time | 78.1% |
| Qwen3.5-9B, fine-tuned in 4 bits | up to eight of a stack together | 78.7% |
| **Both** | | **81.8%** |

I didn't label thousands of stacks by hand. Claude Opus judged them, and the models learned from its answers on 2,696
stacks. The score is how often they agree with Opus on stacks kept back from training. Claude Sonnet agreed with Opus
only 77% of the time, less than the finished models do, so its answers are kept but not used. The judging is the one
part that sent photographs off this computer, after a small model had filtered out what looked like a screen or a document.
Everything since runs here.

The larger model has a slight preference for some positions in the list. It is therefore asked twice, the second time
with the order reversed and the pictures mirrored, and the two answers are averaged. Both run on one 12 GB card.
If I put a different photograph on top, mine always wins.

[Which photograph goes on top](docs/methods/covers.md) lists every model I tried, and
[Best photos](docs/methods/best-photos.md) explains the Instagram score. There, a photograph I posted counts as good, but
one I didn't post counts as unknown, never as bad.

### Keeping the grid quick

A page element for each photograph is too slow when a fast scroll passes thousands a second. So the browser keeps about
150 tiles and reuses them, and while the page moves, one WebGL canvas underneath draws the photographs.

Each one is stored as a 256-pixel compressed texture of 32 KB. That is small enough for graphics memory to hold the
whole library, about 770 MB, and sharper 640-pixel ones are loaded for whatever is near the window. The canvas is five
windows tall and scrolls with the page, so if JavaScript falls behind, the browser carries on over pictures that are
already drawn.

Nothing moves as pictures arrive, because every row is laid out from the sizes in the list. In the default order SQLite
reads a page straight from an index, in 9 to 15 ms under most filters, and a test checks that new filters still do.

### Not losing anything

- A file is named after its own SHA-256. It is hashed while it is copied, and only gets its real name if the hash is
  right. The code refuses to replace a file that is already there.
- Taking a photograph out, stacking it or changing a cover writes a row in a database. It never touches the file.
- Everything the models work out can be made again. My own decisions can't, so they have a separate database, which is
  copied to another disk before each rebuild and can be rolled back.
- Backups are encrypted on this computer before they are sent, and so are the photographs' names, because
  a hash would tell someone who already has a photograph that I have it too. The key never goes to the server.

The website on the server works the same way. Its pictures and catalogue are encrypted with AES-256-GCM, and the key is
there only in a form that the password unlocks.

## Running it

It is built around my drives and cameras, so expect to adapt it. Every path is in `config.toml`.

You need Windows, Python 3.14 and `ffmpeg` and `exiftool` on PATH, with these packages: `pytest`, `pillow`, `numpy`,
`rawpy`, `opencv-python`, `scipy`, `onnxruntime`, `torch` and `torchvision`. The last four are only for what looks at the
photographs: people, stacks, covers and scores. Backups to a server and the hosted site also need `cryptography`.
The built client is included, so Node 22 is only for changing the interface.

```bash
python -m photolib.migrate        # create or update the databases
python -m photolib.grid --open    # http://127.0.0.1:8770, on this computer only
```

`Open Photo Vault.pyw` does the second with a double-click, in a window of its own. Closing the window stops the server.

The trained models learned from private photographs, so they aren't here. [`docs/methods`](docs/methods/README.md) has
every script, setting, rubric and result needed to train your own, and needs an NVIDIA card with 12 GB. Some of the
published models it starts from are for non-commercial use only. [`CLAUDE.md`](CLAUDE.md) has the layout and the rules
for changing the code.

## Built on

[DINOv2](https://github.com/facebookresearch/dinov2), [DINOv3](https://github.com/facebookresearch/dinov3),
[ELViS](https://github.com/pavelsuma/ELViS), [SigLIP2](https://huggingface.co/timm/vit_so400m_patch16_siglip_512.v2_webli)
and [Qwen](https://huggingface.co/Qwen) for looking at photographs, [ThumbHash](https://github.com/evanw/thumbhash) for
the blurred placeholders, and [liquid-glass-studio](https://github.com/iyinchao/liquid-glass-studio) for the glass of the
header. The server is Python's standard library, and the client is Svelte 5.
