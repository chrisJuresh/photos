# How the stacks are made

This is for a coding agent with this repository, its owner's own photographs and one consumer graphics card.
It covers what decides which photographs are stacked together, and how to make it fit another library.

Which photograph goes on top, the best photos and the styles have guides of their own, and so do
[people and pets](people-and-pets.md). [README.md](README.md) lists them.

Figures are from the logs and files of the work, done in December 2026 on one library of about 23,500 photographs.
"Not recorded" means that nobody wrote it down. Claude agents did the judging and wrote this guide and most of the
code, and the owner looked at samples. Check your own results before relying on them: "How to tell that it worked"
says how.

- [The rules](#the-rules)
- [What to run](#what-to-run)
- [How two photographs are compared](#how-two-photographs-are-compared)
- [Models](#models)
- [Asking agents](#asking-agents)
- [Fitting the numbers](#fitting-the-numbers)
- [Teaching the vision model](#teaching-the-vision-model)
- [What to fit again](#what-to-fit-again)
- [How to tell that it worked](#how-to-tell-that-it-worked)
- [What did not help](#what-did-not-help)
- [Not recorded](#not-recorded)

## The rules

The owner chose these. Another owner may want others, so ask before fitting anything: the rubric, and so every
number, follows from them. Showing two ways of stacking one real day, side by side, got a clearer answer than
describing them.

| Level | On the page | What it stacks |
|---|---|---|
| `subject` | Same subject | The same thing seen again, however the camera moved or was turned. Not something that only looks like it. |
| `row` | In a row | What looks alike, the same thing or not, until a photograph in between does not. |
| `day` | Same day | What looks alike, from anywhere in the day. |

- Each level holds together whatever the stricter one does. Something else in between never parts the same subject.
- No stack crosses midnight, except for copies and edits.
- An edit always goes under its original, whatever its date, and is never on top. That is anything from Lightroom or
  Snapseed, with a white frame, or back from Instagram or the web (`photolib/edits.py`). One whose original is not in
  the library is stacked like any other photograph, and can be on top.
- The photograph on top shows everybody in its stack whom the owner knows. Strangers never count. A photograph of
  nobody is never stacked with one of somebody.
- The owner's corrections (`stack_fix`) beat everything, and then what was said of a pair by somebody who looked.

## What to run

The computer: an NVIDIA RTX 3080 Ti (12 GB), a Ryzen 7 5800X3D (8 cores), 32 GB of memory, Windows 11, Python 3.14
and torch 2.12.1 for CUDA. The vision model needs 7 GB of the card's memory free.

`python -m photolib.stacks` does all of this in order. It resumes where it stopped, and later only new photographs
take time. It reads the catalog and the 1536 px previews, and never the originals. `photolib/pipeline/derive.py` makes
the previews when photographs are added. `photolib.substrates` is only for a library that came from this owner's older
vault, and refuses to run without it.

| Step | Writes | What it does | Time for the library |
|---|---|---|---|
| `looks` | `fingerprint`, `look` | Each photograph as one vector, its colours, its layout | Not recorded |
| `people`, `faces` | `people`, `face` | Who is in it. See [people and pets](people-and-pets.md) | See there |
| `taste` | `taste` | For the one on top. See [covers](covers.md) | See there |
| `details` | `detail` | Each photograph in parts, 32 numbers for each | Not recorded |
| `matches` | `match_look`, `match_pair` | A larger vector, and how much of one is found in the other | 10 minutes for 23,551 photographs. About 380,000 pairs: 352,579 took 88 s in a trial; the first real run was slower, and its time was not recorded |
| `edits` | `edit` | What was made from what | Not recorded |
| `assign` | `judged`, `stack` | Compares, asks the vision model, groups | 25 minutes the first time, for 31,484 questions, then about a minute |

`stack` is rewritten in one transaction, so a run that stops leaves the old stacks. With no weights for `matches` the
run does without them and says so. With none for `judge`, or no room on the card, it only counts the pairs "left for
the next run".

For a new library, in order:

1. Put the weights in place ([Models](#models)) and run `python -m photolib.stacks`. The numbers in the repository
   are a fair start.
2. Look at some days with the owner, and settle the rules.
3. Have sheets judged, and keep the answers ([Asking agents](#asking-agents)).
4. Fit the numbers, and put them in `photolib/stacks.py` ([Fitting](#fitting-the-numbers)).
5. Teach the vision model ([Teaching](#teaching-the-vision-model)). This is what helped most with the hard cases.
6. Copy the catalog, run `python -m photolib.stacks` again, and have the changes judged blind
   ([How to tell](#how-to-tell-that-it-worked)).

Copy the catalog, `state.sqlite3` and `labels.sqlite3` with SQLite's backup before any step that writes. The answers
in `labels.sqlite3` cannot be computed again.

## How two photographs are compared

Every two photographs of one day are measured (`stacks.measure`):

| Measure | From | What it is |
|---|---|---|
| `alike` | `looks` | Cosine of the DINOv2 vectors of the whole photographs |
| `colour` | `looks` | Overlap of their colour histograms |
| `layout` | `looks` | Log of how far their 8×8 thumbnails differ |
| `whole` | `details` | How well the parts of one, taken together, cover the other |
| `mutual` | `details` | How well the parts that choose each other agree |
| `known` | `matches` | Cosine of the DINOv3 vectors |
| `found` | `matches` | ELViS's score for how much of one can be found in the other |
| `apart`, `pause` | the clock | Log of the seconds between them, and of the longest pause on the way |

1. Two logistic regressions turn these into log-odds: `same` (the very same subject, which also weighs the time) and
   `similar` (alike at a glance). Both are held within ±9.
2. Two photographs less alike than 0.5 are not compared part by part. A line fitted to pairs that were compared
   guesses what the parts would have said.
3. A pair where the camera was turned scores 0.5 more. The measures know a thing less well sideways: they missed 23%
   of those pairs, and 7% of the others.
4. Where that leaves it open whether two groups join, the vision model is asked about at most three pairs between
   them. Its answer and the score are mixed by another small regression, and what those pairs move by, the rest of
   both groups moves by too. Answers are kept in `judged`.
5. What agents or the owner said of a pair replaces its score, and that of every pair between the two bursts they are
   in, unless somebody was asked about those.
6. Groups merge best first. How well two groups fit is part the average of all their pairs and part the best pair
   (`AVERAGE`). The average is what stops a chain of small steps from joining an afternoon. For `row`, only
   neighbours in time may merge.
7. Edits and copies join their originals, and stacks are divided by who is in them.

## Models

All run on the computer itself. Weights go in torch hub's `checkpoints` folder (`~/.cache/torch/hub/checkpoints`).

| Model | From | Size | For |
|---|---|---|---|
| DINOv2 ViT-S/14, `dinov2_vits14` | `facebookresearch/dinov2`, fetched by itself | 88 MB | `looks`, `details`, `edits` |
| DINOv3 ViT-L/16, `dinov3_vitl16_pretrain_lvd1689m-8aa4cbdd.pth` | Meta, who send a link once you accept the DINOv3 licence. Its code is fetched by itself, at a fixed commit | 1.2 GB | `matches` |
| ELViS, `dinov3_elvis_gld.pt` and `dinov3_detector.pt` | [pavelsuma/ELViS](https://github.com/pavelsuma/ELViS), Apache 2.0. The files are at `http://ptak.felk.cvut.cz/personal/sumapave/public/elvis/networks/` | 1.8 and 12.6 MB | `matches` |
| Qwen3-VL-2B-Instruct | [Hugging Face](https://huggingface.co/Qwen/Qwen3-VL-2B-Instruct), Apache 2.0, revision `89644892e4d85e24eaac8bacfd4f463576704203` | 4.3 GB, 3.6 GB once merged | `judge` |

- **ELViS** is repacked and not trained: `python scripts/pack_matcher.py dinov3_elvis_gld.pt dinov3_detector.pt`
  writes `photolib_match_1.pth`. It reads the files without running anything in them, and gives the same weights as
  the file in use here. They come over plain http, so compare their sha256 first:
  `8ab2fa9913f966b952bf36caebfd40b4dcfb25b1aa984ac5ae7f644554ea6fd5` for `dinov3_elvis_gld.pt` and
  `44ea9186992ef99ded8354f2320d7e18230e6c9dfa3f8d4af5ea1278f425bd76` for `dinov3_detector.pt`.
- **DINOv3 keeps its weights in 32 bits.** With the weights halved it gave numbers that were not numbers. The work
  itself is done in 16 bits by autocast, which is fine.
- **Qwen3-VL** runs in bf16 and has to be taught first. As it comes it is wrong in 41% of the close calls.
- No weights that were trained here are in the repository. They learned from private photographs.

The judges were agents of Claude Opus 5.6 and Claude Sonnet 5.6. No photograph is sent to Claude when the stacks are
made.

## Asking agents

Agents label samples, and the scoring and the vision model learn from them. They do not sort the library: 9,978 of
the photographs were ever on a sheet.

**The rubric** is [stacks-rubric.md](stacks-rubric.md), word for word as it was used in all seven rounds. It asks two
questions of each sheet, `same` and `similar`. Two answers a pair teach three levels.

**The sheets.** `scripts/stack_sheets.py` draws them with `verdicts.sheet`: one JPEG of 1500×1050 with up to 12
photographs of one day in the order they were taken, 8 px apart, each with a yellow number on black. The rows are
chosen so that the photographs are as large as they can be. One sheet of 12 answers 66 pairs.

```bash
python scripts/stack_sheets.py draw <folder> run=220 alike=220
```

It leaves the rubric beside the sheets, and deals them out in `answers/<judge>-<n>.todo.txt`, about 40 to an agent.
It also leaves `key.json`, which says why each sheet was drawn. Move that out of the folder until the judges are done.
This was the prompt in the first round, when each agent had 40 sheets in a row. With the lists, say "the sheets listed
in `<folder>/answers/sonnet-1.todo.txt`" and have the answers written to `sonnet-1.json`:

> Judge photo sheets 0001 to 0040. First read `<folder>/RUBRIC.md` and follow it exactly. The sheets are in the
> `sheets` folder beside it. Write your answers to `<folder>/answers/sonnet-0001.json` (valid JSON, one entry per
> sheet, all 40). Write nothing else, touch no other file, and send nothing online. Reply with one line: how many
> sheets you judged, plus any that were hard to judge by these rules and why.

Sheets chosen for being hard came with one more sentence:

> These were chosen because they are hard calls between "the very same subject" and "only looks like it", so look
> closely at landmarks, faces, clothes and markings.

From the third round the sheets were judged blind: nobody was told what the scoring said, or which kind a sheet was.

**Private photographs.** An agent sees what is on a sheet. Leave out anything that looks like a screen or a paper, and
whatever the owner does not want seen (`photolib/hidden.py`). The script does both. The model that knows a screen is a
small one made for `taste`, and it cannot be downloaded:
[make it first](covers.md#keeping-screens-and-papers-off-the-sheets), which takes no judging. Without it the script draws nothing unless you say
`--unscreened`. Before that the owner has to go through the photographs and
[take out](README.md#keep-private-photographs-away-from-agents) what no agent may see. Do not do it for them: looking is what this is there to prevent.

**The rounds:**

| Round | Sheets | Kind | Judged by |
|---|---|---|---|
| 1 | 440 | 220 as they were taken, 220 of one photograph and those most like it | Sonnet all, Opus 120 |
| 2 | 425 | Groups that join at a loose threshold and not at a tight one | Sonnet 324, Opus 101 |
| 3 | 120 | A test on photographs nobody had judged, 60 and 60 of the kinds in round 1 | Opus |
| 4 | 138 | Stacks near each other in time. 81 on whole days kept for testing | Sonnet all, Opus the 81 |
| 5 | 69 | Where the old scoring and the new one differ | Both |
| 6 | 160 | 60 near misses, 40 weak joins, 20 lookalikes, 40 at random | Both |
| 7 | 151 | What the vision model changed: 81 of `subject`, 40 of `day`, 30 at random | Both |

That is 1,503 sheets. Some show exactly the same photographs, and one had nothing on it that could be kept, so the
database has 1,484. In the script, `near`, `weak`, `random`, `split` and `joined` are the kinds from rounds 4 to 7,
and never show a photograph that was judged before. `run` and `alike` may. Round 2's kind and the lookalikes are not
in it: `near` and `alike` do their work.

**Disagreement.** Opus and Sonnet agreed on 97.8% of the pairs they both judged in round 1, and on 94 to 97% of the
pairs on hard sheets for `same`. A pair they disagree on is nobody's answer (`together.pairs`): it is not taught, not
tested on, and does not move a stack. What the owner says always wins. One judge is enough for ordinary sheets. Use
two for hard ones and for every test.

**Answers** are kept as they were given, by the photographs' sha256 and with the rubric, in `labels.sqlite3`:

```bash
python scripts/stack_sheets.py score <folder>   # how the stacks did on them
python scripts/stack_sheets.py keep <folder>
```

Score a round before keeping it. Once kept, its answers decide the stacks they are about, and the next run would be
marking its own work.

## Fitting the numbers

```bash
python -m pip install scikit-learn scipy
python scripts/fit_stacks.py
```

It prints what to put in `photolib/stacks.py`: `SAME`, `SIMILAR` and their starts, `LEVELS`, `AVERAGE`, and the four
lines that stand in for a comparison that was not made.

- Logistic regression on standardised measures, C = 1. Each pair weighs one over the square root of how many its day
  has, so that one big day does not decide.
- Five folds by whole day. Never split by pair: two photographs of one day are too alike to test each other.
- Thresholds are chosen by F1 over whole stacks, and not over pairs. One wrong pair can join two large groups.
- The first numbers came from 27,136 pairs, with 833 on other days held back.

What each addition did to whole stacks, on days not fitted to:

| | Before `matches` | With `matches` |
|---|---|---|
| `subject`, F1 | .891 | .908 |
| `row`, F1 | .958 | .967 |
| `day`, F1 | .905 | .930 |
| `subject`, hard sheets kept for testing, F1 | .601 | .838 |

The curve around the best threshold is flat: for `subject`, F1 was .897 at 0, .908 at 0.6 and .898 at 1.2. The measures
overlap (their correlations run from .75 to .93), so a new fit can give quite different weights and nearly the same
scores. Fitted again to the 30,384 pairs there are now, the scores correlate at .996 with the ones in use. Compare
the F1 and not the weights.

`photolib/details_basis.npy` says which 32 numbers of each part are kept. It is the average and the first 32 principal
directions of 60,000 parts of this library's photographs, and it is general enough to keep. To make another, run
`python scripts/fit_stacks.py basis photolib/details_basis.npy`, which writes over the old one, raise
`details.VERSION` so that everything is described again, and fit again.

## Teaching the vision model

The measures count what two photographs share, which says little about two animals of one kind, or one flower from both
sides. A small vision model can tell, once it is taught what the owner means by the same.

It is shown both photographs, 512 px on the longer side, and this:

> Two photographs taken by one person on the same day. Which is true?
> A: Both are of the very same subject: the same building, view, statue, dish, object, animal or people, in the same
> place on the same occasion, even if the camera moved, turned, zoomed, or the light changed.
> B: They look like the same kind of picture, but the subject is a different one: another animal, another painting,
> another house, another plate, another stretch of the path, other people.
> C: They do not look alike.
> Answer with one letter.

Nothing is generated. The scores of the three letters give both log-odds: `same` is A against B and C, and `similar`
is A and B against C.

```bash
python -m venv --system-site-packages <env>
<env>/Scripts/python -m pip install transformers==4.57.6 peft==0.22.0 scikit-learn   # <env>/bin on Linux
<env>/Scripts/python scripts/train_judge.py pairs <work>
<env>/Scripts/python scripts/train_judge.py train <work> <model> --minutes 60
<env>/Scripts/python scripts/train_judge.py answer <work> <model>
<env>/Scripts/python scripts/train_judge.py mix <work>
<env>/Scripts/python scripts/train_judge.py merge <work> <model>
<env>/Scripts/python scripts/train_judge.py check <work> <model>
```

Take a new work folder for each try: `train` goes on from what it finds there. It holds sha256s and answers about
private photographs, so keep it off git.

Then copy `photolib_judge_1.pth` beside the other weights, put `SAME_HEARD` and `SIMILAR_HEARD` in
`photolib/stacks.py`, and raise `judge.VERSION` if a model was in use before. `photolib/judge.py` runs the network with
torch alone, so the site needs neither library.

**Data.** 30,539 pairs from 359 days and 7,477 photographs. `same`: 10,411 yes, 19,971 no, 157 undecided. `similar`:
14,209 yes, 16,142 no, 188 undecided. 10,893 are close calls, where the scoring is within 3 of nothing.

**Split.** Five folds by whole day. One fold, 71 days, is never taught. The score beside each pair is from weights not
fitted to its day either. The test is 500 close calls from 66 of the days held back.

**Settings.**

| | |
|---|---|
| LoRA | rank 16, alpha 32, dropout 0.05, on the attention and feed-forward layers of the part that sees and the part that reads, and on what joins the two: 24.7 of 2,150 million weights |
| Precision | bf16, and the LoRA in fp32 |
| Optimiser | AdamW, 1e-4, weight decay 0.01, gradients clipped at 1 |
| Schedule | 50 steps up, then a cosine down to 5% over the minutes given |
| Batch | 8 pairs, 4 on the card at once, with gradient checkpointing |
| Loss | Cross-entropy on `same`, plus half of that on `similar`. Undecided pairs are left out |
| Sampling | Close calls three times as often, each day by one over the square root of its size |
| Variation | The two swapped half of the time, both mirrored half of the time |

**Result.** It saw 9,392 pairs in 59 minutes. The model in use is this one, so it never learned from the 71 days.

| On the 500 close calls | Wrong | AUC |
|---|---|---|
| The scoring alone | 21.4% | .857 |
| Qwen3-VL-2B as it comes | 41.4% | .601 |
| Qwen3-VL-2B taught | 17.0% | .916 |
| That added to the scoring | Not recorded | .925 |
| Qwen3-VL-8B (4-bit) taught, 4,000 pairs in 96 minutes | 15.8% | .925 |

The 8B was `unsloth/Qwen3-VL-8B-Instruct-unsloth-bnb-4bit`, with `bitsandbytes` 0.51. It is slightly better alone, but
answers 3.2 pairs a second where the 2B answers 11 to 13, and used on the unsure pairs it moved no whole-stack F1 by
more than .007 on `day` and nothing on `subject`. The 2B is in use.

On whole stacks of the 71 days, with the mix fitted to half of them and tried on the other half, six times over:

| F1 | Scoring | And asked |
|---|---|---|
| `subject`, hard sheets | .899 | .949 |
| `subject`, the other sheets | .897 | .905 |
| `day`, hard sheets | .948 | .963 |
| `day`, the other sheets | .912 | .922 |

With every question answered as the agents would have, `subject` on the hard sheets would be .970, so little is left to
gain from a better model.

**Things that go wrong.**

- The graphics driver gave up again and again under load ("illegal memory access") until the card was held to 250 W
  (`nvidia-smi -pl 250`, as an administrator, until the next restart). `train` saves its place every 75 seconds. Start
  it again and it goes on.
- After that error nothing in the same process can use the card, so `judge` runs in a process of its own.
- `transformers` 5 could not read the 4-bit weights. The training script is written for 4.57.6.
- `check` compares `photolib/judge.py` with the original network. Here the log-odds were .125 off usually and .985 at
  most, with a correlation of .9988.

## What to fit again

| Where | What | How |
|---|---|---|
| `stacks.py` | `SAME`, `SIMILAR`, both starts, `LEVELS`, `AVERAGE`, `WHOLE`, `MUTUAL`, `KNOWN`, `FOUND` | `fit_stacks.py` |
| `stacks.py` | `SAME_HEARD`, `SIMILAR_HEARD` | `train_judge.py mix` |
| `photolib_judge_1.pth` | The vision model | `train_judge.py` |
| `stacks.py` | `TURNED` | By hand, after the vision model was taught: 0.5 took missed turned pairs from 19 to 16 for `same` and 47 to 37 for `similar`, with no new wrong joins. More than that added some |
| `stacks.py` | `PERSON`, `PERSON_BIAS` | Fitted to who is in 178 sets of photographs. The script is not in the repository |
| `edits.py` | `KEPT`, `AGAIN` | By hand. They are the names that this owner's cameras, apps and folders give |
| `edits.py` | `AGREE` | By hand. Other shots of one scene reached 0.6, and edits began at 0.73 |

These were chosen and not fitted, and should do anywhere: `SAID`, `SURE`, `COMPARE`, `TIGHT`, `LOW`, `NEAR`, `ASKED`.
The last four decide how much is asked. Asking about more pairs takes longer and gains little.

The first fit had the answers from rounds 1 and 2 to go on.

## How to tell that it worked

1. **Before anything goes live**, compare on days the weights never saw. `fit_stacks.py` and `train_judge.py mix` do.
2. **After a change**, keep a copy of the old catalog and have the differences judged by both judges, blind, on
   photographs nobody has judged:

   ```bash
   python scripts/stack_sheets.py draw <folder> split=80 joined=80 random=40 --against <old catalog>
   python scripts/stack_sheets.py score <folder> --against <old catalog>
   ```

   Ask for both ways. A change that only joins looks good on `split` sheets alone. The `random` sheets say how the
   stacks usually are; the others are the hardest there are, and look far worse than the library does.
3. **Look at it** on real days, with the owner. That is how it came out that photographs taken sideways were being
   missed, which no figure had shown because it was in none of the tables.

What the last round said, on 858 photographs nobody had judged:

| | Pairs right | F1 | Joined wrongly | Missed | Sheets wholly right |
|---|---|---|---|---|---|
| `subject` before the vision model | .822 | .830 | 159 | 288 | 53% |
| `subject` with it | .922 | .928 | 65 | 130 | 78% |
| `day` before | .870 | .908 | 160 | 167 | 73% |
| `day` with it | .928 | .949 | 83 | 97 | 85% |

On the random sheets alone `subject` went from .960 to .963 of the pairs right, with 87% and then 90% of the sheets
wholly right. The weak spot was sheets where the vision model had split a stack: it was better on 14 and worse on 14.

The library then had 23,512 photographs in 6,004 stacks and singles by subject, 5,263 in a row and 4,879 by day.

`tests/test_stacks.py`, `test_matches.py`, `test_judge.py`, `test_edits.py` and `test_teaching.py` cover the code with
drawn pictures and no models. They say nothing of whether the stacks are good.

## What did not help

- Gradient boosting in place of logistic regression: slightly worse everywhere.
- SIFT with RANSAC as another measure: +.002 average precision.
- A small network trained on the DINOv3 parts: average precision .927 to .932 on pairs. Not worth another model.
- DINOv3 features weighted by attention: no better.
- Leaving out DINOv2's measures once DINOv3 and ELViS were there: F1 .775 on the hard sheets, where all of them gave
  .838.
- RoMa v2, a dense matcher: average precision at most .913 on 1,000 pairs, as good as `mutual` already was, and slower.
- More answered pairs in the regressions, 27,000 to 30,000: no change beyond .004 F1. They helped the vision model.
- Teaching the 2B for two and a half hours: 15.2% wrong and not 17.0%, but the same AUC and no better stacks (.941).
- The 8B alone, averaged with the 2B, or only on the unsure pairs: see above.
- Asking yes or no instead of three answers, or showing 768 px: little difference on 96 pairs, with an untaught 8B.
- A larger bonus for turned photographs: more wrong joins.
- Dividing stacks by recognised faces in place of what agents had said of who is there: 57 bad splits. Names now only
  narrow down what the agents said.
- A stricter `row`: a bar high enough to part different subjects that look alike would also refuse at least 69% of the
  pairs that agents call alike. That level is meant to stack them.

## Not recorded

- How long `looks`, `details`, `edits` and the first full `matches` run took.
- What the agents cost, in tokens or time.
- The exact pairs `WHOLE` and `MUTUAL` were fitted to are gone. Fitting to all pairs compared directly gives the same
  numbers. `fit_stacks.py` uses only the unlike ones, which is closer where the lines are used.
- What the regression weights in use would be with disputed pairs left out. When they were fitted, Opus's word beat
  Sonnet's. Leaving such a pair open came later, with the vision model.
- The mix in use was fitted to 1,365 answers for `same` and 1,343 for `similar`, in which pairs from rounds 4 to 6 were
  counted twice. `train_judge.py` counts each once, and gives slightly different numbers.
- The scripts here are tidied from the ones that were used. On the saved results they give the same regression weights
  from the same measures, the same 500 test pairs, and exactly the weights in use for the matcher and, from the saved
  LoRA, the vision model. Drawing sheets, and all of `train`, were only tried on drawn pictures and a tiny network: the
  training itself was not run again.
