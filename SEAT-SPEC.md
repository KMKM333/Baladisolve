# The council account page, measured

Every number below was read with `getComputedStyle` off `#/seat` at 1600×950 on
29 December 2026. Nothing here is estimated. This is the reference for building
the contractor, sponsor and verifier seats.

---

## 1. Tokens — the whole palette

| Token | Value | Used for |
|---|---|---|
| `--paper` | `#f6f7f9` | page background |
| `--card` | `#ffffff` | every box, the rail, the header |
| `--ink` | `#0b0f19` | primary text |
| `--dim` | `#4b5566` | secondary text |
| `--faint` | `#8b95a3` | labels, counts, captions |
| `--line` | `#e2e6ec` | every border |
| `--line2` | `#eef1f5` | lighter internal rule |
| `--accent` / `--navy` | `#0369A1` | the one blue |
| `--accent-soft` | `rgba(3,105,161,.08)` | selected rail row |
| `--navy-hi` | `#075985` | hover |
| `--ok` | `#16A34A` | + `--ok-soft` at 8% |
| `--warn` / `--hold` | `#D97706` | + `--warn-soft` at 8% |
| `--bad` | `#B91C1C` | + `--bad-soft` at 8% |
| `--real` | `#8A6410` | real-data marker; `--real-line` `rgba(186,138,32,.5)`, `--real-soft` `rgba(201,162,39,.13)` |
| `--cat1…6` | `#0369A1` `#0EA5A4` `#D97706` `#7C61D2` `#16A34A` `#9F1239` | chart categories |
| `--mono` | `'IBM Plex Mono', ui-monospace, monospace` | |
| `--wrap` | `1330px` | public page width |
| `--toph` | `74px` | header height |
| `--headh` | `66px` | rail top height |
| `--lift` | `0 10px 24px rgba(15,23,42,.08)` | |

**Body:** `Atkinson Hyperlegible Next`, then `Public Sans`, then system-ui.
**15px / 23.25px line-height**, `--ink` on `--paper`.

---

## 2. The shell

```
header (sticky, 74px, white, full width)
.seat6
  .rail   252px   sticky, white
  .main   1348px  flex column, --paper
    .dtabs  40px tall, padding 0 16px, margin-bottom 13px
    .mbody  padding 0 16px 18px
```

| Part | Measured |
|---|---|
| `header` | 74px tall, white, `position: sticky; top: 0` |
| `.rail` | **252px** wide, white, sticky, padding `0 0 12px`, flex column |
| `.railtop` | 66px tall, padding `13px 13px 11px`, gap **9px**, centred |
| `.railscroll` | padding `12px 10px 16px` |
| `.main` | **1348px** at a 1600px viewport (= viewport − rail) |
| `.mbody` | padding `0 16px 18px` → content width **1316px** |

---

## 3. The rail

| Element | Size / weight | Colour | Box |
|---|---|---|---|
| `.rgrpb` (group heading, clickable) | 14px / **600** / lh 18.2 | `--dim` | 231×32, padding `7px 9px`, gap 8px, radius 8px |
| `.ri` (a row) | 14px / **700** when selected, 600 otherwise | `--accent` when on, `--dim` otherwise | 231×**32**, padding `7px 9px`, gap 8px, radius **8px** |
| `.ri.on` | — | background `--accent-soft`, left border **3px** | |
| `.riname` | 14px / 600 / lh 18.2 | `--dim` | |
| `.rnum` (the count bubble) | **9px** / 700, **mono** | `--ink` | 17×17, `border-radius: 50%` |
| `.l2` (second level) | 14px / 600 | `--dim` | padding `7px 9px 7px **27px**` — the indent |
| `.rgut` (the caret gutter) | 17×17 | `--dim` | `margin-left: -18px` |
| `.rdiv` (divider) | — | 1px `--line` | margin `13px 9px 3px`, width 213 |
| `.rtog` (footer toggle) | **12px** / 700 | `--faint` | 34px tall, padding `7px 13px`, 1px top border |
| `.rscope` (the scope switch) | — | 1px `--line`, radius 8px | 205×30, margin `0 13px 6px` |

---

## 4. The main area

### Tabs
`.dtabs` — flex, padding `0 16px`, 40px tall, margin-bottom 13px.
`.dtab` — **13px / 700**, padding `8px 2px 9px`, **margin-right 22px**, gap 7px.

### The dashboard grid
`.dgrid` — **CSS grid, 4 equal columns**, gap **11px**, margin-bottom 11px.
At 1600px each column is **320.75px**; a two-column box measures 653px.

### A dashboard box
`.dbx` / `.hero` — white, **radius 13px**, 1px `--line`, padding `13px 14px 14px`.

| Part | Measured |
|---|---|
| `.dbxhd` (header row) | flex, gap 12px, margin-bottom 12px, 27px tall |
| `.dbxk` (the kicker) | **10px / 400, mono, uppercase, letter-spacing 0.8px**, `--faint`, padding-top 4px |
| `.dbxw` (the footnote) | **11px / 400**, lh 15.95, `--faint`, margin-top 8px |

### A list row
`.r` / `.nr` — white, padding `7px 9px`, gap 10px, **no radius, no border** (rows sit inside a bordered box and are separated by the box, not by their own rule).

| Part | Measured |
|---|---|
| `.t` (the title) | **13.5px / 600**, lh 16.875 |
| `.sub` (under it) | **12.5px / 400**, lh 19.375, `--faint`, margin-top 4px, flex gap 7px |
| `.go` / `.pri` (the button) | **11px / 700**, white on `--ink`, padding `2px 7px`, **radius 6px** |

### A list box
`.dsb` — white, **radius 11px**, 1px `--line`, no padding (its header and rows pad themselves).
`.dsbh` (header) — padding `10px 11px 8px`.
`.dsbk` (header kicker) — **12px / 400, mono, uppercase, letter-spacing 1.44px**, `--dim`.

### The chain strip
`.chain` / `.cflow` — white, radius 13px, 1px `--line`, padding `14px 15px 12px`, margin-top 18px.
`.cseg` (a segment) — white, radius 8px, 1px `--line`, padding 2px, 165×34.
`.seatkey` (the legend) — **10.5px mono, uppercase, letter-spacing 0.84px**, `--dim`, 1px `--line2` top border, padding-top 16px, gap `9px 20px`.

---

## 5. The type scale actually in use

| Size | Weight | Where |
|---|---|---|
| 9px mono | 700 | rail count bubble |
| 10px mono | 400 | dashboard box kicker (uppercase, ls 0.8) |
| 10.5px mono | 400 | chain legend (uppercase, ls 0.84) |
| 11px | 700 | row button |
| 11px | 400 | box footnote |
| 11.5px | 600 | small counts |
| 12px mono | 400 | list-box kicker (uppercase, ls 1.44) |
| 12px | 700 | rail footer toggle |
| 12.5px | 400 | row sub-line |
| 13px | 700 | tab |
| 13.5px | 600 | row title |
| 14px | 600 / 700 | rail row |
| 15px | 400 | body default |

**There is no heading larger than 15px inside the seat.** The big type
(17px `.h3`, 27px `.h2`) belongs to the public components, and arrives only on
pages that borrow them — like the Templates page.

### Radii in use
`50%` (count bubble) · `6px` (row button) · `8px` (rail row, scope switch, chain segment) · `11px` (list box) · `13px` (dashboard box, chain strip)

### Spacing in use
`2px 4px 6px 7px 8px 9px 10px 11px 12px 13px 14px 16px 18px 22px`

---

## 6. How the code is built

The whole seat is **one IIFE, lines 19981–21478 of `v6.html` — about 1,500
lines** — exposing only:

```js
window.SEAT6 = { render: go, rows: function(){ return rows(); } };
```

`route()` calls `window.SEAT6.render()` for `#/seat` and `#/role/municipality`.

**Everything inside is hard-wired to the council:**

| Thing | What it is | Council-specific? |
|---|---|---|
| `rows()` / `allRows()` / `SCOPE` | the data the seat reads | **yes** — scoped to one council |
| `GOF`, `SNAME`, `gOf()` | which step a request is at, and its name | **yes** |
| `TREE`, `NODES`, `railLine()`, `railHTML()` | the rail's whole structure | **yes** |
| `FEATS`, `featRows()`, `SHAPE` | the feature groups | **yes** |
| 13 `dash*HTML()` functions | each dashboard box | **yes** |
| `SEATPAGE`, `pageHTML()`, `PICK`, `go()` | the page router inside the seat | reusable shape |
| `rowHTML()`, `narRowHTML()`, `listHTML()` | the row components | **reusable** |
| `money()`, `esc()`, `caret()`, `cell()` | helpers | **reusable** |
| the CSS at lines ~5240–5360 | every class in §2–4 above | **reusable as-is** |

**So the CSS and the small components port directly. The 1,500 lines of
council logic do not.**
