# To do — from his list, 27 December 2026

Every bullet he gave, numbered so one can be named on its own. Nothing here is
started. Logo work is **parked** by his instruction (see §7).

Vocabulary note: he wrote "16k rule" from habit. Earlier today he named it
himself — **"major works"** in public, **"over the invoice limit"** in the app.
Items below use his name, not the figure.

---

## 1. Templates

| # | Item | What it means |
|---|---|---|
| ~~1.1~~ | ~~**Simplify template names**~~ ✅ | **Done 27 Dec.** All 80 renamed, 35% fewer words. 67 changed, 11 were already fine, 2 kept the names they got in 1.3. `TEMPLATE-NAMES.md` is the record. |
| ~~1.2~~ | ~~**Shape tag on the templates page**~~ ✅ | **Done 27 Dec.** One pass / Staged / Study on every row, fixed column. 33 / 27 / 20. |
| ~~1.3~~ | ~~**The duplicate templates**~~ ✅ | **Done 27 Dec.** Only one of the three pairs was real. Sewage 3 absorbed the river template and became *Outfalls into the sea and rivers*; Environment 2 is now *Rubble dumped in valleys*. Still 80, ten per group. |
| 1.4 | **Rate cards for the two new build templates** | **Researched 29 Dec — see `RATES-PEST-STRAYS.md`.** Waste 11 *Rats and pest control* and Environment 11 *Stray animals* carry classes, units and milestones but **no rate card**; the other 80 were each costed against published figures and these two have not been, so both template pages say so rather than show an invented number. **Stray animals can be costed now:** BETA publish ~$130 a female and ~$100 a male, all-in with microchip and rabies, and they already run TNR with Lebanese municipalities. Their two other units — a dangerous animal, and holding and rehoming — have no source. **Rats has nothing Lebanese at all:** no municipal tender, budget line or published rate exists publicly; only retail firms (Schtager, Rentokil Boecker, PestOFF). Next step is three phone calls, not more searching: BETA, Schtager (WhatsApp +961 81 370 374), and a council's procurement office for a past pest tender. Separate from **4.0c**, the council's own staff and plant rates.

## 2. Home page

| # | Item | What it means |
|---|---|---|
| ~~2.1~~ | ~~**Reorder the sections**~~ ✅ | **Done 28 Dec.** His order: hero, What problems we solve, the map, Projects, Who's who. Who's who moved from second to last; the map came up from last to third. |

| ~~2.2~~ | ~~**Rewrite the section copy**~~ ✅ | **Done 28 Dec.** The page sold the promise and hid the machine. Hero: gate line dropped, body became three labelled blocks (Overview / Inside the council / Outside the council), the last one one sentence per external role, opening on “Rebuilding Lebanon takes more than its councils”. What we solve: the process, not the arithmetic; button “Browse all”. Map: lead cut to “Every request is pinned. Click one to open it”, pin row became a real colour key drawn from `MSTAT`, new “From abroad” line on the Diaspora side. Projects: “Open all projects” centred above the carousel. Who's who: toggle note removed. |

## 3. Page UI

| # | Item | What it means |
|---|---|---|
| ~~3.1~~ | ~~**Projects menu page — fix it**~~ ✅ | **Done 28 Dec.** Switcher moved to the top as List · Board · Map; the type filter became one row of nine boxes, multi-select, counts in a fixed column; Sort moved up beside More filters; "N matching" and the type banner dropped; the card's chip and icons moved onto the place line with hover bubbles; Board gained an All / Internal / External toggle. |
| 3.1a | ~~Top filter~~ ✅ | **Done 27 Dec**, the first piece of 3.1. One List·Board·Map switcher instead of two overlapping ones; dropped the type dropdown that duplicated the chips; moved Sort beside the count; Size/Severity/Season behind "More filters", which opens itself when one is set. |
| ~~3.2~~ | ~~**Map — add the page**~~ ✅ | **Done 28 Dec.** Its own top-nav entry between Projects and Network. Controls cut from 546px to 159px: governorate and step as dropdowns, severity/size/season behind More filters, layers moved onto the map, and the same nine type boxes as Projects. The step filter reads the chain, not the old status words. |
| ~~3.3~~ | ~~**Network page**~~ ✅ | **Done 28 Dec.** Foot of the page cleared: the verifier card and partnership card moved to How it works, which already carried both in full. Four of the five role descriptions were factually stale against the current logic — the verifier one claimed verifiers price the work, which the council does — all rewritten, then cut to one verb-led line each. Lede halved and made conceptual. “Only when the council cannot do it alone” replaced in all three places it appeared. Verifier row given its missing second figure (needed on 6 of 127). Join box returned, neutral, opening the new **#/join** page: five account-type cards, a form whose fields change per type, and a board of what that account may and may not do, read from the role's own `attrs`. |
| ~~3.3a~~ | ~~**Network page — show it as a graph**~~ ✅ | **Done 28 Dec.** Five nodes, four edges, his shape exactly: Resident → Municipality, then Municipality out to Expert, Sponsor and Verifier. Plain SVG, every node a link with its live count, and a line under it saying what the missing edges mean. |
| ~~3.4~~ | ~~**Project page — redo the layout, every project**~~ ✅ | **Done 28 Dec.** The public page for one request, `#/project/<id>`; one change applies to all 127. Share row moved up beside the title. Severity and certification became coloured chips on the photograph. Four tabs, each a quarter of the row. Who's involved became its own tab: five rows, a miniature of the network list, internal and external, verifier's two lines side by side. Delivered in phases moved inside the Description box under a rule, no box of its own. Follow the money rebuilt to three bands — How much with the pricing folded under it, Who gave it as a donut where the whole circle is the published price, When it moves. Discussion became a chat. The staff version of the page is **4.5**. |
| ~~3.5~~ | ~~**A public summary page for each of the five network roles**~~ ✅ | **Done 28 Dec.** Five pages at **#/who/<role>**, one layout, five sets of content: a paragraph and bullets side by side at the top, the chain with that role's own steps lit and the rest dimmed, three live figures, their five rules, then Join and See-who-is-listed. Everything reads off the role's own record, so the pages cannot drift from the join form or the handbooks. `role.hand` — five written rules per role — had existed in the data since the start and had never been rendered anywhere; it is band 4. Every row about a role across the site now opens its page: before, four opened a directory of organisations and the fifth silently signed you into a seat. The verifier page shows all six steps undimmed, with a note, because it is on none of them. Not to be confused with `#/role/<k>`, still the account seat. |

## 4. Account pages

| # | Item | What it means |
|---|---|---|
| ~~4.0~~ | ~~**Municipality dashboard — fix it**~~ ✅ | **Built 29 Dec.** The seat at `#/role/municipality`. Rail to his spec: Certify holding Approve (One press / Built in phases), Scope and Price; Fix — Internal Team; Bid, Fund and Fix — Experts; Verify as its own group; Completed; the five steps numbered 1–5 in the chain's own circles; two rules breaking it into where-you-are, the chain, and what cuts across it. Dashboard cut to one four-box band and two lists abreast. Map / Board / List on every queue page, the list in the public Projects page's own cards. The chain strip opens and folds. The board's Internal/External toggle on its own row in the chain colours. **Still open under it: 4.0a and 4.0c.** Fine-tuning and the visual pass are **4.6**. |
| 4.0a | **Internal vs external, as a figure on the dashboard** | Show the split: how many requests the council does itself with its own money, how many a sponsor pays for, how many an outside contractor does, how many are both. ⚠️ **The data for this does not exist yet.** Measured 29 Dec: not one of the 29 requests carries a route at all, and none sits at Fix, so all four numbers would read 0. Import or set routes first — see 6.0. |
| ~~4.0b~~ | ~~**Total requests in the council's area, broken down by type**~~ ✅ | **Done.** The dashboard's register donut: one headline count (29 on Beirut) with all eight types beside it, each with its own number — Roads & Traffic 17, Public Land & Pavements 10, Electricity 1, Waste Collection 1, and four reading 0. |
| 4.0c | **The municipality's own rate card** | **His, 29 Dec — this is the item he asked for; it already existed as the price/cost page, now written out in full.** A catalogue of what a council's own resources cost: a staff member per hour by grade, a truck per kilometre or per day, plant hire, fuel, anything that can be part of fixing a project. Keep it as short as it can be — one rate per thing, not a procurement schedule. **Research first, before any page is drawn:** UN agency rates (UNDP and UN-Habitat both publish municipal cost norms for Lebanon), what Lebanese municipalities themselves pay, and NGO cost studies. The research question is not only the numbers but *what is being priced* — whether a council thinks in day-rates, trip-rates or job-rates, because that decides the shape of the table. It sits below the template's assumptions, not beside them. Later it is cross-referenced against each template's rate card to test whether the template's figure is actually right. Analysis only until he says otherwise. |
| ~~4.0d~~ | ~~**Make Certify readable inside the account seats**~~ ✅ | **Done 29 Dec.** Certify is a node in the rail holding its three parts — Approve (itself holding One press and Built in phases), Scope, Price — shut by default and opened either by its caret or by pressing the bar beside the word. Certified stopped being a line of its own and merged into Fix, which now holds both tests. Public pages still show Certify as one step, unchanged. |
| 4.1 | **Expert seat** | Build it, as the council seat was built. |
| 4.2 | **Sponsor seat** | Same. |
| 4.3 | **Verifier seat** | Same. |
| 4.4 | **Cut each seat's chain to its own steps** | The chain across the top currently shows the whole process in every seat. A sponsor does not do Certify. Show each seat only the steps it acts on — *potentially*, his word; decide per seat. |
| 4.5 | **The staff version of the request page** | Every request has two pages: the public one, and the one a logged-in officer or expert opens from their own to-do list. The public one was rebuilt on 28 Dec; the staff one shares the new chat and the new Who's involved rows but not the money work, and it still shows the "Open to bids" card and the provenance drawer that were deleted from the public page. **Do it inside each seat's own item above, not as a job of its own.** |
| 4.6 | **Fine-tune the dashboard, and design the municipality account page** | **His, 29 Dec. After the other changes, not before.** Two halves: the dashboard's own tuning now that it is built, and a proper visual pass over the whole council seat — which has been made to work, never designed. Do it with **6.3** (one design format) so the seat is styled with everything else rather than on its own, and after **6.2** so it is not restyled around wording that is about to change. |

## 5. How it works

### 5a. Things to add or correct

| # | Item | What it means |
|---|---|---|
| 5.1 | **Project 1062 + the Baladi Map partnership** | Use the real report as the worked example, and say where the reports come from. ⚠️ **1062 is not in v6's data** — either name the right id or import that report first. |
| ~~5.2~~ | ~~**Refine the internal / external logic**~~ ✅ | **Done 28 Dec.** One `chainFor` drives every surface; Internal / External toggles on How it works, the boards and the seats; 87 internal, 22 external, 18 off the chain. |
| 5.3 | **Templates — the price range** | Explain that a template carries a rate card and a bracket, and that the council prices inside it. |
| 5.4a | **Update every account handbook** | Four handbooks, 37 sections in all: Government (10), Expert organisation (9), Sponsor (9), Verifier (9). They were written before the chain became Report · Certify · Fix · Completed, before the verifier moved onto the money rather than the phases, and before Off the chain, bundles, seasons and staged work existed. Read each one against what the platform now does, fix the vocabulary, and fill the gaps. |
| 5.4 | **Accounts overview** | A section showing the five seats and what each one does. |

### 5b. The projects explainer — his seven cases, in his three groups

| # | Group | Case | What it means |
|---|---|---|---|
| 5.5 | Money | **Major works** (over the invoice limit) | A verifier signs. |
| 5.6 | Money | **Under the invoice limit** | The council buys it on an invoice and closes it itself. |
| 5.7 | Shape | **Basic** | One pass, one payment. |
| 5.8 | Shape | **Staged** | Phases, money released per phase. |
| 5.9 | Grouping | **Bundled** | Neighbouring jobs done as one trip. |
| 5.10 | Grouping | **Seasonal** | Jobs with a calendar window. |
| 5.11 | On its own | **No project needed** | Renamed 29 Dec: it is a group of two templates now — *Notices* and *Not the council's to fix* — not a siding off the chain. Explain both, and that the directory holds the numbers for the second.

### 5c. The rest

| # | Item | What it means |
|---|---|---|
| 5.4b | **Extended network graph on How it works** | The graph there stops at the five roles. Grow it into a tree: out of each role, a line to each of its sub-types — Municipality to the council registers, Expert to the 8 fields of work, Sponsor to Organisations & Businesses / NGOs / Embassies / Diaspora / Locals, Verifier to its tiers. Same look as the five-node graph, one level deeper. |
| 5.12 | **One press away** | The streamlined route — explain it, and say plainly that it **only applies to basic projects**. |
| 5.13 | **What else belongs on this page** | Open: think of further things worth explaining here. |
| 5.14 | **The long-term vision: push and pull** | **His, 29 Dec, answered 29 Dec.** Two kinds of project, not one. **Push** is what exists today: somebody reports a problem, it gets fixed — a negative. **Pull** is new: somebody spots an opportunity, proposes it, and sees whether people will support or help build it — a positive. A park, a food kitchen, a clean-up nobody reported. The external side becomes a community-driven way to build Lebanon in partnership with government, not only to repair it. See **5.14a–e**.
| 5.14a | Push and pull · **The two project types** | **Decided, 29 Dec: same logic as Nahnoo.** Push: report → project, already built. Pull: an opportunity is named, researched, taken public for backing, and arrives at the council with weight behind it. **Who starts one:** anyone can raise it, but it does not move until an organisation takes it on and does the research — Horsh Beirut was Nahnoo's, the Red House was the community's with Nahnoo behind it. **Backing or approval first:** backing first. Approval is the OUTCOME of the campaign, not a gate before it; Horsh Beirut took five years of it. See `NAHNOO.md`.
| 5.14b | Push and pull · **A second catalogue: building templates** | **His, decided.** A separate catalogue from the 84 repair templates: things a community can set up with government partnership. Food kitchen, park, clean-up initiative, and others. Each needs the same treatment the 84 got — research, milestones, what has to be shown — plus two things the repair templates never needed: **what government approval it requires**, and **a local expert partner who can actually apply for it**. The ten NGO initiatives templates are the nearest thing built; read them first.
| 5.14c | Push and pull · **Different money** | **Parked by him — cross that bridge later.** A repair is funded because the council owes it. A pull project is funded because people want it. The 20% retention and the verifier-over-the-invoice-limit rule were both written around a council’s procurement duty, so neither obviously carries over. Do not design this until the approval path in 5.14a is settled.
| 5.14d | Push and pull · **His list extends the 84 experts** | **Answered.** They are different kinds of list and should not be merged. The **84 experts** are organisations that can be matched to work and paid for it. The **referral directory** is Ogero, Électricité du Liban, the water establishments, the ISF, KAFA, ABAAD, Himaya — who OWNS a problem when it is not the council’s; nobody there is hired. So his list of NGOs and initiatives extends the 84, and the directory stays as it is.
| 5.14e | Push and pull · **Not oversight — faster approvals** | **His correction, and it is the stronger pitch.** A park on public land or a food kitchen in a town square needs government approval either way. The platform’s offer to an initiative is not that government watches them; it is that the approval they already need comes faster and in one place. Same logic as the problem side: a certified request is one the council has already said yes to. **This is the sentence the whole external side should be built around.**
| 5.14f | Push and pull · **The pull chain** | **Drafted from Nahnoo's own method, in the platform's words.** Propose → Research → Back → Approve → Fix → Completed. Fix and Completed need nothing. Research is a template, which is what the 84 already are. **Only Propose and Back are genuinely new.** Full table in `NAHNOO.md` §5.
| 5.14g | Push and pull · **Nahnoo as the partner** | **Analysed off their public site, 29 Dec; nobody contacted.** They hold what we lack: 385 municipalities reached, 8,258 citizens trained, volunteer research committees in urbanism, law and environment, deep Municipal Act knowledge, and an atlas of municipalities and unions. We hold what they lack: their Take Action page is a volunteer form and a donate button — there is no way to propose, cost, fund or track anything. **Four shapes, cheapest first:** first pull project on the platform; they write the building-template catalogue (5.14b); they become the approvals layer; their 8,258 are the audience. `NAHNOO.md` §4.
| 5.14h | Push and pull · **The risk to face first** | **Nahnoo campaigns against councils when it has to.** They stopped a municipality's stadium decision and published evidence of corruption in a Governor's office. We sell to councils. A partner who campaigns against one could cost us that council. Decide the public shape of any partnership before announcing it. They are also volunteer-funded (no budget, only time) and slow by design (Horsh Beirut: five years). `NAHNOO.md` §7.
| 5.14i | Push and pull · **Two market openings we have never looked at** | **Unions of Municipalities.** Nahnoo's atlas maps them because they matter — one union holds many member councils, so selling to a union sells to a dozen at once. We have never modelled UoMs. **Diaspora fits pull far better than push.** A pothole in a town you left is a poor ask; a park, a food kitchen or a restored building in your home village is what diaspora money already goes to. Sponsor already carries Diaspora. No figures yet on Lebanese diaspora giving — find them before leaning on this.

## 6. Across the platform

| # | Item | What it means |
|---|---|---|
| 6.0 | **Import every Baladi Map report** | Today only part of their register is in: 104 of the 127 requests came from Baladi Map, and Beirut's newest report is dated 30 August 2026. That thin, stale slice is what makes several dashboard boxes read badly — "reported this week" and "this month" are 0 on every council, the type donut has two real slices on Beirut, and the 30-day window has to be measured against the record rather than the calendar. Pull the full set from their site, with real dates, and every figure that depends on recency or spread improves on its own, with no further UI work. Photos already import locally via `scripts/import-baladi-photos.mjs`; this is the reports themselves. Check what their site allows before scraping. |
| 6.1 | **What else needs tweaking or explaining** | Open: a sweep of the whole site for things that are built but not explained, or explained but not built. |
| 6.5 | **One back button, every page** | **Do before 6.2–6.4 — this is structure, not polish.** Today the back link is a breadcrumb pointing at a page's *canonical* parent, not at where you came from: reach a request from the map and the crumb still says Projects and drops you there, so three pages in you cannot retrace. Wanted: one back control, same look and same position on every page, returning you to the page you were actually on. The pattern already exists — `.../from/<kind>/<id>` in the route, read today only by the templates page. Decide whether to extend that or keep a short history stack, then apply it everywhere. |
| 6.6 | **The five role pages, visual pass** | **Do last, with 6.3.** `#/who/<role>` works and the layout is consistent across all five, but it has only been made to stop being wrong, never designed. The three figure cards are wide and sparse; the rules list is a long run of hairline rules; the top band's two halves do not quite balance on the shorter roles; nothing on the page carries an image or a logo although both exist for councils and experts. Revisit it when the one design format is settled, so it is styled with everything else rather than on its own. |
| 6.2 | **Fix the wording, everywhere** | **Do last.** One pass over every page to settle the words: Expert becomes Contractor, Fund becomes Support, and the rest. One word per thing, on every page, in the nav, the chain, the seats, the handbooks and the data. |
| 6.3 | **One design format, whole platform** | **Do last, after every structural change.** Each page currently has its own title size, its own subheading, its own body text, its own side notes and its own box style. Settle one scale and one set of components, then apply it everywhere: titles, subheadings, body, side notes, boxes. |
| 6.4 | **Colour coding, whole platform** | **Do last, with 6.3.** Every section invents its own colour meaning and several of them collide. Known clashes today: `#7c3aed` is both **Bid** and **Council action** in `CHAIN_LEG`; `#16A34A` is **Completed** on the chain but **Municipality** in the pledge colours (`DCOL`); `#D97706` is **Certify** on the chain but **Individual** in pledges and **external support** in the network. Separately, severity has its own four colours and the chat has a fifth set. Settle one palette with one meaning per colour, then apply it to the chain, the map pins, the pledges, severity, internal/external and the chat. |

## 7. Parked

| # | Item | Where it stands |
|---|---|---|
| 7.1 | **Council logos** | 31 candidates from Facebook and 32 from Google are waiting on his eye. Google blocks after ~70 searches, so ~300 councils are unsearched. Experts are done: 44 of 84. |
| 7.2 | **The 53 spelling differences** | `COUNCIL-SPELLINGS.md`. Three are false matches and are flagged there — one of them means we carry a duplicate council. |
| 7.3 | **Tabarja's data** | Phone, address, P-code and coordinates for every Lebanese municipality, not yet harvested. |
