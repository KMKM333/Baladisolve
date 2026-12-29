# The municipality's own rate card

What it costs a council to do a job **itself**, as against buying it in.
Research 29 Dec 2026. Every figure here is Lebanese and sourced; where
Lebanon publishes nothing, this file says so rather than inventing one.

---

## 0. The finding, before the tables

**The 80 rate cards price what a contractor CHARGES. They do not price
what the council's own crew COSTS.** Those are different questions, and
the gap between them is the only number a council actually needs when it
decides whether to send its own people or let the work.

Measured from the cards themselves:

| Turning up with…        | what the card charges | what the council's own costs |
|-------------------------|----------------------:|-----------------------------:|
| two people and a car    |                 $120  |                        ~$42  |
| a crew and a van        |                 $280  |                        ~$79  |
| a crew and a lorry      |                 $450  |                        ~$87  |

**Roughly three and a half times.** That multiple is not waste: it is the
contractor's plant, overheads, insurance, risk and profit, and the fact
that they turn out tomorrow rather than next month. But it is the real
decision, and no page in the platform showed it until now.

---

## 1. What a person costs, per day

| | figure | source |
|---|---|---|
| Legal minimum wage | **L.L. 28,000,000/month, L.L. 1,300,000/day** | Decree 699/2025, confirmed through askLex against the decree |
| …converted at the official rate | **$313/month, $14.53/day** | 89,500 L.L./USD — the rate already in the code as `PP_RATE` |
| Prevailing construction wage | **$15/day** (range $13–17) | ILO, February 2025 — already the anchor in `bs4-rates.js` |
| NSSF, employer's share | **about 22.5%** — sickness 8%, family 6%, end-of-service 8.5% | several payroll sources; see the caution below |

**So a person-day costs a council about $18**, not $15. The wage is what
the worker receives; the employer's NSSF share is on top, and the
Social Security Law makes it unavoidable for municipal staff: contributions
are never calculated on less than the minimum wage, and where a council
fails to pay, they are **deducted from its Independent Municipal Fund
revenues** and paid to the NSSF directly by the Interior Ministry
(Social Security Law 1963, Art. 68, via askLex).

**Caution on the 22.5%.** Sources put the sickness branch anywhere from
7% to 11%, and the end-of-service branch is being replaced by a pension
system under Law 319. One guide totals 25.5%. The figure used here is
the most widely cited, and it is a **band, not a settled number**.

**What is NOT known.** There is no municipal staff pay scale in anything
researched. askLex does not hold the municipal staff regulation, and the
Social Security Law's reference to "the minimum wage applied in public
administrations" points at a public-sector scale that could not be found.
**So no grades are offered here.** A labourer's day is priced; a
surveyor's, an engineer's and a clerk's are not.

---

## 2. What a vehicle costs, per day

Only one part of this is known.

| | figure | source |
|---|---|---|
| Diesel | **about $1.26 a litre** (L.L. 112,770) | pump surveys, September 2026 |
| Petrol | **about $1.34 a litre** (L.L. 119,930) | same |

A working day of about 40 km:

| | litres | fuel |
|---|---:|---:|
| Car | ~3 | **$4** |
| Van | ~4 | **$5** |
| Lorry | ~10 | **$13** |
| Jetting tanker, working not just driving | ~25 | **$32** |

**And that is where Lebanon stops.** There is **no published day rate for
a van, a lorry, an excavator, a loader or a hoist anywhere in Lebanon** —
no hire tariff, no council tender online, no trade schedule. Searching
returned only American towns called Lebanon. This is the same wall the
pest control rate card hit, and it is not closed by more searching.

So this file prices **fuel and crew**, which are known, and is honest that
**the machine itself is not priced**. A council that owns its lorry is
mostly paying the crew and the diesel; a council that must hire one is
paying a number nobody publishes.

---

## 3. What the council's own turn-out costs

Crew + NSSF + fuel. Nothing else, because nothing else is known.

| Turning up with… | people | wages+NSSF | fuel | **council cost** | card charges |
|---|---:|---:|---:|---:|---:|
| Two people and a car | 2 | $37 | $4 | **$42** | $120 |
| A crew and a van | 4 | $74 | $5 | **$79** | $280 |
| A crew and a lorry | 4 | $74 | $13 | **$87** | $450 |
| A crew and a machine | 4 | $74 | $13 | **$87** + plant | $450 |
| A crew and a hoist | 4 | $74 | $5 | **$79** + plant | $700 |
| A crew and a jetting tanker | 4 | $74 | $32 | **$106** + plant | $700 |

**Three things this table does not include, and a council must add:**

1. **The machine.** Where a row says "+ plant", the excavator, hoist or
   tanker is not priced, because Lebanon publishes no rate for it.
2. **The vehicle itself** — its purchase, insurance, tyres and repair.
   Only its diesel is here.
3. **Staff it pays anyway.** A council's crew draws a wage whether or not
   it turns out. The table prices the day as if labour were bought by the
   day, which is how a contractor sees it, not how a payroll works.

**So the honest reading is: a turn-out the council already has the people
and the vehicle for costs it the diesel and the day. Everything else on
this page is why letting the work is often still the right answer.**

---

## 4. Where the comparison figures came from

Not invented. Measured out of `bs4-rates.js`:

- **427 rate rows** across the 80 priced templates.
- **66 of them are a "Turning up" row** — the most common row in the whole
  rate card, appearing in 66 of 84 templates.
- Every one spells out its make-up: `crew` ×50, `van` ×29, `signs` ×14,
  `a car` ×14, `two people` ×12, `lorry` ×8, `hoist` ×4, `machine` ×4,
  `loader` ×2, `jetting tanker` ×2.

That list **is** the council's rate card. It was already there, written
across 66 templates, and nobody had added it up.

---

## 5. What else Lebanon publishes, for the record

Service-level costs exist for waste, and only for waste:

| | figure | source |
|---|---|---|
| Collection, Beirut | $26.60/tonne | MoE / UNDP / ECODIT, 2010 |
| Collection, Mount Lebanon | $34.60/tonne | same |
| Collection and transport, adopted average | ~$33/tonne | life-cycle study, 2019 |
| Municipalities' own reported range | $35/tonne average, some far higher | ACTED, 2020 |
| El Koura cluster, all-in | ~$73.5/tonne | World Bank |

These price a **service**, not a resource, so they do not feed the table
above. They are kept here because they are the only Lebanese municipal
cost figures that are published at all, and because Waste 3 and Waste 9
already use them.

---

## 6. What would close the gaps

In the order that would help most:

1. **A council's own payroll line** — one real municipal pay slip, or the
   staff regulation, would replace the minimum wage with a true grade.
2. **One plant hire quote** — a single excavator day rate from any
   Lebanese hire firm would unlock six rows above.
3. **One past tender** — a council procurement office holding an awarded
   schedule of rates would settle both at once.

All three are phone calls, not searches. The searching is finished.
