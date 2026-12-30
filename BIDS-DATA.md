# `bs4-bids.js` — what it holds, and how every number in it is made

The fifth sidecar, beside `bs4-tplmeta.js`, `bs4-assign.js`, `bs4-rates.js`
and `bs4-forecast.js`. **Spec only. Nothing built.**

---

## 1. First, the real scale — measured, not assumed

Read off the live app on 29 December 2026:

| | Count |
|---|---|
| Requests in the pool | **127** |
| Still `proposed` (not yet certified or priced) | **108** |
| **Open to bids** (`funding` + route `bids`) | **7** |
| **Won** (`progress`) | **2** |
| **Delivered** (`fixed`) | **2** |
| **Paid** (`complete`) | **7** |
| Requests that already name an expert | **17** |
| Requests with a **real** report date (`tl.start`) | **126 of 127** |

**Routes:** `crew` 5 · `bids` 9 · `named` 6 · **no route yet 107**

**So the contractor's live world is 18 requests, not 127.** Everything in this
file applies to that slice. That is thin, and it is worth knowing before the
seat is designed around it: **most of the register has not reached a contractor
at all.**

---

## 2. What the file holds, per request

Keyed by request id, and only for requests whose route is `bids`.

```js
BIDS['1040'] = {
  opened:  '12 Mar',          // the day the council opened it to bids
  closes:  '26 Mar',          // the day bidding closed
  bids: [
    { org:'Laceco Architects & Engineers',        usd: 8450, when:'15 Mar' },
    { org:'South Litani Hydrology', usd: 9100, when:'19 Mar' },
    { org:'Khatib & Alami',         usd: 7980, when:'24 Mar' }
  ],
  won:     'Khatib & Alami',  // or null while still open
  why:     'lowest',          // 'lowest' | 'experience' | 'only bid'
  ms:      [0, 1],            // which of the template's milestones are evidenced
  msWhen:  ['2 Apr', '19 Apr'],
  stopped: null               // or { when:'3 May', why:'...' }
};
```

---

## 3. How each number is made — and the rules it must not break

### `opened` and `closes`
Anchored to the request's **own real report date** (`tl.start`, which 126 of
127 carry). Opened some weeks after the report; closes a fixed window later.
**Never a hash of the id** — that is exactly what made `waitDays`
indefensible. Generated once, written into the file, stable from then on.

### `bids[].org` — who bid
Drawn from the **140 organisations on the register that actually fix things**
— 186 leads, less the sponsors, embassies and business bodies that only fund
or convene. Filtered three ways:
1. **Trade** — the organisation's own tags must include the request's trade,
   read from the template's group *and* from the request's own type. Reading
   only the template's group is what once offered a clinic generator to ten
   charities.
2. **Place** — an organisation tagged for a governorate bids on work there;
   one with no governorate, or flagged nationwide, bids anywhere, because a
   private firm can take work in any governorate. 126 carry a governorate and
   38 are flagged nationwide.
3. **Not the appointed firm** — a job handed straight to one firm never lists
   that firm bidding against itself.

**This pool is a subset of `firmsFor()`**, the shortlist a council actually
sees on the request, never a different set. `scripts/make-bids.mjs` lifts
`TY_OLD`, `TY_FIX` and `SERVES` straight out of v6.html instead of keeping its
own copies, so the two cannot drift apart.

Count per request: **2 to 5**. A request with one bid is allowed and useful —
it makes `why: 'only bid'` real.

### `bids[].usd` — the amounts
**Must sit inside the template's own price band** (`projPrice`, the Low/Mid/High
the rate card produces). If a bid fell outside it, the bid page and the
template page would contradict each other on the same request. Spread inside
the band, not clustered.

### `won` — THE CONSISTENCY RULE
**17 requests already name an expert.** Where a request names one, **that
organisation is the winner, and it must also appear in the bid list.** The file
never contradicts what the record already says.

Where a request is still `funding`, `won` is `null`.

### `why` — so "why you lost" says something
Mostly `lowest`. A minority won on `experience` while not being cheapest —
otherwise the feature reads as "always bid less" and teaches nothing.

### `ms` — which milestones are evidenced
Taken from that request's **own template milestone list** in `bs4-tplmeta.js`
(548 milestones across 84 templates). How many are ticked follows its status:

| Status | Milestones evidenced |
|---|---|
| `progress` (won, under way) | some, not all |
| `fixed` (delivered) | all |
| `complete` (paid) | all, and the 20% retention released |

This is what makes **"what to photograph this week to get paid"** real: the
unticked milestones, each with the money it releases.

### `stopped`
A **small number** — one or two. Each with a date and a plain reason. Without
at least one, his "Stopped projects" list is an empty page.

---

## 4. The honest labels

Every page that reads this file says, in its own footnote, that **the bidding
is demo data while the reports underneath are real**. The report dates,
locations, photographs and descriptions come from Baladi Map. The bids do not.

---

## 5. What it unlocks

| Angle | Becomes real |
|---|---|
| **2. Win rate** | bids won ÷ bids made |
| **3. Why you lost** | the winning price, next to theirs |
| **1. Get paid this week** | unticked milestones, ordered by money waiting |
| **6. Completed vs stopped** | the stopped state exists |
| **Reply speed** (his Option B) | `opened` → `bids[].when` is the measurement |
| Sidebar: **Bids requested / won / lost** | all three countable |
| Sidebar: **Stopped projects** | has contents |

Two of the six needed nothing: the **map of work open nearby** and the
**template price band beside a bid** are buildable on today's data.

---

## 6. Open question before it is generated

**7 requests open to bids is a thin demo.** Options:
1. Build on the 18 and let the seat look quiet — honest, and it matches the
   council seat, which also shows real sparseness.
2. Open more of the 108 `proposed` requests to bids first, which is a change to
   `bs4-assign.js`, not to this file.

**DECIDED, 29 Dec — option 1, thin and honest.** His words: *"thin and honest
for now, focus is logic and page layouts for now even if empty — we will
populate way later when there are no more logic red flags."* So the seat is
built on the 18 and is allowed to look quiet. Nothing is padded to fill a page.
