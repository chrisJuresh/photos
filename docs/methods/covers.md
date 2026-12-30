# Which photograph goes on top

This is for a coding agent with this repository, its owner's own photographs and one consumer graphics card.
It covers how the photograph on top of each stack is chosen, and how to make the models that choose it from nothing.

[How the stacks are made](stacks.md) comes before this. The [best photos](best-photos.md) and the
[styles](styles.md) need the first model below. [README.md](README.md) lists every part.

Figures are from the logs and files of the work, done in December 2026 on one library of about 23,500 photographs.
"Not recorded" means that nobody wrote it down. Claude agents did the judging, and Claude wrote this guide and the
code; the owner looked at samples. The scripts here are tidied versions of the ones that made the models in use:
see [How the scripts were checked](#how-the-scripts-were-checked). Check your own results before relying on them.

- [What decides](#what-decides)
- [What to run](#what-to-run)
- [Models](#models)
- [Keeping screens and papers off the sheets](#keeping-screens-and-papers-off-the-sheets)
- [Asking agents](#asking-agents)
- [The first model](#the-first-model)
- [The two models that choose](#the-two-models-that-choose)
- [Every model that was tried](#every-model-that-was-tried)
- [Packing them for the site](#packing-them-for-the-site)
- [What to fit again](#what-to-fit-again)
- [How to tell that it worked](#how-to-tell-that-it-worked)
- [What did not help](#what-did-not-help)
- [Not recorded](#not-recorded)

## What decides

From the strongest down:

1. What the owner put on top on the website (`stack_cover`, in `state.sqlite3`).
2. The rules of the stacks. An edit is never on top, and the one on top shows everybody in the stack whom the owner
   knows. See [the rules](stacks.md#the-rules).
3. What Opus said when it compared photographs of the stack (`cover_verdict`, in `labels.sqlite3`). A photograph that
   it liked better goes above the ones that it beat, whatever the models think.
4. Two models, with an equal say:
   - `taste` (`photolib/taste.py`) scores each photograph by itself. It is SigLIP2, taught here.
   - `covers` (`photolib/covers.py`) is shown up to eight of a stack together and says which is best. It is
     Qwen3.5-9B, taught here. Each stack is asked about once, and the answer is kept in the table `chosen`.

Without the second model's weights, or 9 GB free on the card, stacks go by `taste` alone. Without either, they go by
sharpness and exposure.

Only Opus is above the models, because only Opus was measured to be better than they are. On stacks that no model had
learned from, scored against a separate look by Opus:

| Whose choice | Right | The two models on the same stacks | Stacks |
|---|---|---|---|
| Opus, asked again | 89.2% | 83.5% | 97 |
| Opus, from an earlier round | 83.3% | 79.2% | 77 |
| Sonnet | 76.9% | 82.2% | 427 |
| The owner's own quick picks, from months before | 76.6% | 84.4% | 32 |

Sonnet's answers and the owner's old ones are kept, but nothing goes by them. Giving Sonnet a small vote beside the
models gained nothing: 83.1% with a quarter of a vote, 79.4% with three.

## What to run

The computer: an NVIDIA RTX 3080 Ti (12 GB), a Ryzen 7 5800X3D (8 cores), 32 GB of memory, Windows 11, Python 3.14 and
torch 2.12.1 for CUDA. The training needs packages that the site does not, so give it an environment of its own:

```
python -m venv --system-site-packages <env>
<env>/Scripts/python -m pip install "timm==1.0.32" "transformers==5.27.1" "peft==0.22.0" bitsandbytes
```

`train_taste.py` needs `pyiqa==0.1.17` and `scikit-learn`. Put them in a second environment, made in the same way:
`pyiqa` asks for versions of its own. `cover_sheets.py` needs neither.

Run every command from the repository's root. The scripts below are in `scripts/`, so step 2 is
`<env>/Scripts/python scripts/train_taste.py screens <first>`. `<first>` and `<work>` are two empty folders outside the
repository. They stay on this computer: `<work>` fills with copies of private photographs. `<model>` is a folder with
Qwen3.5-9B in it, which this fills:

```
hf download Qwen/Qwen3.5-9B --revision c202236235762e1c871ad0ccb60c8ee5ba337b9a --local-dir <model>
```

| Step | Command | Writes | Time here |
|---|---|---|---|
| 1 | `python -m photolib.stacks` | each photograph's vector (`fingerprint`), and stacks without good covers | see [stacks.md](stacks.md#what-to-run) |
| 2 | `train_taste.py screens <first>` | `screen.npy` | 92 s for 12,399 photographs |
| 3 | `train_taste.py marks <first>` | `marks.json` | 59 ms a photograph in a trial of 160, so about 23 minutes |
| 4 | `train_taste.py learn <first>` | `photolib_taste_1.pth` | 10 minutes for 21,000 photographs, both parts |
| 5 | `cover_sheets.py draw <work> train=2400 val=400 test=450 again=120` | sheets, and what is on them | a few minutes |
| 6 | agents judge the sheets | `<work>/answers/*.json` | not recorded |
| 7 | `cover_sheets.py take <work>` | nothing; says what is missing and how good the judge is | seconds |
| 8 | `cover_sheets.py keep <work> --judge claude-opus-5-6` | `cover_verdict` in `labels.sqlite3` | seconds |
| 9 | `train_covers.py series <work> <folder>` (optional) | `series.json` | a few minutes, after a download of 20 GB |
| 10 | `train_covers.py image <work>` | `image.pt`, `image.json` | 76 minutes with the series, 40 without |
| 11 | `train_covers.py reader <work> <model>` | `reader/`, `reader.json` | 3 hours |
| 12 | `train_covers.py mix <work>` | nothing; how good each is and both together | seconds |
| 13 | `train_covers.py pack <work> <model>` | `photolib_taste_2.pth`, `photolib_covers_1.pth` | 3 minutes |
| 14 | `train_covers.py check <work>` | nothing; that the site's code gives the same answers | a few minutes |
| 15 | `python -m photolib.stacks` | `taste`, `chosen`, and the covers | 94 minutes the first time |

- After steps 4 and 13, copy the `.pth` files into the `checkpoints` folder of `torch.hub.get_dir()`. Nothing downloads
  them, and they are not in git.
- Steps 1 to 4 need no answers from anybody. After them, sheets can be drawn and the [styles](styles.md) can be made.
  [Best photos](best-photos.md) also needs to know some photographs that the owner likes.
- Steps 10 and 11 save their place every 75 seconds. After a crash, run the same command again. This card's driver
  reset several times in the long runs, and a process that has seen a reset has to be started anew.
- **To train again**, after more sheets or with other settings, first take away `image.*` and `reader*` from `<work>`. A
  finished run would otherwise go on from its end, and the old answers would be used again.
- The last step took 5,667 s on a copy of this library: about 20 minutes for `taste` to score 23,512 photographs (55 ms
  each), then 4,037 stacks for `covers` (a little over a second each). With the scores there, stacking again takes 30 s.
- Back up `labels.sqlite3` with SQLite's own backup. The answers cost the most of all this, and nothing can compute
  them again. Keep `<work>` too: the full order that an agent put a stack in is only there.

## Models

| Model | From | Size | Licence | For |
|---|---|---|---|---|
| DINOv2 ViT-S/14 | see [stacks.md](stacks.md#models) | | | the vector that the screens head reads |
| CLIP ViT-L/14 (OpenAI) | through `pyiqa` | 890 MB | not checked | teaching what a screen is; not needed afterwards |
| `topiq_nr`, `topiq_iaa`, `laion_aes`, `musiq-ava` | through `pyiqa` 0.1.17 | not recorded | not checked | teaching the first model; not needed afterwards |
| ConvNeXt-Tiny, `ConvNeXt_Tiny_Weights.DEFAULT` | torchvision | 110 MB | not checked | what the first model starts from |
| SigLIP2 SO400M/16 at 512 px | `timm/vit_so400m_patch16_siglip_512.v2_webli` | not recorded | Apache-2.0 | what `taste` starts from |
| Qwen3.5-9B | `Qwen/Qwen3.5-9B` on Hugging Face, revision `c202236235762e1c871ad0ccb60c8ee5ba337b9a` | 19.3 GB, used in 4 bits | Apache-2.0 | what `covers` starts from |
| FGAesthetics (pictures, not a model) | `yzc002/FGAesthetics` on Hugging Face; code in `yzc-ippl/FG-IAA` on GitHub | 19.6 GB | none stated; see [below](#the-two-models-that-choose) | practice for `taste` before the owner's photographs |

What comes out, which stays on your computer:

| File | Size | Has in it |
|---|---|---|
| `photolib_taste_1.pth` | 53 MB | the first model, and the part that knows a screen |
| `photolib_taste_2.pth` | 860 MB | SigLIP2 with what it learned merged in, in 16 bits |
| `photolib_covers_1.pth` | 4.0 GB | Qwen3.5-9B in 4 bits, with what it learned beside it |

The judges were Claude Opus 5.6 and Claude Sonnet 5.6. The models in use learned from Opus alone.

## Keeping screens and papers off the sheets

A sheet is shown to an agent, so no sheet may have a photograph of a screen, a letter, a passport or a bank card on it.
The same holds for the sheets of the [stacks](stacks.md#asking-agents), the [best photos](best-photos.md) and the
[styles](styles.md). There are three nets, and all three are needed:

1. **A small model leaves out whatever looks like a screen or a paper.** This is `taste.screens()`. Every script that
   draws sheets leaves out what it puts over 0.4 (`verdicts.PRIVATE`).
2. **What is hidden from Claude is left out** (`photolib/hidden.py`): whatever the owner marked, and whatever a rule
   took out.
3. **The rubrics tell a judge what to do with one that got through**: answer that it is private, and repeat nothing it
   says. Seven of about 4,200 sheets for covers were answered so.

**Without the model the scripts draw nothing**, unless you say `--unscreened`. Before that the owner has to go through
the photographs and [take out](README.md#keep-private-photographs-away-from-agents) what no agent may see. Do not do it for them: looking is what this is there to prevent. It is
better to make the model first. That takes no judging, and nobody has to look at anything.

### What it is

385 numbers: a weight for each of the 384 in a photograph's DINOv2 vector, and one more. They are under the key
`screen` in `photolib_taste_1.pth`. **Version 2 of `taste` does not carry them.** `taste.screens()` still reads version
1's file, so a new library needs that file even though `photolib_taste_2.pth` now chooses the covers.

### How it was made

Nobody labelled anything. `scripts/train_taste.py screens` does what was done here:

1. CLIP ViT-L/14 is shown each photograph, squeezed to 224 px square. A crop would lose a screen at the edge.
2. It says how near each is to 16 descriptions of screens and papers ("a photo of a computer monitor showing source
   code", "a photo of a passport or identity card") and to 22 of other things ("a photo of a person", "a museum
   exhibit"). The lists are in the script. The share that goes to the 16 is how likely it is to be one.
3. Logistic regression (`C=30`, both classes weighed alike) learns to tell those that CLIP puts over a half from the
   rest, from the vector that `looks` has already made. The site then needs no CLIP.

It learned from 12,399 photographs, of which CLIP put 737 over a half. Where CLIP is sure of fewer than one in fifty, the
script takes the likeliest fiftieth instead, so that there is something to learn from.

### How sure it is

These compare it with CLIP, on photographs held back from it. **They do not say how often either is right**: no person
checked.

| Leaves out what is over | Of what CLIP calls a screen or a paper | Of what CLIP is sure of (over 0.8) | Of all photographs |
|---|---|---|---|
| 0.3 | 87.2% | 96.0% | 20.2% |
| **0.4, in use** | **83.4%** | **93.8%** | **17.2%** |
| 0.5 | 80.2% | 92.9% | 14.5% |

The area under the curve was 0.924. The photographs held back were picked at random, so another photograph of the same
screen may have been among those learned from, and the true figures are lower. The script holds back whole days instead.

It leaves out far too much on purpose. In a look at 500 of the best photographs it had flagged 87, and one was a real
screenshot. For drawing sheets that costs nothing, as there are always more photographs. Do not use it to hide or sort
anything on the site. It still misses some, which is why the other two nets are there. If the owner has photographs of
work, a passport or anything else that must never be seen, have them take those out of the gallery first, as
[README.md](README.md#keep-private-photographs-away-from-agents) says. `/out` only lists what is already out.

## Asking agents

The rubric is [covers-rubric.md](covers-rubric.md). `cover_sheets.py draw` puts a copy beside the sheets. It asks for the
moment first, then the whole subject, then focus, then light and colour. The line about overexposed frames is this
owner's taste, so ask yours what they would write there before anything is judged.

### The sheets

- Each sheet is one stack, or part of one, of two to eight photographs: eight is as many as `covers` is shown. They are
  numbered in yellow and in an order drawn by lot. Copies of one picture are left out, and so are edits.
- Stacks of the level `row` come first, then what only `day` puts together. No photograph is on two sheets.
- **Whole days are held back.** A day belongs to `train`, `val` or `test` for good. Photographs of one day are too alike
  to test on when others of it were learned from. The script goes by a sum over the date, so a later round of sheets
  keeps to it. For the models in use the days of `test` were drawn by lot instead.
- `again` is part of `test` in another order, for an agent who has not seen the first. It gives the most that a model
  could reach.
- What is on each sheet is in `<work>/keys`, where no judge may look.

### The judges

One agent took 45 to 48 sheets. This was its prompt:

> You are judging photographs by eye for a personal photo library. First read `<work>/sheets/RUBRIC.md` and follow it
> exactly. Then look at every sheet 0001.jpg to 0048.jpg in `<work>/sheets/test/` with the Read tool (up to 4 images per
> message) and judge each. Read nothing else in `<work>`. Write your answers as one valid JSON object, one entry per sheet
> in that range, to `<work>/answers/test-0001.json`, saving after about every 16 sheets so nothing is lost. Other judges
> work beside you: write no other file anywhere, and pass any python inline. At the end check with python that the file
> parses, has every sheet in the range, and that each `order` lists every photo number once with its first group equal to
> `best`. Reply with one line only: how many you judged.

For each sheet it says which are best, how sure it is (0 to 3), and the whole order in groups. The order teaches more
than the best one does, since most of a stack is not the best one.

| Round | Sheets | For |
|---|---|---|
| first | 2,393 | learning, with some of its days held back as `val` |
| more, from photographs no judge had seen | 816 | the same |
| `test`, with some stacks that Sonnet had judged before | 570 | testing |
| `again` | 120 | how far Opus agrees with itself |
| a second opinion on other stacks of `test`, in another order | 336 | the same, and which stacks have a clear answer |

Of the 4,228 answers kept, 516 said there was no difference, 1,962 were a slight preference, 1,395 a clear one and 355
an obvious one. Blind chance is right on about 40% of these stacks.

**Opus against itself: 88.6%** on `test`, and 87.3% on the older stacks. That is the ceiling. **Sonnet against Opus:
76.9%** on 427 stacks. By how sure Sonnet was it was 64.8%, 82.1% and 97.1% right, where the models were 75.4%, 84.2%
and 95.7%. So the models do as well as Sonnet even where it is surest, and better elsewhere. Judge with Opus.

### How the answers became training data

After dropping what was private or could not be read, there were 2,696 stacks (10,324 photographs) to learn from, 509 in
`val`, 469 in `test`, and 99 older ones that nothing had learned from.

For each stack the loss asks that the best group score above everything, then the second group above what is left, and so
on. Each further group counts half of the one before. The whole counts by how sure the judge was. A stack with no
difference counts a twentieth, and only asks that its photographs score alike.

## The first model

`photolib_taste_1.pth` is a ConvNeXt-Tiny that is shown a photograph squeezed to 384 px square. It chose the covers until
the two models below did. It is still needed: Best photos and the styles see photographs through it, and the part that
knows a screen is in its file. `scripts/train_taste.py` makes it in two parts.

1. **It learns what four published models say** of each photograph: `topiq_nr`, `topiq_iaa`, `laion_aes` and `musiq-ava`,
   each spread alike. Three times over the photographs, 32 at a time, rate 2e-4. This needs no answers from anybody.
2. **It learns to rank stacks**, if there are answers: five times over them, at most 36 photographs at a time, rate 1e-4.
   It starts from the plain average of the four, and a tenth of the first loss keeps it from forgetting them.

Results here, on stacks judged by Sonnet: 2,223 to learn from, and 317 held back.

| | Right where Sonnet had a clear favourite (160 stacks) | Right on any (317) |
|---|---|---|
| Sharpness and exposure, as before | 58.8% | not recorded |
| `topiq_nr` alone | 60.0% | not recorded |
| After the first part | 53.8% | 47.9% |
| After the second | 73.1% | 62.5% |

Two things differ if you start with no answers. The network here had learned from those stacks before Best
photos and the styles were fitted on it, and yours will know only the first part. How much worse that makes them was not
measured.

If you make this file again later, fit Best photos and the styles again: both read its insides.

## The two models that choose

Both start from a published model and learn a small addition beside it (LoRA, rank 16, counted twice). The published
numbers never change.

| | `taste` | `covers` |
|---|---|---|
| Starts from | SigLIP2 SO400M/16 | Qwen3.5-9B |
| Is shown | one photograph, squeezed to 512 px square | up to 8 of a stack, the long side 512 px, and a question |
| Its score | from the picture's summary and the mean of its parts, through one small layer | how likely each photograph's letter is to be its next word |
| Learns in | the last 12 of its 27 blocks, and the small layer | every block of both halves, the one that sees and the one that reads |
| Kept in | 16 bits | 4 bits (NF4), both halves |
| Times over the stacks | 3, after once over the public series | 2 |
| At once | 14 photographs, 4 batches to a step | 8 photographs, 4 batches to a step |
| Rate | 1e-4, and 5e-4 for the small layer | 1e-4 |
| Memory on the card | 2.8 to 4.4 GB, over several such runs | 7.4 GB |

All of it is in the constants at the top of `scripts/train_covers.py`. Some points matter more than they look:

- **Every photograph is mirrored now and then, and each stack is shown to `covers` in a new order each time.** It has a
  small liking for some places. On the site it is asked twice, the second time backwards and mirrored, and the two are
  averaged. The two agree on 87% of stacks.
- **A larger stack is cut to eight for training**, with one of its best kept in.
- **Qwen's thinking is off** (`enable_thinking=False`), so that the letter is the very next word.
- **Two tables with a row for each word are cut to the words in the question.** That saves 3.8 GB, and without it the
  largest stacks do not fit.
- **On Windows, transformers says that it "falls back" to slower code** for Qwen3.5. That is correct, only slow.
- Set `USE_HUB_KERNELS=NO`, as the script does, or loading asks Hugging Face for compiled parts even offline.

**The public series.** FGAesthetics has series of near-identical photographs that people ranked. Only its natural
photographs were used, not the generated or cropped ones: 4,905 series, 13,078 photographs. Download `label.rar` and
`natural-img.part1.rar`, unpack them with 7-Zip into one folder, and give that to `series`. It gained `taste` a little
on most of the tests and `covers` nothing, so the script uses it for `taste` alone.

**Look at its licence before using it.** None is stated. 12,522 of its pictures come from Princeton's Phototriage, whose
archived terms allow only non-commercial research, so assume that those hold. Tell your owner, and leave step 9 out if
in doubt: the result is within a few stacks in a hundred.

**How the two are added.** A model's scores are divided by how far apart they usually are within a stack, and then the
two are summed. That is all "an equal say" means. `taste`'s are divided when it is packed (by 3.535 here), and
`covers`'s when it is used (`SPREAD`, 2.3 here). Seven ways of sharing were tried with
an earlier run of `taste`, and equal shares were the best: 81.1% over all three sets, against 80.4% with a quarter for
`covers`.

## Every model that was tried

"Right" is how often the top choice was one of Opus's favourites. The first number is over every stack where Opus had
any preference, the second over those where it was clear. There were 440 stacks in `val`, 397 in `test` and 87 older.

| Model | What was different | `val` | `test` | Older | Time |
|---|---|---|---|---|---|
| SigLIP2 SO400M/16, 512 px | on 1,991 stacks, before the 816 further sheets | 74.8 / 83.8 | 75.3 / 87.1 | 74.7 / 92.3 | 30 min |
| the same | with them | 76.1 / 82.7 | 73.3 / 87.6 | 74.7 / 87.2 | 40 min |
| the same | and the public series first | 79.1 / 87.6 | 76.8 / 87.6 | 73.6 / 82.1 | 62 min |
| **the same again, in use as `taste`** | | 78.4 / 88.0 | 77.8 / 87.6 | 72.4 / 82.1 | 76 min |
| the same | also taught by the 9B's answers on 4,792 more stacks | 75.5 / 85.8 | 75.8 / 86.5 | 74.7 / 84.6 | 3 h |
| the same | shown a whole stack at once | 75.9 / 81.3 | 72.8 / 84.7 | 73.6 / 84.6 | 40 min |
| SigLIP2 SO400M, unsqueezed, 1,024 parts | ran out of time | 78.1 / 90.7 | 73.8 / 86.5 | 69.0 / 79.5 | 39 min |
| AestheticSigLIP (`somepago`), 784 parts | already taught what is attractive | 76.1 / 85.8 | 72.8 / 87.1 | 67.8 / 76.9 | 29 min |
| SigLIP2 giant, 384 px | with the public series | 75.9 / 86.2 | 74.1 / 89.4 | 67.8 / 74.4 | 60 min |
| DINOv3 ViT-L/16, 512 px | | 69.7 / 80.0 | 71.0 / 84.7 | 70.1 / 82.1 | 35 min |
| Qwen3-VL-2B | three times over | 74.3 / 87.1 | 76.8 / 87.6 | 71.3 / 82.1 | 1.7 h |
| Qwen3-VL-8B, 4 bits | | 77.0 / 89.3 | 78.6 / 87.1 | 73.6 / 89.7 | 2.9 h |
| **Qwen3.5-9B, 4 bits, in use as `covers`** | | 78.6 / 91.6 | 79.3 / 88.2 | 78.2 / 92.3 | 3 h |
| the same | with the public series first | 79.3 / 92.0 | 78.8 / 87.1 | 74.7 / 79.5 | 5 h |

The first row's `val` had 337 stacks. One or two points between two rows is luck: with 400 stacks, the 95% margin is
about 4 points either way.

Before any teaching, on 128 stacks of `val` where chance is 38.6%: Qwen3-VL-8B 63.3%, Qwen3.5-9B 67.2%, Gemma 4 12B
59.4%.

**As the site runs them**, on 864 stacks that nothing had learned from:

| | Right |
|---|---|
| Chance | about 40% |
| `taste` alone | 78.1% |
| `covers` alone | 78.7% |
| **Both** | **81.8%** (`val` 82.0, `test` 82.5, older 78.3) |
| Opus, asked again | 87 to 89% |

The model before these, trained on Sonnet's answers, was right on 55.6% of the 99 older stacks. Adding a third
or a fourth model to the two gave between 78.8% and 82.4%, against 80.9% for these two in training. The best of those
is one of many tried, so it is most likely luck.

## Packing them for the site

`train_covers.py pack` writes both files. The site runs them in plain torch, without `timm`, `transformers`,
`bitsandbytes` or a tokenizer, so the names and shapes in the files have to be the ones that `taste.sight` and
`covers.Chooser` ask for. Four traps cost time here:

- **The half of Qwen that sees was trained in 4 bits, and has to be packed in 4 bits.** The plan was to spare it.
  `llm_int8_skip_modules=["visual"]` did not match `model.visual...`, so all 110 of its matrices went to 4 bits unnoticed.
  What was learned was learned on top of that. Packed in 16 bits, it would be another model.
- **bitsandbytes rounds twice.** With `bnb_4bit_use_double_quant` the number that each 64 weights are multiplied by is
  itself rounded to 8 bits. `four` in the script takes those from bitsandbytes and not from the weights, and stops if
  the two do not match.
- **Read the big files a piece at a time.** Mapping 19 GB of them made Windows set aside more memory than there was.
- **`taste`'s addition is merged into its weights and `covers`'s is not.** A merged addition cannot be kept in 4 bits
  without losing much of it.

`check` runs both files with the site's own code on the site's own previews. When the models in use were compared,
`covers` chose the same photograph as in training in 97 to 100% of 38 stacks, on the smaller copies that it had learned
from. `taste` did so in 96.4% to 96.7% of the stacks of `val` and `test` and 93.1% of the older ones. The rest are near
ties. Much less than that means
a mistake in the packing.

## What to fit again

| Number | Where | Here | How |
|---|---|---|---|
| `SPREAD` | `photolib/covers.py` | 2.3 | `mix` prints it |
| what `taste` is divided by | inside its file | 3.535 | `pack` does it |
| `VERSION` | `photolib/covers.py` and `photolib/taste.py` | 1 and 2 | raise it after new weights, so that everything is scored again |
| `PRIVATE` | `photolib/verdicts.py` | 0.4 | `train_taste.py screens` prints what 0.3, 0.4 and 0.5 leave out |
| the question to Qwen | `QUESTION` in `train_covers.py` | | only with new training: it goes into the file |

## How to tell that it worked

1. `take` says how far Opus agrees with itself. If that is under 80%, the rubric is unclear or the stacks have nothing to
   choose between. Fix that first, because no model can pass it.
2. `mix` on `test`. Both together should be well above chance and above either alone. Look at `test` once, at the end:
   whatever is chosen by looking at it is no longer tested by it.
3. `check`.
4. Put 40 stacks whose cover changed in front of the owner, before and after side by side. An owner who disagrees with
   the rubric is a reason to change the rubric and judge again, not to overrule the models by hand.
5. If the owner likes darker or lighter pictures than usual, compare how light the chosen ones are with the rest of their
   stacks. Here, on a scale of 0 to 255, Opus's favourites were 1.2 lighter, the new `taste`'s 2.2, and the old one's 2.8.

### How the scripts were checked

`cover_sheets.py`, `train_covers.py` and `train_taste.py` are tidied from about twenty scripts that made the models in
use. They have not been run from start to end on a library again. This was done instead:

- `tests/test_teaching_covers.py` draws sheets of a made-up library, answers them, and keeps the answers. It also tests
  the loss and how stacks are cut and put together.
- Every command of `train_covers.py` was run on made-up pictures, with SigLIP2 at its full size but random and a random
  Qwen3.5 of four layers. After `pack`, the site's code chose the same in every stack for the first, and in 11 of 12 for
  the second, whose random scores are nearly ties.
- `pack`'s parts were compared with the files in use: the questions, all 572 learned parts, a merged matrix of SigLIP2,
  and two of Qwen's matrices in 4 bits, one from each half. Every number was the same.
- `train_taste.py` was run on drawn pictures with the real published models.

## What did not help

- **A larger model of the same kind** (SigLIP2 giant), or one already taught beauty (AestheticSigLIP).
- **Letting the picture model see the whole stack.** Qwen does that better.
- **The 9B's answers as lessons for SigLIP2.** Three hours, and no better.
- **More sheets from the same library.** 2,697 stacks to learn from did no better than 1,991, by more than luck.
- **A third model in the vote.**
- **Unequal shares** for the two models.
- **Asking `covers` twice**, by itself: 77.7% against 78.2% for once. It is still asked twice, so that the answer does
  not hang on the order.
- **Published quality models as they are.** On 38 favourites of the owner, the best of six was right on 71% and sharpness
  and exposure on 61%, too few to tell apart.
- Stopped or never run: DINOv3 ViT-H+, PE-Core gigantic, a 2B model taught by the 9B, and FGAesQ, the model released with
  the public series. An open issue on its page asks whether it was trained on its own tests.

## Not recorded

- How long the agents took, and what they cost.
- How often the part that knows a screen is right, by a person's judgement.
- Whether far fewer sheets would have done. The fewest that a model learned from was 1,991 stacks.
- Whether adding Sonnet's answers to Opus's would have helped the two models in use. It was not tried.
- How good Best photos and the styles are with a first model that has learned no ranking.
