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
| **Bids** | Open to bids · **Bids submitted** · **Bids lost** · **Asked to bid** |
| **Fix** | Current projects · Completed projects · **Stopped projects** |

**Settled 29 Dec:**
- **Bids won is removed.** It was the same jobs as Current projects.
- **Bids submitted** — his word, decided. The contractor has bid on a job the
  council put up, and is waiting to hear. His note: **"no one can bid on an
  expert's behalf"** — a contractor always places their own.
- **Asked to bid** — his name, decided. Jobs the contractor asked the council
  to put out to bid. Replaces what the app calls *Project requests* (the tab)
  and *Asked* (the board column).
- **Open to bids** is the list of work a council has approved, priced and
  opened. It is how a contractor finds a job at all, so it leads the section.

**“Stopped projects” — his word, decided.** It says what happened without
saying whose fault it was.

### 3. The map shows three things — DECIDED
1. **Their own office location**
2. **Municipalities**
3. **Projects in the area**

Plus, from angle 4: **what else is open to bids near the job they are looking
at** — the margin is in the travel not repeated.

**Where it lives — DECIDED: both.** Its own line in the sidebar, and on the
dashboard.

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

**REVISED BY HIM, and this is the precise form of the rule:**

> *"they can see all, request all, but only work on approved bids"*

So **seeing is open, acting is not.** A contractor may look at the whole
register and ask for anything on it. What they cannot do is **work** on
anything until a council has opened it to bids and accepted theirs.

That keeps **Project requests**. **Most wanted still goes** — not for
visibility now, but for his original reason: it shows what competitors are
chasing, which is the least likely route to success.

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
**HIS CHOICE:** *"it would be more interesting to see reply speed than how long
it's been in their inbox, since they are bidding."*

**The honest problem.** The record holds only `tl.start` (the report date),
`tl.target` and `tl.schedule`. **There is no date for when a job was opened to
bids, and none for when a contractor replied.** Nothing real can be derived
from what exists.

So B needs two new dates per request: **opened to bids**, and **replied**.
Two ways to get them for the demo, and the difference matters because of
`waitDays`, which was a hash of the request id dressed up as a measurement:

1. **Generate them once, into the data file**, each derived from that
   request's own real report date so the ordering is plausible and stable, and
   say plainly in the box's footnote that the bid timings are demo data while
   the report dates are real.
2. **Leave the box out** until real bidding happens.

**Not decided.** Option 1 is only acceptable if the box says what it is.

---

## His six angles — all accepted, 29 Dec

1. **What to photograph this week to get paid** — ordered by money waiting on evidence not yet sent.
2. **Win rate** — how often their bids win.
3. **Why they lost** — show the winning price.
4. **The map as margin** — what else is open to bids *near* the job they are looking at, not only where their own jobs are.
5. **The template as a free quote** — show their bid against the template's own price band.
6. **Their record wins them work** — completed against stopped, in public.

## THE BLOCKER: four of the six have no data behind them

Checked in the code, not assumed.

| Angle | Data today | Verdict |
|---|---|---|
| **4. Map, work open nearby** | pins, governorates, the bundles engine | **buildable now** |
| **5. Template price band** | 84 templates, unit rates, `projPrice` | **buildable now** |
| **1. Evidence to get paid** | milestone **definitions** exist (548 across 84 templates) \u2014 **nothing records which are done** on a given request | needs data |
| **2. Win rate** | **none.** `bids` is a *route* (how a council chose to procure), not a set of bids. No bidders, no prices, no winner per request | needs data |
| **3. Why they lost** | **none at all** | needs data |
| **6. Completed vs stopped** | `st === 'complete'` exists; **there is no stopped state** | needs data |

**The real finding.** The council seat worked because the record is
council-shaped \u2014 reports, certification, pricing. **The contractor's world is
almost entirely unmodelled:** bidding, winning, losing, delivering evidence and
getting paid are not in the data at all.

### The proposal: one new sidecar file

Four sidecars already exist and are loaded the same way: `bs4-tplmeta.js`,
`bs4-assign.js`, `bs4-rates.js`, `bs4-forecast.js`. A fifth, **`bs4-bids.js`**,
would hold per request:

- when it was **opened to bids** and when each contractor **replied** (this is
  also what Option B needs for the speed box)
- **who bid and at what price**, so win rate and "why you lost" become real
- **who won**
- **which milestones have been evidenced**, so the get-paid list works
- a **stopped** state, so the third Fix list has something in it

Generated once, stable, stored in the file \u2014 **never a hash at render time**,
which is what made `waitDays` indefensible. Every page using it says plainly
that bidding is demo data while the reports underneath are real.

**Not decided.**

## One more thing found: the expert's five steps already exist

`EXPCOLS` defines them: **Asked \u00b7 Can bid \u00b7 Won \u00b7 Delivered \u00b7 Paid.**

His sidebar is **Bids** (requested, won, lost) and **Fix** (current, completed,
stopped). The two overlap but are not the same: **EXPCOLS has no "lost" and no
"stopped"** \u2014 the two states the data cannot express. Reconcile before building.


---

## The dashboard — proposed, 29 Dec

Built on the council's measured grid (`SEAT-SPEC.md` §4): four equal columns,
11px gap, boxes 13px radius. **Fewer boxes than the council's, not more** — he
cut that one from eight to a four-box band and two lists abreast, and the same
shape is used here.

### The strip at the top
**Their own five steps, not the council's four.** `EXPCOLS` already defines
them: **Asked · Can bid · Won · Delivered · Paid.** (*My reading of his "yes"
to cutting the chain to the seat's own steps — flagged to him.*)

### The four-box band — the numbers
| Box | What it says | Real today? |
|---|---|---|
| **Open to bids** | work you could win right now | **yes — 7** |
| **Bids submitted** | placed, waiting to hear | needs the bids file |
| **Win rate** | bids won ÷ bids made (angle 2) | needs the bids file |
| **Money waiting on you** | owed once evidence is in (angle 1) | needs the bids file |

### Two abreast — where the work is
| Box | What it holds |
|---|---|
| **Map** (2 cols) | your office, the municipalities, projects in the area — **and what else is open to bids near the job you are on** (angle 4). Real today. |
| **Open to bids** (2 cols) | the list itself, each row carrying **the template's own price band** so a bid is never made blind (angle 5). Real today. |

### Two abreast — money and record
| Box | What it holds |
|---|---|
| **To get paid** (2 cols) | milestones not yet evidenced, **ordered by the money each releases** (angle 1). Needs the bids file. |
| **Your record** (2 cols) | completed against stopped, stated plainly — the thing that wins the next job (angle 6). Partly real: 7 paid, no stopped state yet. |

### Carried over from the council, unchanged — his call
**Members · Roles & permissions · Handbook · Templates.**

### Left out on purpose
**Why you lost** (angle 3) belongs on the **Bids lost** page, beside each lost
bid, not as a dashboard box — it is only meaningful against one job at a time.

**Reply speed** (his Option B) also waits for the bids file, and is better on
the Bids submitted page than the dashboard.

### What this looks like before the data import
**Three of the four band numbers read zero, and two of the four boxes are
empty.** That is the agreed outcome: layout and logic first, data later.
