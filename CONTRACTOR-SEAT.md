# The contractor seat — working notes

Logic being settled with him before anything is built. Built against
`SEAT-SPEC.md`. **Nothing here is built yet.**

## What exists today

A contractor page already exists at `#/role/expert` — demo account
**Khatib & Alami** — but in the **old style** (`.wsrail`), not the council
seat's (`.seat6`). So this is a rebuild, not a blank page.

**Today's sidebar:** Dashboard · Workflow (50) · Shortcut features ·
Open to bids (7) · Project requests (15) · Most wanted by experts (6) ·
Your projects (11) · Watching (31) · Members (8) · Roles & permissions ·
Handbook · Attribute system.

**Today's dashboard:** the four-step chain · a pie of their register ·
reported this week · "how fast you answer" · Open to bids · My projects ·
Closing soonest · Bundled projects · the templates behind their work.

**No map.**

## HIS DECISIONS

### 1. The sidebar follows the contractor's own two steps — DECIDED

| Section | Lists |
|---|---|
| **Bids** | Bids requested · Bids won · Bids lost |
| **Fix** | Current projects · Completed projects · **Stopped projects** |

**“Stopped projects” — his word, decided.** It says what happened without
saying whose fault it was.

### 3. The map shows three things — DECIDED
1. **Their own office location**
2. **Municipalities**
3. **Projects in the area**

### 2. The lists — DECIDED

| List | Kept? |
|---|---|
| Open to bids | **yes** |
| Project requests | yes — **but see the rule below, which may contradict it** |
| Most wanted by experts | **no** |
| Your projects | **yes** |
| Watching | **no** |

**Why Most wanted goes, in his words:** it shows what your competitors are
looking at, so it is the least likely route to success. He is right, and the
code agrees: every request in that list is one **no council has certified**,
so none of them can be bid on. It is a lobbying signal, not a pipeline.

### HIS RULE ON VISIBILITY — DECIDED, and it is the big one

> *"for contracted projects, it is not for all projects. it is only for
> projects where the municipality has put up for bidding. so experts can only
> see/interact with what municipalities have put up for bidding, not all
> projects."*

A contractor's whole world is **what a council has opened to bids**. Not the
register, not reports, not certified work a council is keeping in-house.

**This kills Most wanted by experts on its own** — those jobs are uncertified,
so they were never put up for bidding.

**And it puts a question on Project requests.** That list is work the
contractor **asked the council for, before the council decided how to do it**.
By the rule, that work is not up for bidding, so they should not see it — but
they raised it themselves. **Unresolved: can a contractor ask for work at all,
or only answer what is offered?**

### 4. The "142 days" box — explained, awaiting his answer

## What the five existing lists actually are, from the code

| List | What it is |
|---|---|
| **Open to bids** | Priced, and opened to bids by the council, in the fields they work in. A council using its own crew, or a contractor it has named, does not appear — that is its choice, and it is on the record. |
| **Project requests** | Work **they** asked the council for, before the council has chosen how to do it. Asking early is how they argue for it being opened to bids at all. **It neither approves them nor wins them the job.** |
| **Most wanted by experts** | Requests **ten or more organisations** have asked to work on, where **no council has certified any of them yet**. The clearest signal the field gives about what it is ready to build. |
| **My projects** | Won and under way. Evidence each milestone. |
| **Watching** | Three lists collapsed into one line: **bundles**, **closing this season**, **staged**. Things the seat watches, not decisions it makes. |

## A finding on the "142 days" box

The box is titled **"How fast you answer"** and reads *142 days median,
against a 14-day target*.

**But that is not what it counts.** The code counts, for every request on the
chain, the days **from the day it was reported to today** — then takes the
median. It is the age of the register, not the contractor's own reply speed.
The council dashboard carries the same box, reading 129 days.

**So the label promises one thing and the number measures another.**

**Option A — rename it.** Call it what it counts: how long jobs have been
waiting since they were first reported. Nothing else changes.

**Option B — rebuild it** to measure the reply speed the title promises.
**Checked: the data does not exist.** The record holds only `tl.start` (the
report date), `tl.target` and `tl.schedule`. **There is no date for when a job
was opened to bids, and none for when a contractor replied.** So B means first
recording those dates — new data work, not a relabel.
