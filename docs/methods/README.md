# How the stacks, covers, best photos and styles were made

This is for somebody who wants the same on their own photographs, and for the coding agent that does the work.
Nothing that was trained here is in the repository: it learned from private photographs. What is here is every
script, rubric, setting and result needed to make your own.

| Guide | What it covers |
|---|---|
| [People and pets](people-and-pets.md) | Who is in each photograph |
| [Stacks](stacks.md) | Which photographs belong together |
| [Covers](covers.md) | Which one goes on top, and what keeps screens and papers away from agents |
| [Best photos](best-photos.md) | One score for how good each photograph is, learned from what its owner likes |
| [Styles](styles.md) | The sliders: moody, minimalist, neon night and the rest |

Each says what to run, which models it used and where they come from, how agents judged, how the training was done, what
to fit again, how to tell that it worked, what did not help, and what nobody recorded.

## Before you start

**For the owner.** Read these before an agent begins:

- **Agents will look at your photographs.** Claude judges sheets of them, so those pictures are sent to Anthropic. The
  models that then run on your library stay on your computer. Go through "Keep private photographs away from agents"
  below first.
- **Some models and pictures are not for commercial use.** The face models are for non-commercial research, and so is
  part of an optional set of pictures that the covers can practise on. DINOv3 has a licence of Meta's to accept. Each
  guide lists what it knows of the licences. Check them yourself.
- **Expect it to take days,** and the agents are the costly part. They judged about 1,500 sheets for the stacks,
  4,200 for the covers and 3,600 photographs for Best photos. What that cost was not recorded.

**For the agent.** You need an NVIDIA card with 12 GB, about 32 GB of memory, and room for about 70 GB of downloads.
Every time in the guides is from an RTX 3080 Ti. Set up the site as the [main README](../../README.md) says and read
[CLAUDE.md](../../CLAUDE.md), whose rules about the photographs and databases hold here too. Its paths, drives and server
are this owner's: put yours in `config.toml`. Then:

- Make a separate Python environment for each guide that asks for one. They need different versions of the same packages.
- Run one thing on the card at a time.
- Before any step that writes to them, copy the databases with SQLite's backup. Never copy the files of a live one.
- Keep work folders, sheets, answers and weights outside the repository, and never commit them.
- The training scripts are tidied versions of the ones used here. They were tested on made-up pictures, and not run again
  from start to end on a library. Check each result as its guide says before you go on.

## Keep private photographs away from agents

No sheet may show a screen, a document, a passport or a bank card. Before the first sheet is drawn:

1. The owner keeps such photographs out of the gallery, as sheets are only drawn from what is in it. Best is not to add
   them. One that is already there is selected in the grid, taken out with "Take out", and gone once "Apply to grid" has
   run. The `/out` page then lists it, and pressing it there also stops Claude from opening it in any other way.
2. Make the small model that knows a screen or a paper. Nobody has to judge or look at anything for it. See
   [Keeping screens and papers off the sheets](covers.md#keeping-screens-and-papers-off-the-sheets).

Without that model the scripts draw nothing. Do not use `--unscreened` to get past that unless the owner has been through
the photographs. The model misses some, so what the owner takes out matters.

## The order to do it in

Later steps read what earlier ones make, so keep to this order.

| | Step | Who | Guide |
|---|---|---|---|
| 1 | Put the published weights for the stacks in place | agent | [Stacks: models](stacks.md#models) |
| 2 | Decide whether faces are described on the card or the processor, then add the photographs. That finds people and faces and makes first stacks with the numbers in the repository. The pets fail this time, as expected | agent | [People and pets](people-and-pets.md#the-order-to-do-it-in) |
| 3 | Teach the pets network, and run `python -m photolib.faces` | agent | [People and pets](people-and-pets.md#teaching-it-what-a-pet-is) |
| 4 | Name people and pets on `/people`, and take out what agents may not see | **owner** | [People and pets](people-and-pets.md#the-order-to-do-it-in), and above |
| 5 | Make the first model, which also knows a screen: `screens`, `marks` and `learn` | agent | [Covers, steps 2 to 4](covers.md#what-to-run) |
| 6 | Agree on what a stack is, on real days | **owner** and agent | [Stacks: the rules](stacks.md#the-rules) |
| 7 | Have sheets judged, fit the numbers, teach the vision model, stack again | agent | [Stacks](stacks.md#what-to-run) |
| 8 | Have stacks judged, train the two models, pack and check them, stack again | agent | [Covers, steps 5 to 15](covers.md#what-to-run) |
| 9 | Run `learn` of step 5 again, now that there are answers about covers, and copy the file into place | agent | [Covers: the first model](covers.md#the-first-model) |
| 10 | Choose photographs that they like | **owner** | [Best photos](best-photos.md#what-the-owner-likes) |
| 11 | Fit Best photos, have some marked by agents, and fit it again | agent | [Best photos](best-photos.md#what-to-run) |
| 12 | Score the styles | agent | [Styles](styles.md#what-to-run) |
| 13 | Look through the stacks, covers, best photos and each slider, and correct what is wrong | **owner** | "How to tell that it worked" in each guide |

- **Step 7 comes before 8** because the covers are judged stack by stack. If the stacks change much, some of the answers
  about covers are no longer about anything.
- **Step 9 comes before 11 and 12** because Best photos and the styles both see photographs through that model. Make it
  again after them and they have to be made again too. It was done in this order here: the network had learned from
  judged covers first. How much worse they are without that was not measured.
- After this, new photographs need nothing. Adding them runs `python -m photolib.stacks`, which does all of it.

## If you want less than all of it

- **With no judging at all**, do steps 1 to 5, 10, 12 and the parts of 11 that need no agents. The stacks then use this
  library's numbers, which are a fair start. The close calls between stacks are left open, covers go by
  sharpness and exposure, and Best photos learns only from what the owner likes.
- **What helped most for the effort:** the taught vision model for the stacks, on the hard cases, and the two models for
  the covers. The pick was one of Opus's favourites in about 82% of stacks, where chance is 40% and Opus agrees with
  itself in about 88%.
- **Judge with Opus** where it matters. Against a second look by Opus, Sonnet was right on 77% of covers, which is fewer
  than the trained models. For whether two photographs belong together the two agreed on 94 to 98% of pairs, so there
  Sonnet will do for ordinary sheets.

## Models at a glance

The judges were Claude Opus 5.6 and Claude Sonnet 5.6. Everything else runs on your own computer. Exact files, revisions
and licences are in each guide.

| For | Models in use |
|---|---|
| People and pets | SCRFD-10G, LVFace-B, AdaFace IR-101, Faster R-CNN ResNet50 v2, SigLIP2-giant (Avito) |
| Stacks | DINOv2 ViT-S/14, DINOv3 ViT-L/16, ELViS, and Qwen3-VL-2B, taught here |
| Covers | SigLIP2 SO400M/16 at 512 px and Qwen3.5-9B in 4 bits, both taught here |
| Best photos | ConvNeXt-Tiny, taught here, and DINOv2 ViT-S/14 |
| Styles | Perception Encoder L/14, SigLIP2 SO400M/14 and Q-ReAlign Mini, and a small imitation of them for new photographs |
