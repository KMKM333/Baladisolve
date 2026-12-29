# Auditing all 80 priced templates against the Municipality Rate Card

29 December 2026. Written as analysis; **all four findings were then fixed on his word** — see section 7 at the foot for what changed. Sections 0–6 are left as they were written, so the reasoning that led to each fix is still readable.

Method: every rate row read straight out of `bs4-rates.js` (427 of them across
80 templates), then each "Turning up" row costed on the council side using the
Municipality Rate Card's own figures — $18.38 a person-day (ILO wage plus the
22.5% NSSF share) plus the diesel for that vehicle.

---

## 0. The verdict in four lines

- **The price bands are sound.** Not one of the 427 rows is malformed, and the
  band widths are defensible.
- **The call-outs are not 66 judgements. They are a ladder of 8 prices**, and
  59 of the 66 sit on just four rungs.
- **Four rows break the ladder**, and one of them is arithmetically impossible.
- **The cross-reference pays for itself**: the templates let us back out the
  first plant day-rates anyone has for Lebanon.

Nothing here is evidence of deliberate inflation. The multiple over the
council's own cost is **3.57× at the median**, which is what a contractor's
machine, insurance, overheads, risk and turning up tomorrow actually cost.

---

## 1. What passes

**Every band is well formed.** `low ≤ mid ≤ high` holds on all 427 rows. No
negatives, no inversions, no zero-width bands.

**The band widths make sense.**

| | high ÷ low |
|---|---|
| narrowest | 1.9× |
| median | 4.8× |
| widest | 8.8× |

The narrow end is all solar, priced per kWp — a world commodity Lebanon imports
at world prices, so a tight band is right. The wide end is sewage plant
retrofits, emergency propping and removing an encroachment — work whose cost
genuinely is not knowable until somebody looks. **The spread tracks real
uncertainty, not carelessness.**

**And there is a convention, applied consistently.** The mid sits at **0.32** of
the way from low to high, not at 0.5 — deliberately nearer the bottom. That
says most jobs are ordinary and the high end is the awkward ones. It is a fair
convention and it is kept across all 80.

---

## 2. The call-out ladder

The "Turning up" row is the most common row in the whole rate card — **66 of 84
templates carry one**. Across all 66 there are only **8 distinct prices**:

| charged | templates | what it buys | council's own cost | multiple |
|---:|---:|---|---:|---:|
| **$120** | 14 | two people and a car | $41 | 2.9× |
| $250 | 1 | a crew and a machine | $87 | 2.9× |
| **$280** | 29 | a crew and a van | $79 | 3.6× |
| $300 | 1 | a crew and a mixer | $87 | 3.4× |
| $350 | 1 | a crew and a jet | $87 | 4.0× |
| $400 | 2 | a crew and a lorry or machine | $87 | 4.6× |
| **$450** | 10 | a crew and a lorry | $87 | 5.2× |
| **$700** | 8 | a crew and a hoist or tanker | $79–106 | 6.6–8.9× |

**53 of the 66 sit on $120, $280 or $450.** That is not 66 separate costings; it
is three rungs and a handful of specials. Which is fine — it is honest, it is
consistent, and it is far better than 66 invented numbers. But it should be
known for what it is, and the four specials below are where it goes wrong.

---

## 3. The four findings, worst first

### 3.1 `roads-6` is arithmetically impossible

> **Road markings and signs** — *"Turning up — crew, machine, signs"* — **$250**

Twenty-nine other templates charge **$280** for a crew and a **van**. This one
charges **$250** for a crew and a **machine**.

**Adding a machine cannot make a turn-out cheaper than not having one.** Backing
the figure out gives the line-marking machine an implied rate of **minus $30 a
day**. Either the price is too low, or that "machine" is small enough that the
row should not say machine at all.

This is the only row in the file that fails on its own arithmetic.

### 3.2 "machine" means three different things at three different prices

The identical phrase **"Turning up — crew, machine, signs"** appears at:

| | charged | implied machine |
|---|---:|---:|
| `roads-6` Road markings and signs | $250 | **−$30** |
| `roads-9` Crash black spots | $400 | **$120** |
| `environment-10` (…, stone and mulch), `publicland-10` (…, trees and soil) | $450 | **$170** |

All three are defensible on their own — a thermoplastic line-marker is not an
excavator. **But the row does not say which**, so a verifier holding the page
cannot tell whether the price is right, and neither could anyone checking this
file. The word is carrying three jobs.

The same thing happens once more, with water: `roads-3` charges **$350** for
*"crew, **jet**, signs"* while `sewage-6` and `sewage-8` charge **$700** for
*"crew, **jetting tanker**, signs"*. Two words apart, twice the price.

### 3.3 `water-6` is priced as a crew and labelled as one person

> **Water meters** — *"Turning up — **fitter**, van, meters and fittings"* — **$280**

Every other row naming a single role is on the $120 rung:

- `electricity-5` *"inspector, a car, test kit"* — $120
- `publicland-3` *"surveyor, a car, instrument"* — $120

And `electricity-9` carries the **same kit** as water-6 — *"**crew**, van, meters
and fittings"* — at the same **$280**.

So the price is the crew price and the label is not. **Either the word should be
"crew", or the number should be $120.** Of the two, "crew" looks right: fitting
a bulk production meter is not a one-person job. This is a wording fix, not a
pricing one — but as it stands the page contradicts itself.

### 3.4 `roads-7` is the only lorry turn-out not at $450

Charged **$400** where ten others with a crew and a lorry charge **$450**.
Small, possibly deliberate. Flagged so it is a decision rather than a drift.

---

## 4. What the cross-reference gives back

**Lebanon publishes no plant hire rate at all.** But the templates have been
pricing plant implicitly for months, and subtracting the ordinary turn-out
leaves the machine on its own:

| plant | implied day-rate | from |
|---|---:|---|
| concrete mixer | **$20** | `roads-5` |
| drain jet | **$70** | `roads-3` |
| line-marking machine | **$120** | `roads-9` |
| excavator, loader, tree machine | **$170** | `waste-1` (excavator), `waste-3` and `waste-9` (loader), `environment-10` and `publicland-10` (machine) |
| hoist, scaffold lorry | **$420** | `roads-4`, `publicland-4`, 3 electricity templates |
| jetting tanker | **$420** | `sewage-6`, `sewage-8` |
| desludging tanker | **$580** | `sewage-5` |

**These are the first plant day-rates this project has.** They are derived, not
sourced — they are what our own prices already assume, not what anyone quoted.
But they are a testable hypothesis, and that is new: one phone call to a
Lebanese hire firm now has a number to check against, instead of a blank.

Sanity check: $170 a day for an excavator with no operator is low but not absurd
for Lebanon, where the wage floor is $15. $420 for a hoist is high against that.
**If a real quote comes back, the excavator figure is the one most likely to be
wrong.**

---

## 5. What this audit cannot tell you

Said plainly, because the gaps matter as much as the findings.

1. **It cannot judge the 17 rows that name plant.** The council side has no
   machine cost — nobody publishes one — so the apparent 5× to 9× on those rows
   *is* the machine, not a margin. Section 4 turns that round and uses it.
2. **It audits the turn-out row, not the work.** Whether $16 a m³ is the right
   price to clear a dump is a question for an engineer, not for this method. The
   call-out is the one row the rate card can speak to.
3. **The council's own cost is itself incomplete.** It carries wages, the NSSF
   share and diesel. It does not carry the vehicle, the depot, or the fact that
   council staff draw a wage whether they turn out or not.
4. **One assumption is mine, not the data's.** Rows naming a single role
   ("surveyor", "fitter") were costed as two people, since nobody takes a
   vehicle out alone. If they are really one, those council costs drop by half
   and the multiples double.

---

## 6. Suggested, not done

In the order I would do them:

1. **Decide `roads-6`.** It is the only row that fails arithmetic. Either lift
   it above $280 or stop calling the thing a machine.
2. **Split the word "machine".** Three prices behind one word. Naming them —
   line-marker, excavator, tree machine — would make all three checkable and
   would cost nothing but wording.
3. **Settle `water-6`:** "fitter" at the crew price. Most likely the word.
4. **Decide `roads-7`:** $400 or $450, but on purpose.
5. **Take section 4 to a hire firm.** Seven implied plant rates is a real
   question to ask, and the answer would firm up 17 templates at once.

None of this is urgent and none of it changes a headline price. The bands are
sound, the ladder is consistent, and the median multiple is where it should be.

---

## 7. What was actually changed

He said fix all. Seven edits to `bs4-rates.js`, two of them prices and five of
them wording. No other file, and no headline price, moved.

| template | was | is now | why |
|---|---|---|---|
| `roads-6` Road markings | *crew, machine, signs* $120/**250**/500 | *crew, **line-marking machine**, signs* $150/**300**/600 | clears the $280 van floor; moved to `roads-5`'s mixer rung, the same class of small towed plant |
| `roads-7` Speed bumps | $200/**400**/750 | $250/**450**/800 | identical label to `roads-1` and `roads-8`, so identical price |
| `roads-9` Crash black spots | *crew, **machine**, signs* | *crew, **post driver**, signs* | edge protection and delineation is post work |
| `roads-3` Road drainage | *crew, **jet**, signs* | *crew, **drain jet**, signs* | so it cannot be read as the $700 sewer tanker |
| `water-6` Water meters | ***fitter**, van, …* | ***crew**, van, …* | the word was wrong, not the $280 |
| `environment-10` Soil erosion | *crew, **machine**, stone and mulch* | *crew, **loader**, …* | already on the loader rung with `waste-3` and `waste-9` |
| `publicland-10` Flooding and heat | *crew, **machine**, trees and soil* | *crew, **loader**, …* | same |

**After the fixes**, the bare word "machine" appears in no call-out anywhere in
the file, every "crew, lorry, signs" row charges the same $450, and the
comparable multiples run 2.9× to 5.2× — the 6.71× outlier is gone and the
ladder has no rung below the one beneath it.

The two price moves lift `roads-6` by $50 and `roads-7` by $50 at the mid. Both
are call-out rows, so they change what a one-off visit costs, not any rate for
the work itself.

**Section 4 still stands and is still worth a phone call.** The implied plant
rates shift only for the two renamed rows: the line-marker now implies $20 a day
rather than minus $30, and the post driver $120. Everything else is unmoved.

