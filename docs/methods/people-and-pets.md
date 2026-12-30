# People and pets

How the People page came to know who is in each photograph, and how to do the same with your own.
It is written for a coding agent that has this repository, its owner's photographs and one consumer
graphics card. The other parts are listed in [README.md](README.md).

The code is the authority on what it does: `photolib/faces.py`, `photolib/pets.py`,
`photolib/names.py` and `ui/src/people/`. This says in what order to use it, why it is as it is,
and what to measure again.

**Where the figures come from.** Those marked *(log)* are from the logs of the sessions that built
this on 28 and 29 December 2026. Those marked *(script)* were printed by `scripts/measure_people.py`
on 30 December, from the names the owner had given by then. What nobody recorded is said to be so.
The library has 23,552 photographs and is one household's, so expect other numbers.

## What comes out

- Every face has a row in `face`: where it is, how plain it is, a description of 1,024 numbers, and
  a group of faces that look like one person. So has everybody a photograph is of whose face does
  not show, and every pet.
- The owner names a group once. Every other face like it is then given to that person, with how
  sure that is, and the grid can be filtered by name.
- No photograph is sent anywhere by any of it.

Counts on this library: 10,945 faces in 5,373 photographs, 1,541 people without a face to go by,
and 2,675 animals in 1,342 photographs *(read from the catalog)*.

## The order to do it in

You need Python 3.14 with what the main README lists, and `scipy`, `onnxruntime` and `torchvision`.
The versions here were torch 2.12.1, torchvision 0.27.1, onnxruntime 1.27.0, scipy 1.17.1 and
OpenCV 5.0.0. Set the paths in `config.toml` and run `python -m photolib.migrate`. Every command is
run from the repository's root.

The computer: an NVIDIA RTX 3080 Ti with 12 GB, a Ryzen 7 5800X3D with 8 cores, and 32 GB of memory.

1. **Decide where the faces are described, before adding anything.** Adding photographs looks for
   faces by itself. As shipped, two of the three face networks run on the processor, which took about
   0.2 s a photograph and 0.3 s a face here. For a large library, install `onnxruntime-gpu` in place
   of `onnxruntime` and have `_session` in `faces.py` ask for `CUDAExecutionProvider`. Check that
   `get_providers()` of the session then lists it first: with the plain package it is only warned
   about, and the processor is used.

2. **Add the photographs**, on the website, or with `python -m photolib.pipeline.importer scan
   --source <folder>` and then `add`. This leaves a row in `photo` and a 1536px copy under
   `substrate_root` for each. Everything below reads those copies and never the originals. `add` ends
   by running `photolib.stacks`, which first finds the bodies (`photolib.people`: everybody a
   photograph is of, with their build and clothes, in the `people` table) and then does step 4.
   - **The pets fail this first time**, with "The faces and pets were not all looked at", as the
     network of step 3 does not exist yet. The faces are done by then and are kept.
   - The stacks need models of their own, which are another part of this write-up. If it stops there
     for want of those, the bodies and faces are kept too.

3. **Teach the pets network, once.** `python scripts/train_pets.py <work folder>`, then copy the
   `photolib_pets_1.pth` it writes there into the `checkpoints` folder of `torch.hub.get_dir()`. It
   is not in git and nothing downloads it. See [Teaching it what a pet is](#teaching-it-what-a-pet-is).
   Its own progress line said 13 minutes on the card *(log)*, for fewer crops than it would take now.
   The 12 GB it downloads were not timed.

4. **Find, describe, group and match.** `python -m photolib.faces` does the people and then the
   pets. It resumes where it stopped and looks only at photographs it has not seen, so after step 2
   this is the pets. Bodies are not looked for here, only by `photolib.stacks`; without them somebody
   whose face does not show is left out.

   | Pass | Time for the whole library | Where |
   | --- | --- | --- |
   | Finding faces | 0.19 to 0.23 s a photograph, so about 80 min | processor, 6 at once *(log)* |
   | Describing faces | 0.32 s a face, so about an hour | processor *(log)* |
   | The same two on the card | about 20 min for the last 22,184 photographs | a separate GPU build of onnxruntime, not what is shipped *(log)* |
   | People without a face | 14 s | processor *(log)* |
   | Grouping, matching | 22 s, 3 s | processor *(log)* |
   | Pets, all of it | about 50 min | the card, with about 10 GB of its memory in use *(log)* |

   The two processor times are worked out from a trial on 36 photographs and 32 faces. Without a card the
   pets are out of reach: describing the animals in ten photographs took 219 s on the processor
   *(log)*.

5. **The owner names people.** `python -m photolib.grid --open`, then `/people`.
   - The groups that look like somebody they know come first, the largest first, with a few pets
     above them. Typing a name gives it to the whole group. "See them all" lets them take out
     whoever is somebody else first. The same name given to two groups joins them.
   - "Not someone I know" puts the faces of a group away. New photographs of that stranger can be
     offered again.
   - After each answer the website runs `python -m photolib.faces match` in the background, and the
     new matches appear.
   - On a person's page the matches are in parts by how sure they are. The owner presses the wrong
     ones. "The unmarked ones are right" keeps the others; the marked ones are only kept by "Not …"
     at the foot of the page, or by saying there who it is, and are forgotten if the page is left
     first. "One by one" shows each whole photograph with the face ringed.

   The owner here named 30 people and put away 797 strangers' faces in about 15 minutes
   *(times of the answers)*. The names and answers are in `state.sqlite3`. Nothing can recompute
   them, so back that file up.

6. **Measure, and fit the thresholds.** `python scripts/measure_people.py`. See
   [What to fit again](#what-to-fit-again). After changing a constant run `python -m photolib.faces`,
   which groups again; `match` alone does not. A change to what counts as a face or a pet (`SCORE`,
   `PET`, `FAINT` and the like) needs `VERSION` raised in that file too, so that every photograph is
   looked at again. The owner's answers survive all of this: they are kept by photograph and place.

7. **From then on** nothing needs doing. Adding photographs and "Apply to grid" both run
   `photolib.stacks`, which runs step 4 on what is new. "Apply to grid" starts with a snapshot of
   `state.sqlite3` and stops there if `backup_root` is on the same drive as that file.

## The models

Each is downloaded into the `checkpoints` folder of `torch.hub.get_dir()` the first time, except the
last, which goes to Hugging Face's own cache. The face files and SigLIP2-giant are checked against the
SHA-256 in the code.

| Model | For | From | Size | Licence |
| --- | --- | --- | --- | --- |
| SCRFD-10G with five points, from InsightFace's `antelopev2` | finding faces | Hugging Face `immich-app/antelopev2`, `detection/model.onnx` | 16.9 MB | non-commercial research |
| LVFace-B, taught on Glint360K (ByteDance) | describing a face | `bytedance-research/LVFace`, `LVFace-B_Glint360K.onnx` | 455.5 MB | the code is MIT; the card says the models are for non-commercial research |
| AdaFace IR-101, taught on WebFace12M | describing a face, and saying how plain it is | `minchul/cvlface_adaface_ir101_webface12m`, `model.safetensors` | 261 MB | none stated for the weights; the card says to follow the licence of WebFace |
| Faster R-CNN ResNet50 FPN v2, `COCO_V1` | finding bodies and animals | torchvision | 175 MB | not checked |
| SigLIP2-giant, taught by Avito on 695,091 cats and dogs | telling animals apart | `AvitoTech/SigLIP2-giant`, `model.safetensors` | 7.5 GB, of which the picture half is kept in half precision: 2.3 GB | Apache-2.0 |
| `photolib_pets_1.pth`, one linear layer | whether it is a pet, and which kind | made by `scripts/train_pets.py` | 33 KB | yours |
| SigLIP2 SO400M/14 at 378px | teaching the last one; not needed afterwards | `timm/ViT-SO400M-14-SigLIP2-378`, through `open_clip` | 4.5 GB | Apache-2.0 |

Finding the bodies also uses DINOv2 ViT-S/14 for the build, and OpenCV's YuNet and SFace, which are
downloaded the same way and belong to the stacks.

**The face models rule out commercial use.** AdaFace and SigLIP2-giant are loaded into networks
written out in `faces.py` and `pets.py`, so that no code from a model's page is ever run.

**Claude's part.** No Claude model labelled a face or named anybody. Claude Opus 5.6 looked at
sheets of animal crops and said which showed the household's two pets, which is what the pet models
were compared on, and looked at samples of what each step got wrong. The owner had earlier told
friends from strangers in groups made by an older model; those answers were carried over
into the table `face_friend`. They decide which unnamed groups are offered first, and who counts for the
stacks. Nothing here fills that table, so in a new library a group is offered as known when it was seen on
two days or in four photographs, and only named people count for the stacks.

## How a face gets a name

Everything named in capitals is a constant at the top of `faces.py`, `pets.py` or `names.py`.

**Finding.** Each photograph is looked at twice, 1280 and 480 pixels across (`SIDES`): once for
small faces and once for one that fills the frame. A face is kept from a score of 0.4 (`SCORE`) and
16 pixels (`LEAST`). Both are low on purpose.

**Describing.** The face is turned upright by its eyes, nose and mouth, at 112 pixels, and each
network sees it as it is and mirrored. The two vectors are set side by side. How alike two faces are
is the mean of the two networks' cosines. AdaFace was taught to give a poor picture a short vector,
so that length is kept as `clear`.

**Grouping.** Only plain faces start a group: `clear` of at least 14 (`CLEAR`) and a score of at
least 0.6 (`FACE`). They are clustered by average linkage, cut at a likeness of 0.38 (`GROUPED`). A
vague face then joins the nearest group if it is at least 0.33 like it (`JOINS`), and a group that is
less than half plain is dropped. This matters: vague faces look more like each other than like
anybody, and before the rule one group of hats, leaves and backs of heads drew in 890 faces of
other people *(log)*.

**Matching.** A face is scored against each named person by the mean of the three known faces it is
most like (`NEAREST`), and goes to the best of them from 0.30 (`LIKELY`). Besides that:

- a photograph has one of each person, so of two candidates the likelier one gets the name;
- a group photographed together with somebody twice or more (`TOGETHER`) is not them, unless a face
  is more like them than like the rest of its own group;
- what the owner said about a face, or about who is not in a photograph, always wins.

**No face to go by.** Somebody seen from behind is compared by build and clothes with everybody
within an hour (`HOUR`), named or not, so that a stranger is not taken for a friend for want of
anybody else. This is never called more than a guess.

**How sure.** `names.py` turns the likeness into what the page and the grid show:

| Shown as | Likeness | |
| --- | --- | --- |
| Sure | 0.45 and over, or the owner said so | not worth looking over |
| Likely | 0.38 to 0.45 | |
| By clothes and build | kept as a number up to 0.2 | |
| Unsure | 0.30 to 0.38 | the most often wrong |

## How a pet gets a name

The page, the answers and the grouping are the same. What differs:

- **The detector is only a hint.** It took a cockatiel for a cat, a dog, a sandwich and a doughnut, and
  leaves for birds. So anything it calls an animal or a teddy bear is looked at from a score of 0.05, and
  where nothing in a photograph was a pet, so is the whole photograph.
- **The linear layer decides** whether it is a pet: from a chance of 0.4 (`PET`), or 0.75
  (`FAINT_PET`) where the detector scored under 0.3 (`FAINT`). That second rule took out 397 of
  3,072 finds *(log)*, nearly all of them junk in the ones looked at.
- **Each kind has its own scale.** Two different birds are far more alike to this network than two
  dogs, as it was taught cats and dogs. A match, a likely one and a sure one start at a likeness of
  0.55, 0.68 and 0.78 for cats, dogs and small pets (`ALIKE`), and at 0.76, 0.84 and 0.90 for birds
  (`ALIKE_BIRDS`).
- **An animal like nobody in particular** goes to a named one of its kind that was there within the
  hour, unless its own group has four photographs or more. It is always shown as a guess.
- A group needs only a quarter of plain pictures (`MOSTLY`). At a half a real small group was lost;
  at none there were 53 groups, six of them feathers and cage bars *(log)*.

## Teaching it what a pet is

`scripts/train_pets.py` needs no labels from anybody. A large model that reads compares every animal
crop with the sentences in `WHAT` ("a pet cockatiel", "a pigeon", "a leaf", "a statue"). A single
linear layer on the vector `pets.py` already makes is then taught to give the same answer, so that
the large model is not needed again.

- **Data:** 8,990 crops the detector took for animals, in this library's own photographs. A fifth
  of the photographs is held back for the test, and the layer that is written is then taught on all.
- **It will not give you these figures again, even here.** Those crops had a detector score of 0.3 or
  more, which was `SCORE` at the time. It was lowered to 0.05 afterwards and the layer was not taught
  again, so the script now collects many more and fainter crops. That is probably for the better: the
  layer in use never saw anything so faint, which is why `FAINT_PET` had to be so strict. Try yours
  with a lower one.
- **Settings:** soft cross-entropy with an L2 penalty of 0.0001, LBFGS, at most 300 steps, from zero.
- **Needs:** `pip install open_clip_torch transformers`, 4.5 GB of model beside the 7.5 GB of
  SigLIP2-giant, and a graphics card.
- **Result:** of 418 pets held back it kept 94.5%; 83.5% of the 473 it kept were pets; 94.0% were
  given the same kind *(log)*. These are against the large model's opinion, not a person's.

**For your own pets**, before running it:

1. Edit `WHAT`. Put your animals in under their kind, by breed and colour, and in the ways they are
   really photographed: asleep, blurred, from behind, in a cage. Under `none` put whatever yours
   could be mistaken for: the wild birds, farm animals and statues where you live and travel.
2. An animal of another kind, such as a rabbit that deserves its own word or a tortoise, needs that
   kind added to both `WHAT` and `pets.KINDS`, in the same order. It must also be something the
   detector calls an animal, or fill the photograph.
3. The work folder keeps what both networks said of every crop in `animals.npz`. If you change
   `WHAT` or the model, delete that file first, or the old answers are used.
4. Put the weights in place, raise `pets.VERSION` if you have run the pets before, and run
   `python -m photolib.faces`. Name each pet on `/people` and take out what is not it.

## What to fit again

Every likeness threshold was fitted to this library. The face ones are likely to hold elsewhere,
since they depend mostly on the two networks. The pet ones may well not: they rest on 169 pictures of
one cockatiel, 72 of one terrier, and only 80 of other animals.

Name at least a dozen people and each pet, look over what they were given, and run
`python scripts/measure_people.py`. It reads the two databases, changes nothing, prints no names and
takes a minute.

| Constant | Fit it to | What it printed here *(script)* |
| --- | --- | --- |
| `faces.GROUPED` 0.38 | the likeness that lets about 1 in 1,000 pairs of two people through, where the groups of the named are still few | 0.37 lets 0.10% through and takes 92.2% of the pairs of one person. At 0.38 the 30 people are in 33 groups. At 0.42 they are in 65 |
| `faces.JOINS` 0.33 | a little under `GROUPED` | takes 95.2% of one person's pairs and 0.36% of two people's |
| `faces.LIKELY` 0.30 | the likeness that lets 1 in 100 through. Lower finds more and is wrong more. Keep it between `names.UNSURE` (0.25) and `names.LIKELY`: under the first, faces are shown as "By clothes and build", and over the second the pets' scale is out of order | 0.30 |
| `names.LIKELY` 0.38, `names.SURE` 0.45 | `GROUPED`, and the likeness that lets fewer than 1 in 10,000 through. Change the same two numbers in `pets.SURENESS` | 0.43 lets 0.01% through |
| `faces.CLEAR` 14, `faces.FACE` 0.6 | your eye. Look at the crops of the largest unnamed groups; if one is of hats and blurs, raise these | chosen by looking at sheets of crops; no sweep was recorded |
| `pets.GROUPED` 0.7 | the highest cut at which each pet is still in one or two groups | the bird is in 1 group up to 0.70 and in 4 at 0.75. The dog is in 2 from 0.65 to 0.75 |
| the first of `pets.ALIKE` and `ALIKE_BIRDS` | enough of the pet found on other days, against how much you will take out by hand | named by 5 pictures, 99.3% of the dog and 92.3% of the bird on other days |
| `pets.PET`, `FAINT_PET`, `SCORE` | your eye, on photographs taken near your pet's that were not tagged | see the check for missed ones below |

How to read it honestly:

- The owner names whole groups, and the groups were made by the same likeness at the same cut. So the
  figures for people with names flatter the model, both for one person and for two, and that no group
  held two people at 0.38 is hardly a surprise. What it can show is that a cut is too high: one person
  in many groups.
- The fairest figure is the one in brackets, for two faces in one photograph where they are not both
  named. Of 11,469 such pairs 1.13% were over `GROUPED` and 2.18% over `LIKELY`. That is an upper
  limit, as a mirror, a collage or a picture on a wall shows one person twice.
- For pets, "the others answered for" are only animals the page had wrongly given to that pet, so
  they are the hardest there are. The 78% of them it takes for the bird is not how often it is wrong.

## The owner's rules it follows

- **Lean towards tagging.** The owner would rather take a wrong face out than miss one, because
  looking through what was picked is easier than searching the whole library for what was not. That is
  why `SCORE`, `LIKELY` and `PET` are low, why a guess by clothes is made at all, and why the page is
  split by how sure it is. If your owner would rather see only what is certain, raise
  `LIKELY` first, to 0.38 at most.
- **Only people they know count.** For the stacks, somebody counts who has a name or whose group the
  owner called a friend (`faces.known`). A stranger in the background never decides anything. Being seen
  often is not enough: of twenty such groups the owner looked at, six were nobody they knew.
- **What the owner said always wins**, and no later run undoes it.

## How to tell that it worked

1. **The run ends** with `looked for faces in … new photographs; … groups, … taken for somebody
   named`, and the same for pets. Run it again and it looks at 0. Here the faces made 2,789 groups
   and the pets 41.
2. **`scripts/measure_people.py`** on named people. Here, from five faces of somebody, it found 98.2%
   of their plain faces on other days, with 0.7% of the others the owner had answered for *(script)*.
3. **Clothes.** The same script hides half of the named faces. Of 1,164 people it then took 949 for
   somebody, 98% of them rightly, so it found 80% *(script)*. The first trial, on groups before
   anybody had a name, was right for 90% and found 87% *(log)*; it had to choose among everybody.
   The script gives it only what the owner said, and not the matches by face, so a real run finds no
   fewer.
4. **Look for the missed ones.** Take a hundred photographs from within ten minutes of your pet's
   that were not given to it, and look at them. Of 98 here about 10 did show the bird. The hints from
   0.05 and the look at the whole photograph then found 7 of those 10, and wrongly flagged about 2 of
   200 other photographs *(log)*. This was not repeated after `FAINT_PET` was added.
5. **Look at what was found.** Open the least sure part of each person's page. The known mistakes
   here are empty cages, drawings of birds, birds in zoos and museums, and a few swans and ducks.

What the owner's own answers say so far: the bird's group had 1,311 pictures when it was named, and
1,266 of them stand after the owner took some out, which is 97%. None of the dog's 349 has been taken
out. Whether the owner has been through all of them is not known. How often
each part of a person's page is wrong is **not recorded**: a match that is turned down loses its
likeness, and the owner had not yet looked over most of the people.

## What was compared

**Face networks** *(log)*. 678 faces of 49 people the owner had called friends in the older groups,
against pairs of faces in one photograph, which are two people. The older groups were partly wrong,
so only pairs that at least one network accepted are counted, 3,901 of them. This is the share of
them found at a cut that lets the given share of two people through:

| | 1 in 100 | 1 in 1,000 | none at all |
| --- | --- | --- | --- |
| AdaFace | 91.4% | 88.3% | 83.2% |
| LVFace-B | 91.0% | 89.7% | 89.5% |
| glintr100, which comes with `antelopev2` | 87.8% | 56.1% | 38.5% |
| **AdaFace and LVFace-B** | **91.4%** | **90.3%** | **89.6%** |
| all three | 91.3% | 88.6% | 87.9% |

Two things favour the pair that was chosen. Five photographs in which it saw one person twice, such as
a mirror or a collage, were left out as wrong pairs of two people. And on every pair, unfiltered, the
best three were within a point of each other at 1 in 1,000: 48.8% for AdaFace, 49.5% for LVFace-B and
49.0% for the two. What decided it was that the pair is never far behind the better one: AdaFace falls
away at the strictest cuts, and LVFace-B at the loosest.

**Pet networks** *(log)*. The animals Claude had labelled, each named by five or fifteen pictures and
looked for on other days. 1.000 is perfect and 0.5 is a coin:

| ROC AUC, five / fifteen named | the dog | the bird | time for 13,440 crops |
| --- | --- | --- | --- |
| **SigLIP2-giant (Avito)** | 0.999 / 0.996 | 0.979 / 0.987 | not recorded |
| DINOv2-small (Avito) | 0.994 / 0.996 | 0.729 / 0.790 | 64 s |
| DINOv3 ViT-L (Meta) | 0.997 / 0.998 | 0.970 / 0.977 | 548 s |
| giant and DINOv3 | 1.000 / 1.000 | 0.981 / 0.986 | |

The small one is as good for a dog and useless for a bird. On Avito's own test of cats and dogs the
giant names the right animal first 82% of the time and the small one 72%.

## What was tried and did not help

- A third face network beside the two: worse than the two alone.
- AdaFace given blue, green, red, as some of its code does: worse. It wants red, green, blue.
- Letting every face start a group: the vague ones made groups that drew everybody in.
- DINOv3 beside the giant: next to nothing for the bird, for a second large network to run.
- The detector's own word for the animal: far too often wrong.
- The detector from a score of 0.3: it missed a bird asleep in a hand.
- Pairs made without anybody looking, to test the pet networks ("two in one photograph are two
  animals", "months apart are two animals"): one animal is often found twice in a photograph, and it
  is the same pet months later. The labels had to be made by eye.
- Showing a pet by its plainest picture: that was often a tail or a wing. The page now prefers one
  with the whole animal in the frame.

## Not recorded

- How long the bodies of step 2 took, and any of the downloads.
- What the pets layer scores when it is taught on crops from 0.05.
- The time SigLIP2-giant alone took over the crops of the comparison.
- How `CLEAR`, `FACE`, `PET`, `MOSTLY` and the ends of the pet scales were narrowed down, beyond that
  they were chosen by looking at sheets of crops.
- How often a match at each level of sureness is wrong.
