# photos

A local-first photo and video vault: a Python standard-library server and a Svelte 5 client
over two SQLite databases, browsing about 24,500 tiles published into `G:\vault`.

This is a personal development project, approved by the owner's manager, to improve how they
use AI in their work. That is context, not a waiver: any organisation-level policy that applies
to a session still applies.

The owner asks for work directly in chat. There are no tickets, specs or decision records to
read or to write.

## Layout

- `photolib/`: the website. `grid` is the server, `browse` the grid's queries, `triage*` the
  triage half, `rebuild` the Apply-to-grid job, `immich` what the owner's Immich showed (not in use).
  `config`, `db` and `migrate` sit under everything.
- `photolib/pipeline/`: files into tiles. Hashing, EXIF, decoding, derivatives, RAW+JPEG
  grouping, the triage survey, state snapshots. Its `__init__` lists the modules. The website
  runs these as subprocesses and does not import them.
- Add photos is `photolib/pipeline/importer.py` (scan, then add), `photolib/import_api.py` and
  `ui/src/add/`. It never writes to the card or folder it reads.
- `photolib/stacks.py` decides which photographs are stacked and which goes on top, from what
  `looks`, `details` and `matches` measure, `people` finds, `taste` scores, and `together` and `verdicts` hold.
  Where that leaves it open whether two groups join, `judge` asks a vision model on the graphics card about a few
  pairs, once each. It learned from the agents' answers; its training is in `E:\photolib\archive\stack-judge-2026-12`.
  Which goes on top is `taste`, which scores each by itself, and `covers`, a larger vision model that is shown
  the best few of a stack together, once each, with an equal say. Only what Opus said beats both: they
  are right more often than Sonnet was. Their training is in `E:\photolib\cover-trial-2`.
  It has three rules: `subject`, `row` and `day`. The stackings before it are in `archive/`. The
  owner's rule: the one on top shows everybody in its stack, nobody is never stacked with somebody,
  and only people the owner knows count (`faces.known`: named, or called a friend), never strangers.
  `edits` finds what was made from another photograph (Lightroom, Snapseed, a white frame, back from
  Instagram or the web): it always stacks under its original, whatever its date, and is never on top. `stack_fixes` holds the owner's corrections, which always
  win.
- `photolib/faces.py` finds and groups every face, and matches them to whoever the owner named on
  `/people` (`names.py`, `ui/src/people/`). The names and answers are in `state.sqlite3`. The owner
  would rather take a wrong face out than miss one, so it leans towards tagging. `pets.py` does the
  same for animals, as rows of the same table. The grid of somebody named starts with the
  surest and folds the less sure away, a part at a time (`names.TIERS`). On `/people` a face held, or "One by one", opens its whole photograph
  with the face ringed, to answer there (`ui/src/people/Look.svelte`). Selected in the grid, photographs
  can be said not to be of somebody (`names.not_in`), which holds for every face in them. The hosted site has the same `/people`
  and the same answers: `publish` sends it a small picture of each face, encrypted like the photographs, and whose each is and where in its photograph,
  inside the encrypted catalogue; never what a face is recognised by, nor one the owner said is nobody. What is answered there
  shows there at once and is kept encrypted on the server (`photolib/answers.py`), until Apply to grid here brings it home.
- `photolib/best.py` scores every photograph for the Best photos sort and filter. It learned from
  the owner's Instagram through `scripts/train_best.py`: posted means good, not posted means
  unknown, never bad.
- `photolib/mix.py` lists the Style sliders behind Best photos and `style.py` scores them. The
  owner wants them artistic rather than literal, taken from others' photography, and scored by
  models and not agents. `scripts/train_style.py` ran the large models once; new photographs get a
  small imitation of them. While a slider is moved a stack shows its best match for them, of the
  photographs its rules let on top.
- `photolib/fullsize.py` makes each gallery photograph at its own size, which the viewer shows once it is
  zoomed into, here and on the hosted site. It comes from the JPEG, which is also what stands
  for a photograph with both, and from a RAW only when there is nothing else: the RAW's detail over the
  colours of the preview the camera put inside it. `publish` makes them from `G:`, encrypted, in `full_root` on `C:`.
  `ui/src/lib/Overlay.svelte` fetches it early where the connection costs nothing (`detail.js`), and on
  mobile data only for somebody who zooms in: the owner minds their data there and not on Wi-Fi.
- `photolib/hidden.py` is `/out` (`ui/src/out/`): what was triaged out, and the owner's marks on what
  Claude may never look at. See hard rule 10. The marks are in `state.sqlite3`. An ID the owner copies
  there is a sha256: `python -m photolib.hidden why <id>` says why it went out, without looking at it.
- `ui/`: the client's source. `photolib/static/`: what it builds to.
- `photolib/days.py` keeps the day folders; `backup.py`, `backup_target.py` and `sealed_target.py` copy the photographs,
  databases, previews and model weights to the server and restore them.
- The website on the server, https://photo.chrisj.uk and https://gallery.chrisj.uk, is `photolib/hosted.py`: `grid`,
  behind a password. All it can write is what was taken out there and who was said to be who, encrypted: `photolib/taken_out.py`, which Apply to
  grid starts with, to triage the same photographs out here, and `answers.py` with it; and the accounts. `photolib/publish.py` encodes the gallery with `webpics.py`, encrypts it with
  `sealed.py` and sends it. The server's disk holds nothing readable, whoever is logged in there,
  and must stay that way: nothing decrypted, no password and no key is ever written or logged there.
  `deploy/hosted/` is its container, and `update.sh` there runs each release of `main` (see
  Releasing). The library key is `E:\photolib\hosted\key`.
- `photolib/accounts.py` is who else may sign in there, which the owner decides on `/accounts` (`ui/src/accounts/`): a
  password each, and the people whose photographs it shows. An account must have no route to anything else. It is
  given a catalogue of its own that holds nothing else (`only`, which lists the tables that may stay), a
  picture is sent only if it is in that, and what is the owner's alone is in `PRIVATE` and `OWNERS` in
  `hosted.py`, refused to everybody else. A new route, or a new table or column in the catalogue, has to keep to all three.
  The owner sees the site as an account does at `/as/<account>/`, without signing in as them. The session stays the owner's,
  or a phone would delete what it keeps, so whatever the client asks for goes through `root` in `ui/src/lib/viewing.js`.
  The page also lists who is signed in on which device, the owner too, and ends any of it from there. Each is a file of
  `sealed.Sessions`, and what it says of the device is encrypted. An open page asks `/api/here` each minute (`ui/src/lib/ended.js`),
  so that one signed out from elsewhere locks what the phone keeps.
- The sign-in page there is `photolib/static/login.html`: one still photograph to the edges, another only when the page is
  loaded again, with the name and the password on a bar of the header's glass at its foot, and a button of the photograph's own main
  colour (`tint.js`). The owner chose it over showing the app there: it is to be a sign-in page in the app's style.
  `ui/src/login/`, built to `login.js` and to `login.css`, which `hosted.py` puts into the page, shows the photograph and signs in without leaving the page; the form
  works without it. The photographs are lent for one load by the owner's landing page (`C:\Users\Chris\Desktop\landing`). That
  project alone decides which may be seen without a password, and marks, scrambles and encrypts each copy. None is kept or
  served here, and `photos.js` must not weaken what it does to them.
- On a phone the hosted site installs as an app. `ui/src/sw.js` answers from what the phone keeps and
  `ui/src/lib/keeper.js` keeps it: the page, the lists, and as many sizes of the pictures as the owner
  chose under the phone icon, packed by `packs.js`. `/api/mark` says when that is out of date, so whatever changes an
  answer without changing the catalogue or the code has to change the mark. The
  pictures are encrypted there (`ui/src/lib/sealed.js`, `Sealed.java`) with a key the server gives whoever is signed in. Signing
  out, or a session that ended, deletes that key and the lists and leaves the pictures, which open again after a sign-in.
  Nothing else that says anything of the library may be written on a phone without going the same way.
- `android/` is the hosted site as an Android app, which fetches the pictures with the app closed and keeps them
  itself. A release of the site reaches it without a new app. It, the web app and a phone's browser show one page:
  `ui/src/lib/keeper.js` has a store for each place the pictures are kept, `inbrowser.js` and `inapp.js`, and
  `tests/test_keeping.py` tests both alike.
  `android/README.md` says how to build and try it. The owner gets it on a phone from the site, under the phone icon, once
  `python -m photolib.publish app` has sent it there. Its signing key is in `E:\photolib\android`, and never in git.
- `migrations/`: numbered SQL, applied to both databases. `tests/`: pytest.
- `docs/grid-queries.md` and `docs/glass-material.md`: read when touching those areas.

`catalog.sqlite3` can be regenerated. `state.sqlite3` holds the triage decisions and cannot.
`labels.sqlite3`, beside the catalog, cannot either. It holds the owner's answers about which
photographs belong together, which the weights in `stacks.py` were fitted to and nothing reads now,
and the verdicts on which photograph should be on top and on which are of the same thing, the
owner's and the agents', which every `photolib.stacks` applies as pairs (on top, only Opus's), and what the owner put on
Instagram with agents' marks. Copy a live database with SQLite's backup API or `VACUUM INTO`, never
`cp`, which misses the WAL.

## Commands

```bash
python -m photolib.grid --open          # the website, http://127.0.0.1:8770
python -m photolib.migrate              # apply pending migrations
python -m photolib.pipeline.group       # rebuild the tiles; the UI's Apply to grid runs this
python -m photolib.stacks               # describe new photographs, find their faces and regroup the stacks
python -m photolib.faces                # find the faces and pets in new photographs and match them to the names
python -m photolib.verdicts             # which covers Opus has not compared; `sheets` draws them to be judged
python -m photolib.pack --dry-run       # the grid's textures and 768px pictures; the website keeps them up to date
python -m photolib.taken_out            # bring home what was taken out and answered on the hosted site; Apply to grid runs it
python -m photolib.days --dry-run       # `G:\Photos by day`, hardlinks named as the camera did
python -m photolib.backup --dry-run     # everything the site needs, to `backup_target` over ssh
python -m photolib.volume lock          # closes the volume of the older backup, if a restore or a check left it open
python -m photolib.publish --dry-run    # the website on the server; a backup ends by doing it, and it ends by updating chrisj.uk (`landing_root`). `site` sends compose.yml and update.sh
python -m photolib.restore_state --list # roll triage back to a snapshot
```

`photolib.stacks` resumes where it stopped, and only new photographs take any time.
`photolib.substrates` copies 1536px derivatives from `G:` to the NVMe, where it reads them. These
commands act on the real vault, so run one only when asked to.

## Tests

```bash
python -m pytest tests/test_group.py -q                  # one file
powershell -NoProfile -File scripts\run-tests.ps1        # all of it, several files at a time
```

- While working: only the test files for what is being changed.
- Before landing a change to code: all of it, once, after the last edit. If something fails, fix it,
  rerun the files that failed and those the fix touches, and not the whole suite again.
- A change to documentation or comments alone: none. To tests alone: the files changed.

Always run the full suite with the script, never as one `python -m pytest tests`, which takes ten
minutes. It outlasts a tool call's console, which then kills it, so the script runs it detached
and prints where `pytest.done` (the exit code) and `pytest.out` will appear. Whole suites on this
computer take turns, so yours may first wait for another session's; `pytest.out` says so. Tests use
temporary databases and synthetic media only, never a path from `config.toml`, and never load a model.

## Sharing the computer

Several sessions work on this computer at once, and a busy CPU is normal. It is a fast desktop:
do not wait for it to go quiet, or mention it unless it changed a result. Start a script that will
keep several cores busy with `nice -n 5 python ...` from the Bash tool, which Windows applies as
below-normal priority to it and its children, so it uses the spare time and slows nobody else. Run
tests, the website and anything being timed at normal priority. Only one such script at a time per
session, with at most 6 worker processes.

## The `G:` drive

`G:` and `F:` are a 10 TB USB disk that the owner keeps asleep because it is noisy, so `G:` is often
missing. That is not a fault, and it is not unplugged. Wake it whenever the work needs it, without
asking: this is what the owner's own taskbar button runs. From PowerShell:

```powershell
schtasks.exe /run /tn "\DriveSleep\10TB Wake"
```

It returns at once. Wait up to a minute for `Test-Path G:\vault`. If you woke it, put it back when
nothing is using it, with `"\DriveSleep\10TB Sleep"`: first check that no backup, import, rebuild
or other session is reading `G:`, since that takes the disk offline under them. If it was already
awake, leave it awake. `C:\ProgramData\DriveSleep\drive-power.log` says what happened. The website,
the previews and the databases are on `E:` and do not need it; originals and backups do.

## Judging a change by eye

Judge anything seen (looks, readability, layout, stacks, scrolling) on the owner's real library,
never on a demo library or drawn pictures: those are smoother and more regular than photographs,
and a design settled on them can be wrong. The owner has agreed to this; do not ask again. It
applies to subagents and to the examples put to the owner. Made-up pictures are only for pytest,
and for trying what writes to the library, such as an import or a rebuild.

From the worktree, on a copy of the state database, so that nothing done there reaches the real one:

```bash
python -c "import sqlite3,sys; sqlite3.connect('file:E:/photolib/state.sqlite3?mode=ro',uri=True).backup(sqlite3.connect(sys.argv[1]))" <scratchpad>/state.sqlite3
python -u -m photolib.grid --port 8931 --state <scratchpad>/state.sqlite3
```

The catalog is opened read-only, and a rebuild or an import is refused. Stop the server when done.
Screenshots stay in the scratchpad: never in git, a PR, an artifact or anything else online.

## The UI

```bash
cd ui && npm run check && npm run build
```

`photolib/static/bundle.{js,css}`, `cards.js` and `sw.js` are build output and are committed, so the server runs without
node. Edit `ui/src`, rebuild, and commit both. The build refuses to run in the main checkout. No
literal `style="..."` in a `.svelte` file: the CSP blocks it. Use classes or `style:` directives.

## Hard rules

1. Source media and published vault objects are immutable. Nothing deletes, moves, renames or
   overwrites them.
2. Reject, favourite, rate, exclude and stack are metadata. They never become file operations.
3. No media work inside an HTTP request. Handlers query, serve existing derivatives, write
   metadata, or start a background job.
4. No media, databases, derivatives, logs or screenshots of real photos in git.
5. Test a migration on a copy first, and never migrate while anything is writing.
6. `G:` and `F:` are one slow USB disk. Run one heavy job at a time and leave it alone.
7. Only the gallery (`photo_member`) goes to a server: no original, preview or blur of a photograph
   that was triaged out.
8. No photograph goes anywhere on a server that can be seen without a password: no public share,
   web folder or open link. The owner's one exception is what the landing project's own checks let through,
   shown only by its methods: its page, and behind the sign-in form.
9. No readable copy of a photograph, preview or database goes on a server's disk. A backup is
   encrypted on this computer (`photolib/sealed_target.py`) and its key never goes there. What was backed up
   before that is in an encrypted volume (`photolib/volume.py`), which stays locked and is never written again.
   The owner's Immich shows HugeWD only, and is never given a photolib photograph.
10. Only for triage and triaged-out photographs; the gallery has none of these, so ignore this rule there.
   Never look at a photograph or video hidden from Claude (`photolib/hidden.py`) unless it is blurred or
   censored, in any session or subagent. That is each one the owner marked, and everything taken out by a rule. The website sends no picture of one and a hook
   refuses to open one, but neither knows a picture made from one: whatever draws pictures, crops,
   frames or sheets for Claude keeps to `hidden.allowed(conn, photos)`, or uses `python -m photolib.hidden blur`.
   Only the owner adds a mark, takes one off, presses "Show hidden photos" or asks for `/o/...?show`. Look at `/out` itself only with blurred copies, as
   what the owner has yet to mark is there too.

Keep changes small and do only what was asked. Validate at the boundaries (user input, files,
subprocesses, HTTP) and not for things that cannot happen.

## Landing a change

Nothing is written in the main checkout; a hook denies it. One change, one worktree, one PR into
`development`. `main` is the release branch: see Releasing.

```bash
git fetch origin development
git worktree add .claude/worktrees/<name> -b <name> origin/development
# edit, test, stage paths by name (never `git add -A`), commit, then from the worktree:
python .claude/scripts/land.py
git status --short        # in the worktree: nothing you need, new files included
# then ExitWorktree with "keep", and from the main checkout:
git worktree remove .claude/worktrees/<name>
git branch -D <name>
```

Land without waiting to be asked. `land.py` pushes, opens the PR, squash-merges it, deletes
the remote branch and updates the main checkout. If `git worktree remove` refuses, look at which
files it means before using `--force`: that deletes new files git has never seen, for good. If a merge command fails, check `gh pr view <n> --json state` before retrying:
it has often merged. Never `git stash`; every worktree shares it.

Updating the main checkout is the session's job, never the owner's: do not hand them git commands
for it. `land.py` does it after a merge, and `python .claude/scripts/land.py --update-main` does only that. It clears files that
differ only in line endings or already hold what is coming, and pulls. If it stops on a real edit, find out whose it is and leave it. A running site needs a
restart to pick up changed Python.

### Leave `development` ready to release

Whoever lands on `development` releases it straight after (see Releasing), so check before landing
that it can be. Give a tricky judgment like this one to an Opus 5.6 agent
(`model: "opus"`): the question and the code, not your own answer.

Before landing a change to what the server runs or is built from (`photolib/`, `ui/`,
`deploy/hosted/`, `.github/workflows/release.yml`), have it judge `git diff origin/main` in the
worktree, which includes what else is waiting to be released:

- Does the new code run on the data already on the server? `publish` may not have renewed it, so a
  new table or column can be missing there.
- Does it import anything the server's image lacks?
- Can anything private (names, faces, paths, anything unencrypted) now reach the server or a
  stranger?
- Does the hosted page show a control that cannot work there?
- Is there a step for the owner, such as `python -m photolib.publish site`?

Fix what it finds, and put any step for the owner in the PR. After landing, wait for
`development`'s run to pass; if it fails, fix that too. Then release it.

## Releasing

A merge into `main` puts the gallery's code on https://gallery.chrisj.uk. Every session
releases what it landed on `development`, by itself: the owner has said so for good and is not to be
asked. Only something that would break the site, or needs a step of the owner's first, holds it back,
and then say what. `development` is tested by the same workflow (`.github/workflows/release.yml`), so
wait for its run to pass first, and merge the commit that passed, without deleting `development`:

```bash
gh pr create --base main --head development --title "Release <date>" --body "<what is in it>"
gh pr checks <n> --watch
gh pr merge <n> --merge --match-head-commit <sha>
```

If a release is open already, use that one. If `development` has moved on, whoever moved it releases
yours with theirs, unless that session has ended: then wait for the new run and release both.

GitHub then tests `main`, sends the image to its registry, and waits for the site to say it runs
that commit. The server fetches it within two minutes and goes back to the last one if it does not
start. GitHub has no way into the server, and must not be given one: the repository is public.
`compose.yml` and `update.sh` reach the server only by `python -m photolib.publish site`, which the
owner runs. To undo a release, revert it on `development` and release that. Photographs do not wait
for a release: a backup sends them.

A change to what goes into the Android app is a new version of it: raise `VERSION` in `android/build.py`,
and once the release is live run `python -m photolib.publish app`. `android/README.md` has the steps.
