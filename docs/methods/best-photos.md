# Best photos

This is for a coding agent with this repository, its owner's own photographs and one consumer graphics card.
It covers how every photograph gets one score for how good it is, which is what "Best photos" sorts and filters by, and
how to make that score fit another owner.

It needs the first model of [Which photograph goes on top](covers.md#the-first-model). The [styles](styles.md) come
after this, since they read a file made here. [README.md](README.md) lists every part.

Figures are from the logs and files of the work, done in December 2026 on one library of 23,551 photographs. "Not
recorded" means that nobody wrote it down. Claude agents gave the marks, and Claude wrote this guide and the code. Check
your own results before relying on them.

- [The idea](#the-idea)
- [What to run](#what-to-run)
- [What the owner likes](#what-the-owner-likes)
- [Asking agents for marks](#asking-agents-for-marks)
- [How it is fitted](#how-it-is-fitted)
- [How good it is](#how-good-it-is)
- [What to fit again](#what-to-fit-again)
- [How to tell that it worked](#how-to-tell-that-it-worked)
- [What did not help](#what-did-not-help)
- [Not recorded](#not-recorded)

## The idea

What makes the better of two near-identical shots says little about which photographs of a whole library are good. A
model taught to pick covers put this owner's own favourites only a little above the middle. So there is a second score.

It learns from what the owner has chosen to show people. Here that was their Instagram. **What they posted is good. What
they did not post is unknown, and never bad**: most people post few of their good photographs, and forget many. So the
fit only asks that a liked photograph rank above others like it, and never that another one be low.

The score is one weighted sum of what two small networks already see in each photograph. It takes no time to work out, and
nothing leaves the computer.

## What to run

The computer: an NVIDIA RTX 3080 Ti (12 GB), a Ryzen 7 5800X3D (8 cores), 32 GB of memory, Windows 11, Python 3.14 and
torch 2.12.1 for CUDA. The site's own packages are enough. `<work>` is a folder outside the repository.

| Step | Command | Writes | Time here |
|---|---|---|---|
| 1 | steps 1 to 4 of [covers.md](covers.md#what-to-run) | `fingerprint`, and `photolib_taste_1.pth` in torch hub's `checkpoints` | see there |
| 2 | `python scripts/liked_photos.py add <list.txt>` | `photo_liked`, in `labels.sqlite3` | seconds |
| 3 | `python scripts/train_best.py <work>` | `<work>/seen-1.npz`; prints how good it is without marks | 1 to 2 minutes, and the fits |
| 4 | `python scripts/liked_photos.py draw <folder> --sets 5` | sheets for five agents | not recorded |
| 5 | agents mark the sheets | `<folder>/set1/ratings.json` and so on | not recorded |
| 6 | `python scripts/liked_photos.py keep <folder> --judge claude-opus-5-6` | `photo_rating`, in `labels.sqlite3` | seconds |
| 7 | `python scripts/train_best.py <work> --write` | `<work>/photolib_best_1.pth`; prints three cuts for `browse.py` | the fits |
| 8 | copy the `.pth` beside the first model, set the numbers below, run `python -m photolib.stacks` | the table `best` | not recorded |

- Step 4 takes likely good photographs by the score of a first fit. So with marks, run step 7 and 8 once before it and
  once after. Without a score it draws at random, and says so.
- Steps 4 to 6 can be left out. The fit runs with no marks at all, and step 3 says what it is worth then.
- Delete `<work>/seen-1.npz` when photographs have been added since. It is only made once.
- Back up `labels.sqlite3`. What is in these two tables cannot be computed again.
- The models are the two that the site has already: ConvNeXt-Tiny as taught in [covers.md](covers.md#the-first-model),
  and DINOv2 ViT-S/14 from [stacks.md](stacks.md#models). The judges were Claude Opus 5.6 and Claude Sonnet 5.6.

## What the owner likes

`liked_photos.py add` reads a list with one liked photograph on each line: the path that it was added from, or its
SHA-256. An original and its edits go on one line with a tab between, so that they count as one.

`--source` says how sure it is:

| Source | Means | Counts |
|---|---|---|
| `post` | They showed it to everybody | 1 |
| `story` | They like it, but showed it more lightly | 0.5 |
| `story-unsaved` | They once shared it and did not keep it | 0.05 |

### Without an Instagram export

Anything that the owner picked for being good will do, as `post`. Ask them which of these they have:

- an album of favourites, on a phone or in another program
- photographs that they had printed, framed, or put in a book
- photographs that they entered for something, or sent to people as good ones
- the ones they edited. This is weaker, since people also edit to save a bad photograph: use `story`
- failing all that, an hour with the owner. Show them a few hundred from different years and have them pick what they
  would hang on a wall

How few will do was not measured. Here there were 234 posts. The pictures should be from many days and years: twenty from
one trip teach the trip.

**Do not make up dislikes.** Photographs deleted, skipped or never edited are unknown too.

### From Instagram

What was posted has been shrunk and compressed, and often has a white frame, so the file itself is no use. Each post has
to be matched to the photograph that it came from. There is no script for this in the repository, because it was tied to
one account and to pages open in a browser. Ask Instagram for the owner's own export rather than reading the pages. This
is what worked:

1. Cut off frames and plain bars. In stories cut off one-coloured or blurred backgrounds, and names written over them.
2. Take the nearest photographs in the library by DINOv2's vector. For stories look only at those taken from 4 days
   before to 1 day after.
3. Match points between the two (SIFT), fit how one lies over the other (RANSAC), and lay it over.
4. It is the same photograph if the two then agree: a correlation of at least 0.85 with 15 matching points for posts.
   Stories needed 0.75 with 12, or 0.45 with 40.
5. If the library has a copy saved from Instagram, that is not the original. Such a copy agrees at 0.97 or more. Look for
   another file of it first.
6. Put every file of the photograph on its line: the original, and each edit.

Of 243 posted photographs 234 were found, three of them by hand, and the other nine are not in the library. Of 360 story
pictures 258 were found. Some posts and stories are other people's pictures, and find no match, which is right.

## Asking agents for marks

The liked photographs say what the best look like. They say nothing of the middle, or of kinds of photograph that the
owner seldom posts, such as family. Agents fill that in, by marking photographs out of ten for how much this owner would
like them.

The rubric is [best-photos-rubric.md](best-photos-rubric.md). Read it with the owner first. Two of its rules came from
this owner and hold for most people: a photograph of people is not worse for being of people, and frames and editing count
for nothing.

- **Each agent gets a folder of its own** with 240 photographs, twelve to a sheet, and sheets of 40 liked ones to learn
  the taste from. Up to 60 of the 240 are liked ones too (33 to 80 here), which no reference sheet of that agent shows. How well it marks
  those above the rest says whether its marks mean anything.
- The others are likely good ones, ones of people, and any at all, with no more than four of one day for each agent.
- **Nothing private.** The sheets leave out what looks like a screen or a paper, and what is hidden from Claude. This is
  the same as for the other sheets: read
  [Keeping screens and papers off the sheets](covers.md#keeping-screens-and-papers-off-the-sheets) before drawing any.
  Without the model that knows a screen nothing is drawn, unless you say `--unscreened`, and before that the owner has to
  go through the photographs themself.
- `key.json` says which are liked. It is beside the agents' folders and not in them. Tell each agent to read only its own
  folder. The prompt was no more than to read README.md there and follow it.
- Marks are only compared within one agent's sitting, so it does not matter if one is stricter than another.

What was asked here, in two rounds:

| Round | Agents | Marks |
|---|---|---|
| First | 5 Opus and 5 Sonnet, in pairs with the same liked ones and different others | 1,195 from Opus, 1,185 from Sonnet |
| Second, after a first fit: its 300 best, the old score's 300 best, stories, and others, mixed and unlabelled | 5 Opus | 1,199 |

How often a mark told a posted photograph from another (0.5 is chance): **Opus 0.69, Sonnet 0.64**, the cover score 0.44
to 0.46. On the 233 liked ones that both had marked, the two agreed fairly well, a correlation of 0.75. Use Opus, and at least five sets.

## How it is fitted

`scripts/train_best.py`. The score is a weighted sum of 768 numbers from the first model's network, 384 from DINOv2, and
the first model's own opinion. It starts from that opinion and moves only as far as the evidence moves it.

- **A frame is cut off before a photograph is looked at** (`best.unframed`). It matters: 100 framed photographs scored
  -1.06 with their white frame and 1.27 without.
- **Each liked photograph should score above 96 others**: 48 drawn from the 300 that look most like it, and 48 of the same year. So the fit
  cannot win by liking a subject or a camera.
- **Near-copies of a liked photograph count as neither liked nor unknown.** That is, a likeness over 0.9.
- **Marks count half as much**, and only where two in one sitting are at least a point apart.
- **Two things are held where they were.** Photographs of people may not sink as a whole against the rest, and edits may
  not rise as a whole against their originals. An owner who posts few people for privacy would otherwise teach it that
  people are bad: without this they fell to the 34th in a hundred.
- The weights are kept small (`SPREAD`), and LBFGS finds them in seconds.

## How good it is

Fitted five times, each time without a fifth of the days, and tested on those. For a photograph that it was not shown:

| | Posts, before (the cover score) | Posts, with this | Stories, before | Stories, with this |
|---|---|---|---|---|
| Ranks above this share of its year | 64.3% | **75.0%** | 71.2% | **79.2%** |
| In the top tenth of its year | 20% | **34%** | 31% | **43%** |
| In the top quarter | 44% | **62%** | 54% | **66%** |
| In the bottom quarter | 13% | **6%** | 6% | **4%** |

These cannot come near 100%. Many of the photographs above a post are as good as the post.

In the second round Opus marked the 300 best by the new score 7.06 on average, by the old 6.36, and photographs drawn by
lot 5.74, without knowing which was which. Those marks were then learned from too, so they are no longer a test.

It leans, and the owner should know how. In the top tenth of the library photographs of people went from 20% to 10%, and
those from phones from 36% to 29%.

## What to fit again

| Number | Where | Here | How |
|---|---|---|---|
| `TOP_TENTH`, `TOP_QUARTER`, `BOTTOM_QUARTER` | `photolib/browse.py` | 1.644, 0.926, -0.664 | `train_best.py --write` prints them |
| `INSTA_MEAN`, `INSTA_SPREAD` | `photolib/mix.py` | 0.135, 1.144 | the mean and spread of `best` over the library, once it is filled |
| `WEIGHT` | `scripts/train_best.py` | 1, 0.5, 0.05 | by how sure each source is for your owner |
| `EDITED` | `scripts/train_best.py` | names of programs and folders | whatever marks an edited file in your library |
| the name and text of the first slider | `photolib/mix.py`, `insta` | "Your Instagram" | if it learned from something else, say what |
| `VERSION` | `photolib/best.py` | 1 | raise it after new weights, so that every photograph is scored again |

For the mean and the spread:

```
python -c "import sqlite3, statistics as s; from photolib.config import load; v = [r[0] for r in sqlite3.connect(load().catalog_db.as_uri() + '?mode=ro', uri=True).execute('SELECT score FROM best')]; print(s.mean(v), s.pstdev(v))"
```

## How to tell that it worked

1. `train_best.py` prints two lines for each source: `covers`, which is the score it starts from, and `held out`. The
   second has to be clearly better. If it is not, there are too few liked photographs or they are too alike.
2. `liked_photos.py keep` prints how often each agent marked a liked photograph above another. Near 50%, its marks are
   worth nothing: leave that sitting out.
3. Sort the grid by Best photos and look at the first hundred with the owner, and at the last hundred. The last should be
   mistakes and dull ones, with no good family photographs among them.
4. Filter to photographs of people and look at the first of those.

`tests/test_best.py` and `tests/test_teaching_covers.py` cover the code with made-up photographs. `liked_photos.py` is a
tidied version of several scripts, and has only been run there. `train_best.py` is the one that made the weights in use,
changed only to run without marks or edits.

## What did not help

- **Teaching the covers' model the owner's likes as well**, so that one score does both. It then chose worse covers: its
  agreement with Sonnet on them fell from 0.94 to between 0.76 and 0.92.
- **Published quality models by themselves.** `quality`, one of the [styles](styles.md), is such a model. It put posted
  photographs above 64% of the others, no better than the cover score.
- **Marks from Sonnet**, next to Opus's. They were kept, but tell less.
- **Treating what was not posted as bad.** It was never tried, because it is not true.

## Not recorded

- How long the agents took.
- How many liked photographs are enough.
- How good it is with no marks at all, on this library.
- How good it is when the first model has learned from no judged covers. See [covers.md](covers.md#the-first-model).
