# The style sliders

This is for a coding agent with this repository, its owner's own photographs and one consumer graphics card.
It covers the sliders behind "Best photos", such as Moody, Minimalist or Neon night: where each score comes from, and how
to make them for another library.

It comes after [Best photos](best-photos.md), whose file it reads. [README.md](README.md) lists every part.

Figures are from the logs and files of the work, done in December 2026 on one library of 23,551 photographs. "Not
recorded" means that nobody wrote it down. Claude chose the styles and their words, and wrote this guide and the code; the
owner chose what kind of sliders they wanted. Check your own results before relying on them.

- [The idea](#the-idea)
- [What to run](#what-to-run)
- [Models](#models)
- [How each slider is scored](#how-each-slider-is-scored)
- [The small imitation](#the-small-imitation)
- [How a mix is worked out](#how-a-mix-is-worked-out)
- [Changing the styles](#changing-the-styles)
- [What to fit again](#what-to-fit-again)
- [How to tell that it worked](#how-to-tell-that-it-worked)
- [What did not help](#what-did-not-help)
- [Not recorded](#not-recorded)

## The idea

"Best photos" learned one owner's taste, so it keeps showing what they already like. The sliders are for seeing past
that. The owner asked for three things:

- they come from other people's professional photography, not from the owner's own
- they are artistic and not literal: a mood or a genre, never "buildings" or "dogs"
- a model scores them and not agents, so that every photograph has a score and new ones get theirs by themselves

Large models that match pictures to words have learned from photographs beside what people wrote about them. So each style
is a few phrases, as a photographer or a caption might put it, and a photograph's score is how well it fits them.

There are no answers to test this against. Nobody marked photographs for how moody they are. What can be measured is
whether two models agree, and looking at the first photographs of each slider does the rest.

## What to run

The computer: an NVIDIA RTX 3080 Ti (12 GB), a Ryzen 7 5800X3D (8 cores), 32 GB of memory, Windows 11, Python 3.14 and
torch 2.12.1 for CUDA. The script needs two packages that the site does not, best in an environment of their own:

```
python -m venv --system-site-packages <env>
<env>/Scripts/python -m pip install "open_clip_torch==4.3.0" "transformers==5.27.1"
```

| Step | Command | Writes | Time here |
|---|---|---|---|
| 1 | step 3 of [best-photos.md](best-photos.md#what-to-run). With nothing liked yet it stops after writing this, which is enough | `<work>/seen-1.npz` | see there |
| 2 | `<env>/Scripts/python scripts/train_style.py <work>` | what each model said, and prints how well the imitation follows | see below |
| 3 | the same with `--write` | `photolib_style_1.pth`, `styles.npz` | the fits |
| 4 | copy the `.pth` into the `checkpoints` folder of `torch.hub.get_dir()` | | |
| 5 | the command below | the table `style` | seconds |

Use the same `<work>` as Best photos. Every part of step 2 is kept in it and resumes. SigLIP2 took 1,202 s for
23,552 photographs, and measuring light and colour 559 s. The script now runs both word models in one pass, whose time was
not recorded, nor was Q-ReAlign's. All
three models are about 10 GB to download.

Step 5 stores what the large models said. Nothing does it by itself. Left out, `python -m photolib.stacks` fills the table
with the imitation, which is a little less good:

```
python -c "import numpy as np, sys; from photolib import db, style; from photolib.config import load; c = load(); d = np.load(sys.argv[1]); conn = db.connect(c.catalog_db, c.state_db); style.store(conn, [str(n) for n in d['names']], d['scores'])" <work>/styles.npz
```

From then on `photolib.stacks` scores what is added, at about 0.13 s a photograph on the card.

No sheet is drawn for this and no agent sees a photograph. If you do draw some to look at the results, they go by the same
rule as every other sheet: screened first, or gone through by the owner. See
[Keeping screens and papers off the sheets](covers.md#keeping-screens-and-papers-off-the-sheets).

## Models

| Model | From | Size | Licence | For |
|---|---|---|---|---|
| Perception Encoder PE-Core-L/14 at 336 px (Meta) | `timm/PE-Core-L-14-336`, through `open_clip` | 2.7 GB | Apache-2.0 | the 21 styles |
| SigLIP2 SO400M/14 at 378 px (Google) | `timm/ViT-SO400M-14-SigLIP2-378`, through `open_clip` | 4.5 GB | Apache-2.0 | the 21 styles |
| Q-ReAlign Mini 0.8B | `q-future/Q-ReAlign-Mini-0.8B`, through `transformers` | 2.2 GB, in 16 bits | Apache-2.0 | "Professional eye" |
| `photolib_style_1.pth` | made here | small | yours | scoring new photographs |

None of the first three is needed again once step 3 is done. No comparison of the two word models on photographic styles
was found, so both are used and averaged. Also considered: ERNIE-Image-Aes (Baidu, 8B) as the judge of quality, which at
16 GB was too big for this card, and OpenAI's CLIP ViT-L/14, which is older. Neither was run.

## How each slider is scored

There are 30, listed in `photolib/mix.py`. The first, "Your Instagram", is Best photos' own score. The rest:

**21 styles, by words.** Moody, bright and airy, dramatic light, golden hour, cinematic, dreamy, serene, solitude, gritty,
minimalist, abstract, geometric, street, documentary, portrait, grand landscape, close detail, neon night, movement,
surreal and playful. For each, in `scripts/train_style.py`:

1. Three descriptions, such as "moody low-key photography, dark shadows and a brooding atmosphere". A model says how near a
   photograph is to each, and the three are averaged.
2. Half of how near it is to eight plain descriptions is taken away ("a snapshot", "an ordinary photograph"). Some
   photographs are near to any words at all.
3. Each model's scores are spread evenly over the library, and the two are averaged.

**"Professional eye", by a judge.** Q-ReAlign Mini learned from people's marks for photographs. It is asked "How would you
rate the aesthetics of this image?", and the score comes from how likely it is to answer excellent, good, fair, poor or
bad.

**Six by measuring**, with no model (`style.measure`): brightness, contrast, colour, warmth, empty space and symmetry.

**"Unexpected"** is how unlike a photograph is to the 50 nearest to it from other days, by the vector that `looks` made.

White frames are cut off before a model is shown anything. At the end each slider is given a mean of 0 and a spread of 1
over the library, so that all of them move the order as far, and scores far out are pulled in to within 3.

How far the two word models agree on a style is a correlation of 0.59 to 0.91 over the library.

## The small imitation

New photographs should not need 10 GB of models. So a weighted sum of what the site already sees in each photograph (the
same 768 and 384 numbers as in [Best photos](best-photos.md#how-it-is-fitted)) learns to say what the large models said,
by ridge regression. Measured on days that it was not shown, as a correlation with the large models:

| Followed | Sliders |
|---|---|
| 0.88 to 0.90 | grand landscape, neon night, moody, close detail, geometric |
| 0.84 to 0.87 | serene, professional eye, dramatic light, gritty, dreamy, street, minimalist, abstract |
| 0.78 to 0.81 | cinematic, solitude, bright and airy, portrait, golden hour |
| 0.68 to 0.75 | documentary, movement, playful, surreal |

A sum like this plays safe and its scores bunch up, so they are spread again as the large models' are. The six measured
sliders and "Unexpected" are worked out for a new photograph just as for the rest.

## How a mix is worked out

`photolib/mix.py`. A mix is the sum of each slider's score times how far it is moved, from -100 to 100. "Your Instagram"
starts at 100 and the rest at 0, so with nothing moved it is plain Best photos.

One more rule matters. A style can be as strong in a black or blurred frame as in a good photograph: a pocket shot is very
moody. So in any mix a photograph that "Professional eye" puts below the middle loses by how far below it is, unless that
slider itself was moved to the left.

While a slider is moved, each stack shows whichever of its photographs fits best, among those that the
[rules of the stacks](stacks.md#the-rules) let on top.

## Changing the styles

Ask the owner what they would like to look for. To add a style:

1. Add three descriptions to `STYLES` in `scripts/train_style.py`. Write them as somebody would describe a photograph in a
   book: the light, the mood and the genre, not what is in it.
2. Add a `Slider` with the same name to `photolib/mix.py`. Each is a column of the table `style`, so it needs a migration
   as well: see `migrations/`.
3. Delete `words-*.npz` in the work folder. What the models saw in each photograph is kept, so only the words are read
   again.
4. Raise `VERSION` in `photolib/style.py`, and run steps 2 to 5 again.
5. Look at its first hundred photographs. Drop it if they are not what the words say.

## What to fit again

| Number | Where | Here | How |
|---|---|---|---|
| the weights, means and spreads | inside `photolib_style_1.pth` | | `train_style.py --write` |
| `INSTA_MEAN`, `INSTA_SPREAD` | `photolib/mix.py` | 0.135, 1.144 | see [best-photos.md](best-photos.md#what-to-fit-again) |
| `RIDGE` | `scripts/train_style.py` | 0.1 | for a much smaller library try larger ones, by what step 2 prints |
| `VERSION` | `photolib/style.py` | 1 | raise it when the scores change |

The first model has to stay as it is after this. If `photolib_taste_1.pth` is made again, make this again too.

## How to tell that it worked

1. Step 2 prints how closely new photographs will follow the large models. Under about 0.65 a slider means little for what
   is added later.
2. Move one slider to the right end and "Your Instagram" to 0, and look at the first fifty, then the same at the left end.
   Do this for each with the owner. It is the only real test there is.
3. Black frames, screens and blur should not be among the first. If they are, "Professional eye" is not working.
4. As a check on that one: here it put posted photographs above 64% of the others, and its correlation with Best photos was
   0.63 on 3,072 photographs. Nearly 1 would mean that it adds nothing, and nearly 0 that something is wrong.
5. Score a few hundred photographs again as if they were new. Here they came out at 0.78 to 0.94 of what was stored.

`tests/test_style.py` and `tests/test_client_mix.py` cover the code with made-up photographs.

## What did not help

- **Nostalgic**: its first photographs had nothing in common.
- **Painterly**: it found blur, and photographs of paintings.
- **Softness**, as a measure: it was the same as empty space.
- **Black and white** as a slider of its own: it is Colour at its left end.

## Not recorded

- How long Perception Encoder and Q-ReAlign took over the library.
- How many descriptions were tried for each style before these.
- How well any slider fits what people would call that style. Nobody was asked to mark it.
