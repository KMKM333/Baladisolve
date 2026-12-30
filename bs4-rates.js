/* Derived Lebanese unit rates, USD, November 2026.
   No public Lebanese rate exists: CDR's bills of quantities leave every rate
   field for bidders to fill in, and the ILO's EIIP bid documents do the same.
   Each row is built from a Lebanese anchor, a Lebanese wage and world material
   prices, then cross-checked abroad (FDOT 2025 statewide averages, Turkey KGM,
   UK ALARM, US city traffic-calming programmes).

   RULE: every row here matches a class in that template's own Step 1 table,
   in the template's own order and the template's own unit, so the price sits
   beside the class a verifier actually picks. The one row that is not a class
   is the call-out, which is marked as such.
   Extend one template at a time; the page renders whatever is here. */
window.__BS_RATES__ = {

  'tpl-roads-1': {
    asof: 'November 2026',
    rows: [
      ['Crack seal',       'per metre',   1.10,  2.20,  4.20],
      ['Surface dressing', 'per m²',  4,     7,    12],
      ['Shallow patch',    'per m²',  9,    16,    28],
      ['Deep patch',       'per m²', 20,    34,    55],
      ['Turning up — crew, lorry, signs', 'per visit', 250, 450, 800]
    ],
    headline: 'Most of the bill is turning up. One pothole costs nearly what ten '
      + 'on the same street cost.',
    basis: [
      ['Lebanese rebuild', 'World Bank: $150m over 500 km is $300,000 a km, about '
        + '$50 a m² for a full rebuild. A patch is one layer, so it sits under that.'],
      ['Lebanese wage', 'ILO, February 2025: $15 a day. Labour is roughly 45% of sealing, '
        + '35% of patching.'],
      ['Materials', 'Bitumen is imported and priced in dollars, so Lebanon pays world price.'],
      ['Deep patch', 'Twice a shallow patch: 38 cm of build, and a small quantity costs '
        + 'more a m² than a whole road does.'],
      ['Cross-checks', 'Turkey $12–21 a m² hot asphalt. Ireland €4.96 a m² '
        + 'dressing. UK £54–107 a pothole.']
    ]
  },

  'tpl-roads-2': {
    asof: 'November 2026',
    rows: [
      ['Walking survey',          'per km',    20,   32,   70],
      ['Phone camera survey',     'per km',     5,   10,   22],
      ['Survey plus costed plan', 'per km',    45,   80,  170],
      ['Writing the plan — fixed, any length', 'per plan', 600, 1200, 2500]
    ],
    headline: 'Knowing is cheap. Surveying every road in a town costs less than '
      + 'filling ten potholes.',
    basis: [
      ['Walking survey', 'An engineer and an assistant with a vehicle, about $190 a day '
        + 'all in. 3 km a day in a dense town, 10 km on open road.'],
      ['Phone camera', 'A municipal clerk with a geotagged phone. Cheaper, rougher, and '
        + 'good enough to rank roads.'],
      ['Lebanese fees', 'A civil engineer in Lebanon earns $800–$1,500 a month, so a '
        + 'professional day is about $100–$150.'],
      ['Why per km falls', 'The plan costs the same whether the network is 10 km or 40. '
        + 'Survey the whole town at once and the per-km price halves.'],
      ['Not a build', 'Nothing is laid. The output is a list in priority order with a '
        + 'number beside each line.']
    ]
  },

  'tpl-roads-3': {
    asof: 'November 2026',
    rows: [
      ['Ditch and channel desilting',   'per metre',       3,    6,   14],
      ['Gully and catch basin cleaning','per gully',      12,   25,   55],
      ['Cross culvert, new or replaced','per metre',      60,  120,  240],
      ['Removing an encroachment',      'per obstruction',120,  350,  900],
      ['Turning up — crew, drain jet, signs', 'per visit', 180,  350,  650]
    ],
    headline: 'Clearing is cheap, building is not. One metre of new culvert costs '
      + 'what twenty metres of clearing costs.',
    basis: [
      ['Clearing', 'Two workers clear 30–60 m of channel a day at $15 a day each, '
        + 'plus carting the silt away.'],
      ['Culvert', '400–600 mm pipe at $25–$60 a metre, plus about 1.2 m³ '
        + 'of trench a metre, plus headwalls.'],
      ['If a gully is missing', 'A new gully with a cast-iron grating runs $300–$1,200. '
        + 'The grating alone is $120–$250, imported at world price.'],
      ['Cross-check', 'Florida DOT pays $85 a metre to desilt pipe and $720 a metre for a '
        + 'new 450 mm culvert — highway work, machine-led, full traffic control.'],
      ['Order of work', 'Clear first, then measure. Half of what looks like a missing '
        + 'drain is a blocked one.']
    ]
  },

  'tpl-roads-4': {
    asof: 'November 2026',
    rows: [
      ['Battery back-up only',        'per junction',      1200,  2600,  5200],
      ['Solar and battery',           'per junction',      3500,  7500, 15000],
      ['LED conversion plus back-up', 'per junction',      2500,  5000, 10000],
      ['Maintenance contract',        'per junction/year',  350,   700,  1400],
      ['Battery bank replacement, about every 7 years', 'per junction', 600, 1400, 3000],
      ['Turning up — crew, hoist, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'The signal is cheap. Keeping it lit through the cuts is what costs, '
      + 'and the battery is a bill that comes back.',
    basis: [
      ['The real problem', 'Lebanon’s cuts run most of the day, so a junction that '
        + 'depends on the grid is dark when traffic is heaviest. Solar is not an upgrade '
        + 'here, it is the design.'],
      ['Solar sizing', 'Twelve LED heads draw little. A 600–1,000 W panel and a '
        + '2–5 kWh lithium bank carries two to three sunless days.'],
      ['Why LED first', 'Filament heads drain any battery in minutes. Converting to LED is '
        + 'what makes the back-up affordable, not an extra.'],
      ['Imported', 'Heads, controller, panel and battery are dollar-priced. Only poles, '
        + 'foundations and labour are local.'],
      ['The seventh year', 'A lithium bank lasts about seven years. Budget it on day one or '
        + 'the junction goes dark and nobody has the money.']
    ]
  },

  'tpl-roads-5': {
    asof: 'November 2026',
    rows: [
      ['Unblock and repair', 'per metre',    12,   25,   50],
      ['Rebuild to width',   'per metre',    28,   55,  100],
      ['New sidewalk',       'per metre',    40,   75,  140],
      ['Crossing point',     'per crossing',350,  700, 1400],
      ['Turning up — crew, mixer, signs', 'per visit', 150, 300, 600]
    ],
    headline: 'The tile is never the expensive part. The kerb line and getting the '
      + 'level right are.',
    basis: [
      ['Lebanese job', 'An ILO sidewalk contract in Jbeil covers 1.15 km with 3,197 m² '
        + 'of interlock tile and 6,866 m of kerb — about 2.8 m² of tile for every '
        + 'metre of street, both sides.'],
      ['Build-up', 'Tiles and bedding $12–$20 a m², precast kerb $8–$14 a '
        + 'metre laid, 0.3 m³ of digging a metre.'],
      ['Crossing point', 'Two dropped-kerb ramps, tactile paving, markings and signs. '
        + 'Tactile pavers are imported at $40–$90 a m², about 2 m² a ramp.'],
      ['Sense check', 'A 1.5 m sidewalk at $75 a metre is $50 a m² — the same as '
        + 'a full road rebuild. That is the right shape for a hand-laid job.'],
      ['Cross-check', 'Florida DOT: $82 a m² for 100 mm concrete footway, $147 a metre '
        + 'for kerb and gutter, $430 a m² for tactile paving.']
    ]
  },

  'tpl-roads-6': {
    asof: 'November 2026',
    rows: [
      ['Paint remarking',                 'per metre',   0.40,  0.90,  1.80],
      ['Thermoplastic remarking, lines',  'per metre',   2,     4,     7.50],
      ['Thermoplastic, crossings and arrows', 'per m²', 18, 30,   55],
      ['Sign inventory and replacement',  'per sign',   90,   180,   380],
      ['Catseyes and road studs',         'per stud',    3,     7,    15],
      ['Flexible delineator post',        'per post',   25,    55,   110],
      ['Turning up — crew, line-marking machine, signs', 'per visit', 150, 300, 600]
    ],
    headline: 'Paint is the cheapest safety you can buy and the shortest-lived. '
      + 'Thermoplastic costs four times as much and lasts five times as long.',
    basis: [
      ['Paint', 'About $0.20 a metre of material. The rest is the crew and the machine, so '
        + 'short jobs cost far more a metre than long ones.'],
      ['Thermoplastic', 'Imported at world price and laid hot. Worth it on a junction or a '
        + 'crossing, rarely on a quiet lane line.'],
      ['Signs', 'A reflective aluminium blank is $35–$90 imported; the post, concrete '
        + 'and labour are local and roughly the same again.'],
      ['Life', 'Paint on a busy Lebanese road fades in one or two winters. Put the repaint '
        + 'in the budget, not in the surprises.'],
      ['Cross-check', 'Florida DOT: $1.14 a metre painted, $13 a metre for a 300 mm '
        + 'thermoplastic crossing line, $313 a sign panel, $110 a delineator.']
    ]
  },

  'tpl-roads-7': {
    asof: 'November 2026',
    rows: [
      ['Audit only',                       'per bump',   5,   10,   25],
      ['Mark and sign an existing bump',   'per bump', 180,  350,  700],
      ['Rebuild to profile',               'per bump', 550,  950, 1700],
      ['Remove and reinstate',             'per bump', 150,  320,  650],
      ['Turning up — crew, lorry, signs', 'per visit', 250, 450, 800]
    ],
    headline: 'Making an existing bump visible costs a fifth of rebuilding it, and '
      + 'removing one costs less than building one.',
    basis: [
      ['Why it matters', 'Most of these bumps were poured by residents. They are unmarked, '
        + 'too steep and invisible at night — that is the hazard, not the bump.'],
      ['Audit', 'Measure height, length and sight distance, photograph, log. Two people '
        + 'cover 15–30 bumps a day at about $150 a day for the pair.'],
      ['Rebuild', 'A 3.7 m bump across a 6 m road is about 22 m² of shaped hot mix, '
        + 'roughly 2.5 tonnes at $110–$160 a tonne, plus two signs and markings.'],
      ['Remove', 'Break out, cart away, patch 4–6 m² of road. Priced off the same '
        + 'hot-mix visit as potholes.'],
      ['Cross-check', 'US cities pay $3,500 (Phoenix) to $10,000 (Las Vegas) a bump with '
        + 'signs and striping. Same bump, very different labour.']
    ]
  },

  'tpl-roads-8': {
    asof: 'November 2026',
    rows: [
      ['Permit and register only',          'per municipality', 900, 2200, 5000],
      ['Interim reinstatement inspection',  'per cut',            8,   18,   40],
      ['Permanent reinstatement',           'per m²',       25,   45,   80],
      ['Permanent reinstatement, trench under 1 m', 'per metre', 20,   38,   70],
      ['Backlog survey',                    'per cut',            4,    8,   18],
      ['Turning up — crew, lorry, signs', 'per visit',      250,  450,  800]
    ],
    headline: 'The survey costs pennies a cut; the reinstatement costs hundreds. '
      + 'The register is what stops the town paying twice.',
    basis: [
      ['The register', '10 to 25 days of staff and advisory time: a form, a deposit rule, a '
        + 'list anyone can read, and one clerk who keeps it.'],
      ['Why it pays', 'Without a deposit the utility cuts and leaves, and the municipality '
        + 'buys the same square metre twice.'],
      ['Survey', 'Two people locate, measure and photograph 20–40 cuts a day at about '
        + '$150 a day for the pair.'],
      ['Reinstatement', 'Deeper than a pothole patch: full depth, compacted sub-base, binder '
        + 'and wearing course, and both edges sealed.'],
      ['Pool the cuts', 'Same hot-mix call-out as potholes. Ten cuts on one visit cost '
        + 'barely more than one.']
    ]
  },

  'tpl-roads-9': {
    asof: 'November 2026',
    rows: [
      ['Black spot mapping',        'per area',     800, 2000, 4500],
      ['Sight line and delineation','per site',     350,  800, 1800],
      ['Edge protection',           'per metre',     45,   80,  150],
      ['Village speed management',  'per village', 1500, 3500, 8000],
      ['Turning up — crew, post driver, signs', 'per visit', 200, 400, 750]
    ],
    headline: 'Edge protection is the expensive answer. Sight lines, studs and a lower '
      + 'limit cost a fraction and are what a village can do this year.',
    basis: [
      ['Mapping', '8 to 20 professional days: pull police and hospital records, visit the '
        + 'site, measure speeds, mark the spots that actually repeat.'],
      ['Sight line work', 'One bend: cut back the vegetation, chevrons, studs, two warning '
        + 'signs. Cheap, fast, and it survives a winter.'],
      ['Edge protection', 'Imported steel beam and posts at $35–$55 a metre of material, '
        + 'plus $8–$18 a metre to drive and bolt. Concrete is about 25% more placed.'],
      ['Village package', 'Gateway signs, a lower limit, markings and usually one raised '
        + 'crossing on the way in.'],
      ['Map first', 'A barrier in the wrong 50 metres is money spent with nothing bought. '
        + 'That is why this template is staged.']
    ]
  },

  'tpl-roads-10': {
    asof: 'November 2026',
    rows: [
      ['Desk register',               'per municipality', 400, 1000, 2200],
      ['Desk plus field register',    'per km',             8,   15,   35],
      ['Register plus escalation map','per municipality', 900, 2200, 4500]
    ],
    headline: 'Finding out who owns a road costs about a tenth of one pothole per '
      + 'kilometre. Nobody budgets for it, which is why nothing moves.',
    basis: [
      ['The problem', 'A road can belong to the municipality, to CDR or to the Ministry of '
        + 'Public Works, and the sign at the junction does not say which.'],
      ['Desk work', '10 to 30 days: write to the right office for each road, log the replies, '
        + 'keep the file. The file is the deliverable.'],
      ['Field check', 'Drive it, confirm the boundaries, photograph the markers. '
        + '15–25 km a day — cheaper and faster than a condition survey.'],
      ['Escalation map', 'Adds the named officer, the route and the deadline for each road, '
        + 'so a letter goes to a person rather than a building.'],
      ['Not a build', 'Nothing is laid. What you buy is the right to send the next bill to '
        + 'someone who has to pay it.']
    ]
  }

};
/* ---- WASTE ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-waste-1': {
    asof: 'November 2026',
    rows: [
      ['Class A: clean-up only',            'per m³ removed',  8,  16,  35],
      ['Class B: consolidate and cap in place', 'per m² capped', 9, 18,  38],
      ['Class C: cap with gas and leachate control', 'per m² capped', 30, 60, 120],
      ['Class D: excavate and relocate',     'per tonne removed',  35,  65, 120],
      ['Haulage to a licensed site',         'per tonne-km',     0.12, 0.22, 0.40],
      ['Turning up — crew, excavator, lorries', 'per visit', 250, 450, 800]
    ],
    headline: 'Capping in place costs a fifth of digging it up and moving it. The '
      + 'distance to a licensed site sets the price, not the waste.',
    basis: [
      ['Lebanese chain', 'Collection to disposal runs $120–$175 a tonne in Lebanon '
        + '(Greater Beirut $175, Sukleen $147). Uncontrolled disposal, World Bank: $25.'],
      ['Capping', 'Regrade, 0.5 m of soil, seed. Class C adds a liner, gas vents and a '
        + 'leachate drain — imported, and three times the price.'],
      ['Haulage', 'Shown on its own line because it is the number that moves. 40 km to a '
        + 'licensed site adds about $9 a tonne at the middle rate.'],
      ['Order of work', 'Survey the volume before anyone quotes. A dump measured by eye is '
        + 'out by half in both directions.']
    ]
  },

  'tpl-waste-2': {
    asof: 'November 2026',
    rows: [
      ['Class A: household burning in a neighbourhood', 'per household, first 3 months', 12, 25, 50],
      ['Class B: burning at one dump',        'per site',        2500, 6000, 14000],
      ['— of which, 90 days of watching','per site',         900, 1800,  3600],
      ['Class C: burning of one stream',      'per tonne taken in', 45,  90,   180],
      ['Turning up — crew, van, signs', 'per visit', 150, 280, 500]
    ],
    headline: 'People burn because nothing collects. Three months of real collection '
      + 'costs less per household than one week of a fire crew.',
    basis: [
      ['Class A', 'Bins, a restarted round and doorstep visits. Priced for the first three '
        + 'months only, because after that it is ordinary collection.'],
      ['The watching', 'Ninety days of someone actually going back. Shown as its own line '
        + 'so the council can see what it is dropping when it drops it.'],
      ['Class C', 'Tyres, agricultural plastic and hospital waste are burned because no one '
        + 'takes them. Taking them costs about half what collection costs.'],
      ['Lebanese wage', 'ILO, February 2025: $15 a day. A watch is one person, part-time, '
        + 'not a guard post.']
    ]
  },

  'tpl-waste-3': {
    asof: 'November 2026',
    rows: [
      ['Class A: bring bins',          'per household/month', 1.20, 2.20, 4.00],
      ['Class B: door-to-door',        'per household/month', 2.00, 3.60, 6.50],
      ['Class C: transfer point',      'per tonne through',     10,   18,   35],
      ['Class D: emergency clearance', 'per tonne removed',     30,   55,  100],
      ['Haulage',                      'per tonne-km',        0.12, 0.22, 0.40],
      ['Turning up — crew, lorry, loader', 'per visit', 250, 450, 800]
    ],
    headline: 'Door-to-door costs about 60% more a household than bring bins, and it '
      + 'is the only version that stops the street piles.',
    basis: [
      ['Sense check', '$3.60 a household a month is $43 a year. A four-person household '
        + 'makes about 1.4 tonnes a year, so that is $31 a tonne — almost exactly the '
        + '$30 a tonne Greater Beirut reported for collection and transport.'],
      ['Why bins are cheaper', 'One stop serves forty homes instead of one. The lorry’s '
        + 'time is the cost, not the bin.'],
      ['Emergency clearance', 'Twice the running rate: nothing is routed, nothing is '
        + 'compacted, and the material is already mixed.'],
      ['Haulage', 'On its own line. A town 60 km from a licensed site pays about $13 a '
        + 'tonne before anything is tipped.']
    ]
  },

  'tpl-waste-4': {
    asof: 'November 2026',
    rows: [
      ['Class A: two streams',                  'per household',        9,   18,   35],
      ['Class B: three streams',                'per household',       14,   26,   50],
      ['Class C: sorting point for a neighbourhood', 'per point',    4000, 9000, 20000],
      ['Class D: small sorting centre',         'per tonne through',   25,   45,   90],
      ['Bins, caddies and leaflets',            'per household kit',    6,   12,   25],
      ['Turning up — crew, van, bins and leaflets', 'per visit', 150, 280, 500]
    ],
    headline: 'The kit is a one-off; the sorting is forever. A centre only pays if the '
      + 'streams arrive clean, which is what the kit buys.',
    basis: [
      ['Lebanese scale', 'The 2017 EU assessment puts community sorting and composting '
        + 'plants in Lebanon at 5–10 tonnes a day; the national master plan proposes '
        + 'under 50 tonnes a day for priority municipalities.'],
      ['Kit separately', 'Priced on its own line because it is replaced on a different '
        + 'clock from the service.'],
      ['Three streams', 'About 45% more a household than two, for the caddy, the second '
        + 'round and the extra explaining.'],
      ['Cross-check', 'An ACTED study reports Lebanese sorting at about $179 a tonne for '
        + 'municipalities sending waste out — which is what a centre of your own avoids.']
    ]
  },

  'tpl-waste-5': {
    asof: 'November 2026',
    rows: [
      ['Class A: cost audit only',              'per audit',             1200, 2800, 6000],
      ['Class B: audit plus ring-fenced account','per account',          1800, 4000, 8500],
      ['Class C: fee design and pilot',         'per household in pilot',   3,    7,   15],
      ['Class D: contract review',              'per contract',           800, 1800, 4000]
    ],
    headline: 'Price the audit on months of paperwork, not on the size of the budget, '
      + 'or the expert earns more for finding less.',
    basis: [
      ['What drives it', 'Months of invoices, payroll and fuel dockets to reconcile. '
        + 'Twelve months of a small town is 10–20 professional days.'],
      ['Lebanese fees', 'A civil engineer or accountant in Lebanon is $800–$1,500 a '
        + 'month, so a professional day is $100–$150.'],
      ['Ring-fencing', 'Adds the bank mandate, the chart of accounts and the council '
        + 'decision — about half the audit again.'],
      ['Not a build', 'Nothing is collected or built. What you buy is a number the council '
        + 'can defend.']
    ]
  },

  'tpl-waste-6': {
    asof: 'November 2026',
    rows: [
      ['Class A: capacity survey',                 'per site',             1500,  3500,  7500],
      ['Class B: diversion plan to extend life',   'per tonne/year diverted', 2,     4,     9],
      ['Class C: cell management and daily cover', 'per m³ airspace saved', 3,  7,    15],
      ['Class D: siting study and host package',   'per study',            8000, 20000, 45000]
    ],
    headline: 'A cubic metre of airspace saved costs a fraction of a new cubic metre '
      + '— and nobody has to agree to host it.',
    basis: [
      ['Why airspace', 'Daily cover, compaction and keeping inert rubble out buy years at '
        + 'the existing site. Siting a new one buys a fight.'],
      ['Diversion', 'Priced on the tonnes a year actually taken out, so a plan that moves '
        + 'nothing is paid nothing.'],
      ['Siting study', 'The most expensive line in the catalogue for a study, and the one '
        + 'most likely to be stopped by the host community.'],
      ['Not a build', 'Classes A, B and D produce documents. Only class C is operations.']
    ]
  },

  'tpl-waste-7': {
    asof: 'November 2026',
    rows: [
      ['Class A: clean-up with counting',  'per 100 m transect',  120,  260,   550],
      ['Class B: river trap or boom',      'per trap',           2500, 6000, 14000],
      ['— emptying it',               'per month',           150,  350,   750],
      ['Class C: stop the source on the bank', 'per site',        800, 2000,  5000],
      ['Class D: fisher or boat buy-back', 'per kg landed',      0.30, 0.60,  1.20],
      ['Turning up — crew, van, traps and nets', 'per visit', 150, 280, 500]
    ],
    headline: 'A trap is cheap to build and expensive to empty. The emptying bill is '
      + 'what decides whether it is still there next year.',
    basis: [
      ['Emptying separately', 'Shown on its own line on purpose. Most abandoned traps were '
        + 'built with a grant and emptied with nothing.'],
      ['Counting', 'Class A is a clean-up that produces data: counted, by type, on a fixed '
        + '100 m transect, so next year’s round means something.'],
      ['Buy-back', 'Paid per kilogram landed, which is the only part a fisher controls. '
        + 'The handling cost sits with the municipality.'],
      ['Source first', 'Class C is the cheapest of the four per tonne kept out of the water, '
        + 'and the hardest to get a decision on.']
    ]
  },

  'tpl-waste-8': {
    asof: 'November 2026',
    rows: [
      ['Class A: register and safety kit',    'per picker registered',   60,  130,  280],
      ['— the kit alone',                'per kit',                 35,   70,  140],
      ['Class B: buy-back at a posted price', 'per kg bought, handling', 0.06, 0.14, 0.30],
      ['Class C: contracted collection zone', 'per household/month',     1.80, 3.20, 6.00],
      ['Class D: controlled access at a site','per site',              1500, 3500, 8000],
      ['Turning up — two people, a car, registration kit', 'per visit', 60, 120, 220]
    ],
    headline: 'Registering a picker costs about what one household’s collection '
      + 'costs for a year. They are already doing the work.',
    basis: [
      ['The kit', 'Gloves, boots, high-visibility, a hook, a card. Listed separately '
        + 'because it wears out and the registration does not.'],
      ['Buy-back', 'The per-kilogram rate here is the cost of running the point. The money '
        + 'paid out for material is a separate, visible line.'],
      ['Class C', 'Slightly under a municipal door-to-door round, which is the point — '
        + 'the work is already being done for nothing.'],
      ['Controlled access', 'A gate, a log and set hours. Cheaper than fencing people out '
        + 'and more likely to hold.']
    ]
  },

  'tpl-waste-9': {
    asof: 'November 2026',
    rows: [
      ['Class A: roadside fly-tipping hotspot', 'per m³ cleared',      8,  16,  35],
      ['— the barrier',                    'per hotspot',            300, 800, 2000],
      ['Class B: street litter in a neighbourhood', 'per 100 m/month',     25,  50,  100],
      ['Class C: hauler register and licensing','per hauler registered',   40,  90,  200],
      ['Class D: construction and demolition rubble', 'per tonne received', 5,  11,   24],
      ['Haulage',                               'per tonne-km',          0.12, 0.22, 0.40],
      ['Turning up — crew, lorry, loader', 'per visit', 250, 450, 800]
    ],
    headline: 'Clearing a hotspot without the barrier buys you the same hotspot next '
      + 'month.',
    basis: [
      ['The barrier', 'Its own line so it cannot be quietly dropped from the bid. Boulders, '
        + 'a kerb line or a bollard row — whatever stops a reversing lorry.'],
      ['Rubble', 'Cheap per tonne because it is inert and heavy. The reason it matters is '
        + 'that it eats landfill airspace at $7 a cubic metre to replace.'],
      ['Hauler register', 'A list, a sticker and a route rule. The cheapest enforcement in '
        + 'this group by a wide margin.'],
      ['Cross-check', 'Same clearing and haulage rates as the dump template, because it is '
        + 'the same lorry.']
    ]
  },

  'tpl-waste-10': {
    asof: 'November 2026',
    rows: [
      ['Class A: home composting',           'per household, bin and 2 visits', 30, 60, 120],
      ['Class B: municipal windrow composting','per tonne received',   21,  38,  70],
      ['— browns supply',               'per tonne of compost',    4,   9,  20],
      ['Class C: institution or market organics','per tonne received', 18,  32,  60],
      ['Class D: digestion or feed-in to a plant','per tonne delivered',35, 65, 130],
      ['Turning up — crew, van, bins and browns', 'per visit', 150, 280, 500]
    ],
    headline: 'UNDP priced Lebanese composting at $31 a tonne at 20 tonnes a day and '
      + '$21 at 50. Scale is the whole argument.',
    basis: [
      ['Lebanese source', 'UNDP’s 2023 green waste study: breakeven about $31 a tonne '
        + 'at 20 tonnes a day, about $21 at 50. The World Bank’s El Koura cluster used '
        + '$43.9 a tonne.'],
      ['Browns', 'Straw, cardboard and prunings to balance the wet food waste. Its own line '
        + 'because it is the cost everyone forgets and the reason windrows go anaerobic.'],
      ['Markets are easiest', 'One market or one barracks gives a clean, single-source '
        + 'stream. That is why class C is cheaper than class B.'],
      ['Home composting', 'A one-off. Two follow-up visits are what separates a compost bin '
        + 'from a bin of flies.']
    ]
  }

});
/* ---- WATER ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-water-1': {
    asof: 'November 2026',
    rows: [
      ['DMA survey',            'per zone',               1500, 3500, 8000],
      ['Leak detection sweep',  'per km of main surveyed',  80,  160,  350],
      ['Repair and renewal',    'per repair',              180,  400,  900],
      ['— or main replaced','per metre',               45,   85,  160],
      ['Pressure management',   'per pressure valve',     1200, 2800, 6000],
      ['Turning up — crew, van, leak detection kit', 'per visit', 150, 280, 500]
    ],
    headline: 'Finding the leak costs a tenth of the water it wastes. Pressure control '
      + 'saves more than digging and you buy it once.',
    basis: [
      ['Leak sweep', 'Two technicians with correlators cover 2–5 km of main a day. '
        + 'Loggers can be hired rather than bought — price them as hire.'],
      ['Repair', 'A clamp or a short cut-out. The cost is the excavation and the '
        + 'reinstatement, not the fitting.'],
      ['Pressure valve', 'Imported valve and chamber, dollar-priced. One valve on a high-'
        + 'pressure zone usually beats ten repairs.'],
      ['No Lebanese rate', 'No published figure exists for district metered area work. '
        + 'Bracket these from the first three real bids and replace them.']
    ]
  },

  'tpl-water-2': {
    asof: 'November 2026',
    rows: [
      ['Rota audit and publication','per zone',          700, 1600,  3500],
      ['Zone re-balancing',         'per zone',         2000, 5000, 12000],
      ['Public filling point',      'per filling point',2500, 6000, 13000],
      ['Pressure logger hire',      'per logger/month',   40,   90,   180],
      ['Turning up — crew, van, standpipe fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'Publishing the rota costs almost nothing and is the change people '
      + 'notice first.',
    basis: [
      ['The audit', 'Log what actually arrives, where and when, then print it. Most of the '
        + 'cost is the loggers and the walking, not the analysis.'],
      ['Hire, do not buy', 'Loggers are used for weeks, not years. Hiring is a third of the '
        + 'price and somebody else calibrates them.'],
      ['Re-balancing', 'Valve work, a few new connections and a new schedule. The '
        + 'engineering is cheap; agreeing who loses hours is not.'],
      ['Filling point', 'Tank, standpipes, a hard standing and a meter. Running water to it '
        + 'is usually the biggest single item.']
    ]
  },

  'tpl-water-3': {
    asof: 'November 2026',
    rows: [
      ['Energy audit only',                'per station', 800, 1800,  4000],
      ['Pump efficiency retrofit',         'per pump',   2500, 6500, 16000],
      ['Solar with grid or generator backup','per kWp',   1100, 1500,  2100],
      ['Direct-drive solar borehole',      'per kWp',    1300, 1800,  2600],
      ['Turning up — crew, van, lifting gear', 'per visit', 150, 280, 500]
    ],
    headline: 'A real Lebanese quote this month puts solar at $1,097 a kilowatt-peak '
      + 'at 310 kWp. A 20 kWp pump job will not get that price.',
    basis: [
      ['Real Lebanese rate', 'Green Essence Lebanon, 14 November 2026, Bhamdoun: $1,097 a '
        + 'kWp ex-VAT at 310 kWp, with storage at $178 a kWh and modules at $0.177 a Wp.'],
      ['Small is dearer', 'At 10–50 kWp the fixed costs — design, mounting, '
        + 'commissioning, the trip — do not shrink, so expect $1,500–$2,100 a kWp.'],
      ['Direct drive', 'No battery, so cheaper to own but it only pumps when the sun is up. '
        + 'Check it against cubic metres a day delivered, never against kWp alone.'],
      ['Audit first', 'An audit is 1% of a solar job and routinely finds a pump running at '
        + 'half its rated efficiency — cheaper to fix than to power.']
    ]
  },

  'tpl-water-4': {
    asof: 'November 2026',
    rows: [
      ['Register only',                 'per well recorded',       12,  25,   55],
      ['Register plus level monitoring','per observation well/year',250, 550, 1200],
      ['Abstraction metering pilot',    'per meter',              300, 700, 1500],
      ['Sealing an illegal well',       'per well sealed',        600,1600, 4000],
      ['Turning up — two people, a car, dip meter', 'per visit', 60, 120, 220]
    ],
    headline: 'Recording a well costs less than a day of the water it takes. Sealing '
      + 'one costs a hundred times more and needs a decision someone has to defend.',
    basis: [
      ['Register', 'GPS, depth, use, owner, photograph. Two people record 8–15 wells '
        + 'a day at about $150 a day for the pair.'],
      ['Monitoring', 'A dip meter and a visit, monthly, for a year. The cost is the '
        + 'visiting, not the instrument.'],
      ['Meters', 'Imported, and most illegal wells have no pipework a meter can sit in. '
        + 'That is why the pilot is per meter and not per well.'],
      ['Not a build', 'This is a study. What you buy is a defensible list, which is what a '
        + 'cap or a charge has to stand on.']
    ]
  },

  'tpl-water-5': {
    asof: 'November 2026',
    rows: [
      ['Tanker and price survey','per tanker recorded',    8,   18,    40],
      ['Licensed filling point', 'per filling point',   3000, 7000, 15000],
      ['Public prepaid dispenser','per dispenser',      4000, 9000, 18000],
      ['Laboratory test',        'per sample, basic set', 35,   70,   150],
      ['Turning up — two people, a car, sample bottles', 'per visit', 60, 120, 220]
    ],
    headline: 'The laboratory fee is the running cost that kills these schemes. Price '
      + 'it per sample from day one.',
    basis: [
      ['Survey', 'Plate, capacity, source, posted price, route. Fast work — 20–40 '
        + 'tankers a day once you know where they fill.'],
      ['Filling point', 'A licensed point needs a source, a meter, a hard standing and a '
        + 'testing regime. The testing is what makes it licensed.'],
      ['Dispenser', 'Card or token, so the money is accounted. More than a filling point '
        + 'because of the payment hardware and the vandalism.'],
      ['Laboratory', 'Its own line, per sample and per parameter set. Monthly testing of '
        + 'one point is $400–$1,800 a year before anyone is paid.']
    ]
  },

  'tpl-water-6': {
    asof: 'November 2026',
    rows: [
      ['Bulk and production metering','per meter',      900, 2200, 5000],
      ['Customer metering pilot',     'per connection',  90,  170,  320],
      ['Smart metering pilot',        'per connection', 180,  350,  700],
      ['Turning up — crew, van, meters and fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'A customer meter is mostly the box, the stop tap and putting the '
      + 'pavement back — not the meter.',
    basis: [
      ['What is in the price', 'Meter, box, stop tap, non-return valve, the connection work '
        + 'and the reinstatement. The meter itself is $20–$45 imported.'],
      ['Bulk meters', 'Priced each, never per connection: every one needs different '
        + 'pipework, a chamber and usually a shutdown.'],
      ['Smart', 'About double, for the radio module and the reading system. Only worth it '
        + 'where someone will act on the daily data.'],
      ['Why it matters', 'Without meters a tariff is a guess and losses are invisible. '
        + 'See the network losses template — the two are one job.']
    ]
  },

  'tpl-water-7': {
    asof: 'November 2026',
    rows: [
      ['Cost-to-operate audit',      'per scheme',      2000, 4500, 10000],
      ['Collection and subscriber audit','per zone',    1200, 2800,  6000],
      ['Ring-fenced account pilot',  'per scheme/year', 3000, 7000, 15000],
      ['Extra sites found in scoping','per day',         100,  150,   250]
    ],
    headline: 'Price it per scheme with a day rate for what scoping finds, or the bid '
      + 'is a guess dressed up as a number.',
    basis: [
      ['Why a day rate', 'Nobody knows how many pumping stations a scheme really has until '
        + 'someone walks it. The day rate stops the bidder padding for that risk.'],
      ['Subscriber audit', 'Reconciling the billing list against what is actually connected. '
        + 'Slow, unglamorous, and where the missing money usually is.'],
      ['Ring-fencing', 'A year of running a separate account with real reporting — '
        + 'staff time, not software.'],
      ['Lebanese fees', 'A professional day in Lebanon is $100–$150, so a $4,500 audit '
        + 'is roughly 30–45 days of work.']
    ]
  },

  'tpl-water-8': {
    asof: 'November 2026',
    rows: [
      ['Salinity baseline survey', 'per well sampled',     45,   95,  200],
      ['Monitoring network',       'per well/year',       350,  750, 1600],
      ['Abstraction cap pilot',    'per abstractor',      300,  700, 1500],
      ['Alternative supply switch','per connection switched',250, 600, 1400],
      ['Laboratory fee',           'per sample',           25,   55,  120],
      ['Turning up — two people, a car, sample bottles', 'per visit', 60, 120, 220]
    ],
    headline: 'Chloride is a cheap test. The expensive part is doing it in the same '
      + 'wells, the same month, for years.',
    basis: [
      ['Baseline', 'Sample, label, transport and analyse. Access to the well and the '
        + 'driving are most of the per-well cost, not the chemistry.'],
      ['Monitoring', 'Quarterly for several years is what makes intrusion visible. One '
        + 'round proves nothing.'],
      ['Timing', 'The template’s own window is September, the lowest water table. '
        + 'Sample outside it and the numbers are not comparable.'],
      ['Laboratory', 'Separate line, per sample and per parameter set, so the recurring '
        + 'cost is visible before anyone signs.']
    ]
  },

  'tpl-water-9': {
    asof: 'November 2026',
    rows: [
      ['Trigger and stage design',       'per town',            1500, 3500,  8000],
      ['Permanent rules and enforcement','per town',            2000, 4500, 10000],
      ['Campaign and household efficiency','per household reached', 4,   9,    20],
      ['Fittings',                       'per item',               3,   8,    18]
    ],
    headline: 'Writing the rule costs the same whether the town is 2,000 people or '
      + '20,000. Per household, the big town gets it ten times cheaper.',
    basis: [
      ['Fixed cost', 'The design is desk work: triggers, stages, who declares, what stops. '
        + 'Length of town does not change it.'],
      ['Campaign', 'Doorstep or school-based, with aerators and a shower restrictor. '
        + 'Fittings are their own line because they are imported and replaceable.'],
      ['Enforcement', 'The expensive half is the by-law and the appeal route, not the '
        + 'leaflets.'],
      ['Not a build', 'A study. What it produces is a rule the council can apply in a dry '
        + 'August without arguing about it first.']
    ]
  },

  'tpl-water-10': {
    asof: 'November 2026',
    rows: [
      ['Baseline testing only',        'per system',          400,  900, 2000],
      ['Chlorination restart or install','per system',       1500, 3500, 8000],
      ['Routine sampling, field test', 'per sample',            6,   12,   25],
      ['Routine sampling, laboratory', 'per sample',           30,   65,  140],
      ['Advisory procedure',           'per system',          500, 1200, 2500],
      ['Turning up — two people, a car, sample bottles', 'per visit', 60, 120, 220]
    ],
    headline: 'The laboratory is most of the running cost. Field tests catch the daily '
      + 'problem; the laboratory proves it.',
    basis: [
      ['Split on purpose', 'Field and laboratory are separate lines because they are a '
        + 'factor of five apart and a bid that merges them hides the recurring cost.'],
      ['Chlorination', 'Dosing pump, tank, a residual test kit and someone trained. The '
        + 'training is what fails first.'],
      ['Advisory', 'A written boil-water procedure, the contact list and the notice. Cheap, '
        + 'and the only part that protects anyone on the day.'],
      ['No Lebanese rate', 'No published figure for small-system testing. Bracket from the '
        + 'first three real bids and replace these.']
    ]
  }

});
/* ---- SEWAGE ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-sewage-1': {
    asof: 'November 2026',
    rows: [
      ['Energy audit and metering only','per plant', 1000,  2500,  5500],
      ['Solar for the daytime load',    'per kWp',   1100,  1500,  2100],
      ['Aeration efficiency retrofit',  'per plant', 8000, 25000, 70000],
      ['Biogas to power',               'per kWe',   2500,  4500,  8000]
    ],
    headline: 'Aeration is most of a plant’s electricity bill. Fix the blowers '
      + 'before you buy a single panel.',
    basis: [
      ['Real Lebanese rate', 'Green Essence Lebanon, Bhamdoun, 14 November 2026: $1,097 a '
        + 'kWp at 310 kWp. Smaller arrays run $1,500–$2,100.'],
      ['Aeration', 'Typically 50–60% of a plant’s load. New diffusers and a '
        + 'variable-speed blower usually cut it by a third for a fraction of a solar job.'],
      ['Biogas', 'Only works where there is digestion and a steady load. Priced per kilowatt '
        + 'electrical, not per kWp, because the sun is not the input.'],
      ['Audit first', 'An audit is a few per cent of any of the other three and decides '
        + 'which one is worth doing.']
    ]
  },

  'tpl-sewage-2': {
    asof: 'November 2026',
    rows: [
      ['Connection survey and register','per building surveyed',   6,   14,    30],
      ['Missing link, collector to plant','per metre of pipe',   110,  220,   450],
      ['House connections in one block','per building connected',180,  400,   900],
      ['Inflow metering at the plant',  'per plant',            2000, 5000, 11000],
      ['Turning up — crew, van, connection fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'Lebanon has plants with no sewage in them. The missing pipe costs a '
      + 'fraction of the plant, and nobody budgeted it.',
    basis: [
      ['Trunk pipe', 'Priced by diameter and depth, as trunk sewer bills of quantities '
        + 'normally are. Depth is what moves the number, not diameter.'],
      ['House connection', 'A short lateral, a chamber and the street made good. Most of it '
        + 'is excavation and reinstatement.'],
      ['Inflow metering', 'Proves the pipe is actually carrying flow. Without it a '
        + '"connected" plant can still be empty.'],
      ['Survey first', 'At $14 a building, surveying a whole town costs less than four '
        + 'metres of trunk sewer.']
    ]
  },

  'tpl-sewage-3': {
    asof: 'November 2026',
    rows: [
      ['Outfall survey, walking',        'per km of shore or bank', 250,   600,   1400],
      ['— each outfall recorded',        'per outfall',               12,    25,     55],
      ['Sampling programme',             'per sample',                40,    85,    180],
      ['Closing a cheap outfall',        'per outfall',              600,  1800,   5000],
      ['Screening and grit upgrade',     'per station',            25000, 70000, 180000],
      ['Treatment feasibility and design','per study',             25000, 70000, 160000],
      ['Community monitoring, training', 'per monitor',              150,   350,    750],
      ['— then monitoring',              'per month',                 80,   180,    400],
      ['Turning up — two people, a car, sample bottles', 'per visit', 60, 120, 220]
    ],
    headline: 'Twelve months of sampling costs more than the survey that found the pipes. '
      + 'Budget the year, not the week.',
    basis: [
      ['Survey', 'Walk the shore or both banks, record every pipe, photograph and GPS it. '
        + 'Two people cover 2–4 km a day. A river needs a second pass after rain, which '
        + 'a coast does not, so a river kilometre costs a little more.'],
      ['Sampling', 'Laboratory fee shown separately in the bid, because the distance to an '
        + 'accredited laboratory is half the cost. Weekly bathing-water testing of one '
        + 'beach for a season is $600–$2,500. River work is paired upstream and '
        + 'downstream, so a river point is two samples, not one.'],
      ['Closing the cheap ones', 'A broken manhole or a septic tank overflowing to a ditch '
        + 'is stopped for a few hundred dollars and takes real load out of the water. '
        + 'Ranked by load removed per dollar, which is the only ranking that matters here.'],
      ['Screens and grit', 'Stops the visible part — plastics, rag, grit — within '
        + 'months. It is not treatment and the template says so.'],
      ['Feasibility', 'Treatment is a decade project. The study is what makes it fundable, '
        + 'and it costs about what one screening station costs.'],
      ['Community monitoring', 'Only after a full year of paid sampling exists to compare '
        + 'against. Kits and training are cheap; the quarterly laboratory check is what '
        + 'keeps the numbers worth anything.']
    ]
  },

  'tpl-sewage-4': {
    asof: 'November 2026',
    rows: [
      ['Outfall inventory on a river reach','per km, both banks',  300,   650,   1400],
      ['Drain interception',                'per metre of pipe',   110,   220,    450],
      ['— plus a pumping station',     'per station',       25000, 70000, 160000],
      ['Cluster treatment for a village',   'per person served',    120,   280,    600],
      ['Industrial discharge inventory',    'per premises',          60,   140,    320],
      ['Turning up — crew, van, sampling and marking kit', 'per visit', 150, 280, 500]
    ],
    headline: 'A cluster plant costs a few hundred dollars a person. A pumping station '
      + 'to reach an existing plant can cost more than the plant.',
    basis: [
      ['Gravity first', 'Interception by gravity is a pipe. The moment it needs a pump it '
        + 'needs power, standby power and someone to maintain it, in that order.'],
      ['Cluster plant', 'Priced per population equivalent, the only unit that lets a council '
        + 'compare a 300-person village with a 3,000-person one.'],
      ['Both banks', 'The inventory is per kilometre of reach walked on both banks — '
        + 'twice the walking of a one-sided survey, and that is in the rate.'],
      ['Season', 'The template’s own window is May to October, dry weather. A wet-'
        + 'weather survey finds the wrong outfalls.']
    ]
  },

  'tpl-sewage-5': {
    asof: 'November 2026',
    rows: [
      ['Household inspection and register','per household',  8,   18,   40],
      ['Pit to sealed tank upgrade',       'per household',700, 1600, 3500],
      ['— rock excavation, agreed rate','per m³',  25,   55,  120],
      ['Cluster treatment for a group',    'per person served',120, 280, 600],
      ['Scheduled desludging service',     'per household desludged',40, 85, 180],
      ['Turning up — driver, desludging tanker', 'per visit', 400, 700, 1300]
    ],
    headline: 'In karst, the rock is the price. Agree the rock rate before anyone digs '
      + 'or every bid is fiction.',
    basis: [
      ['Rock separately', 'Its own agreed rate, because nobody knows what is under a house '
        + 'until the digger stops. Karst is exactly where these pits leak.'],
      ['Sealed tank', 'Precast or cast in situ, watertight, with an access cover and a vent. '
        + 'Material is local; the excavation is the variable.'],
      ['Desludging', 'The running cost nobody plans. A sealed tank that is never emptied '
        + 'fails in the same way the pit did.'],
      ['Inspection', 'Priced per household visited, which keeps the incentive on coverage '
        + 'rather than on finding faults.']
    ]
  },

  'tpl-sewage-6': {
    asof: 'November 2026',
    rows: [
      ['Catchment and overflow survey','per hectare',           25,   55,  120],
      ['Pre-season clean, per gully',  'per gully',             12,   25,   55],
      ['Pre-season clean, main line',  'per metre jetted',       3,    7,   15],
      ['— disposal of what comes out','per m³',       12,   26,   55],
      ['Storm storage',                'per m³ of storage',150,  350,  750],
      ['Rainwater separation on one street','per metre of street',120, 250, 500],
      ['Turning up — crew, jetting tanker, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'Cleaning before the first storm costs a hundredth of storing the storm. '
      + 'The disposal fee is the part that gets skipped.',
    basis: [
      ['Disposal visible', 'Its own line on purpose. A jetting bid that hides the tipping '
        + 'fee ends with the silt back on the bank.'],
      ['Storage', 'Per cubic metre is the only fair way to compare a tank against an '
        + 'oversized pipe against a holding basin.'],
      ['Separation', 'Expensive per street and permanent. Worth it only where the same '
        + 'street floods every year.'],
      ['Timing', 'Before the first storm, not after. The same work in November costs the '
        + 'same and prevents nothing.']
    ]
  },

  'tpl-sewage-7': {
    asof: 'November 2026',
    rows: [
      ['Plant operating cost model',  'per plant',             2000, 4500, 10000],
      ['Sanitation charge study',     'lump sum',              3000, 7000, 15000],
      ['— plus the survey',      'per household surveyed',   4,    9,    20],
      ['Spares and consumables register','per plant',            900, 2000,  4500],
      ['Results-based operating contract','per month of operation',2500, 7000, 18000]
    ],
    headline: 'A plant with no operating budget is a building. Twelve months of a '
      + 'results-based contract costs less than one rebuild.',
    basis: [
      ['Why results-based', 'Paid against effluent quality and hours run, not against turning '
        + 'up. It is the only contract shape that survives a bad year.'],
      ['Spares register', 'What breaks, what it costs, how long it takes to arrive. Cheap, '
        + 'and it is what stops a $40 seal closing a plant for three months.'],
      ['Charge study', 'A lump sum plus a per-household survey rate, so a big town is not '
        + 'charged twice for the same desk work.'],
      ['Lebanese fees', 'A professional day is $100–$150, so a $4,500 cost model is '
        + 'about 30–45 days.']
    ]
  },

  'tpl-sewage-8': {
    asof: 'November 2026',
    rows: [
      ['Gully and manhole cleaning',   'per gully or manhole', 12,  25,  55],
      ['Manhole and gully cover replacement','each',           70, 160, 380],
      ['Culvert and canal desilting',  'per metre of channel',  3,   7,  16],
      ['— or by volume',          'per m³ of silt',  10,  22,  48],
      ['Blocked collector clearing',   'per metre of main',     4,   9,  20],
      ['— disposal of the silt',  'per m³',          12,  26,  55],
      ['Turning up — crew, jetting tanker, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'An open manhole costs $160 to close. It is the cheapest line in this '
      + 'whole catalogue and the one that kills people.',
    basis: [
      ['Covers', 'Priced by load class and size. A ductile-iron cover is imported, $45–'
        + '$250; the frame, bedding and traffic control are the rest.'],
      ['Two ways to measure silt', 'Per metre suits a known channel, per cubic metre suits '
        + 'an unknown one. Pick one before bidding, never both.'],
      ['Disposal visible', 'Separate line. Canal silt is not clean fill and cannot go on the '
        + 'nearest verge.'],
      ['Cross-check', 'Florida DOT pays $85 a metre to desilt pipe with a vacuum truck. Hand '
        + 'and jet work in a Lebanese town is a tenth of that.']
    ]
  },

  'tpl-sewage-9': {
    asof: 'November 2026',
    rows: [
      ['Manhole condition survey',  'per manhole',        12,   26,   55],
      ['Camera survey of the mains','per metre',        2.50, 5.50,   12],
      ['— cleaning first',     'per metre',           3,    7,   15],
      ['Infiltration measurement',  'per sub-catchment',1200, 2800, 6000],
      ['Targeted repair or relining','per metre',          90,  190,  420],
      ['Turning up — crew, van, survey camera', 'per visit', 150, 280, 500]
    ],
    headline: 'A dirty line cannot be surveyed. Price the cleaning separately or the '
      + 'bids are not comparable.',
    basis: [
      ['Cleaning separately', 'This is where bids differ most. One bidder assumes a clean '
        + 'line, the next prices the jetting, and they look like different jobs.'],
      ['Relining', 'No excavation, so it beats dig-and-replace under a road by a wide margin '
        + '— but only on a pipe that still holds its shape.'],
      ['Infiltration', 'Night-flow measurement on a sub-catchment. It tells you which '
        + 'thousand metres to survey instead of surveying ten thousand.'],
      ['Order', 'Manholes, then infiltration, then camera only where the numbers point. '
        + 'That is why the template is staged.']
    ]
  },

  'tpl-sewage-10': {
    asof: 'November 2026',
    rows: [
      ['Sludge audit and register',   'per plant',         1200,  2800,  6000],
      ['Drying beds, planted or not', 'per m² of bed',  45,    95,   200],
      ['— the liner',            'per m²',          8,    16,    34],
      ['Septage reception and treatment','per m³ received',8, 18,    38],
      ['Digestion and energy recovery study','per study',  12000, 30000, 70000]
    ],
    headline: 'Drying beds are the cheapest sludge answer in a Lebanese summer. Price '
      + 'the liner separately — it is what stops the problem moving to the groundwater.',
    basis: [
      ['Per m² of bed', 'The only fair way to compare bids. Bed area is what sets '
        + 'throughput, not the plant’s nameplate.'],
      ['Liner', 'Separately stated, always. An unlined bed is a cheap bid and a new '
        + 'contamination problem.'],
      ['Climate', 'Lebanese summers dry sludge fast and free. That is the whole case for '
        + 'beds over mechanical dewatering here.'],
      ['Septage', 'Per cubic metre received, so tankers can be charged at the gate and the '
        + 'reception pays for itself.']
    ]
  }

});
/* ---- ELECTRICITY ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-electricity-1': {
    asof: 'November 2026',
    rows: [
      ['Load and schedule register',    'per building',  150,  350,  750],
      ['Single critical load backup',   'per kWp',      1300, 1800, 2600],
      ['Multi-building critical backup','per kWp',      1100, 1500, 2100],
      ['— usable storage',         'per kWh',       178,  260,  400],
      ['— changeover, board work, earthing','per building',600,1500,3500],
      ['Essential-circuit separation only','per circuit',150,  350,  800],
      ['Turning up — crew, van, mounting and cabling', 'per visit', 150, 280, 500]
    ],
    headline: 'A real Lebanese quote this month: $1,097 a kWp and $178 a kWh at '
      + '310 kWp. Small jobs pay more, and the board work is always forgotten.',
    basis: [
      ['Real Lebanese rate', 'Green Essence Lebanon, Bhamdoun, 14 November 2026: 310 kWp '
        + 'bifacial plus 500 kW / 1,044 kWh storage, $339,945 ex-VAT. Modules $0.177 a Wp.'],
      ['Array and storage split', 'Priced per kWp of array plus per kWh of usable storage. '
        + 'Quote them separately or you cannot compare two bids at all.'],
      ['Board work', 'Changeover, distribution board and earthing is a lump sum per '
        + 'building and routinely 10–20% of the job. It is not optional.'],
      ['Cheapest first', 'Separating the essential circuits costs a few hundred dollars and '
        + 'can halve the array you need.']
    ]
  },

  'tpl-electricity-2': {
    asof: 'November 2026',
    rows: [
      ['Register only',                 'per generator',  15,  35,  75],
      ['Register plus meter and bill audit','per subscriber',5, 12,  28],
      ['Register plus safety and environment check','per generator',40, 90, 200],
      ['Full compliance campaign',      'per generator',  90, 220, 500],
      ['Turning up — two people, a car, meter and forms', 'per visit', 60, 120, 220]
    ],
    headline: 'Collecting the invoices is the slow part, so the bill audit is priced '
      + 'per subscriber and not per generator.',
    basis: [
      ['Register', 'Location, size, fuel, hours, operator, subscriber count. Two people '
        + 'record 10–20 generators a day.'],
      ['Subscriber work', 'One generator can have 200 subscribers. Pricing the audit per '
        + 'generator would pay the same for 20 invoices as for 2,000.'],
      ['Safety check', 'Exhaust height, fuel store, earthing, noise. Triples the per-'
        + 'generator rate because it needs someone qualified.'],
      ['Not a build', 'A study. What it produces is a list the municipality can publish '
        + 'and a tariff it can argue about with evidence.']
    ]
  },

  'tpl-electricity-3': {
    asof: 'November 2026',
    rows: [
      ['Municipal accounts only',       'per meter',    20,   45,  100],
      ['One feeder loss audit',         'per feeder', 1500, 3500, 8000],
      ['Feeder audit plus connection census','per km of line',120, 260, 550],
      ['Audit plus prepaid meter pilot','per meter',    90,  200,  450],
      ['Turning up — crew, van, meters and seals', 'per visit', 150, 280, 500]
    ],
    headline: 'Start with the municipality’s own meters. A town billing itself '
      + 'wrongly cannot ask anyone else to pay.',
    basis: [
      ['Own meters first', 'Cheapest class by far, and the one that makes every later '
        + 'conversation possible.'],
      ['Feeder audit', 'Check meter at the head, then account for every connection down the '
        + 'line. The gap is the loss.'],
      ['Whose cost', 'The check meter and any prepaid meters are EDL’s, not the '
        + 'expert’s. Shown separately so the bid is not inflated by hardware.'],
      ['Census per km', 'Priced per kilometre of line walked, because that is what the work '
        + 'actually is.']
    ]
  },

  'tpl-electricity-4': {
    asof: 'November 2026',
    rows: [
      ['Audit only',                'per pole',       6,   14,    30],
      ['Audit plus dead cable removal','per pole',   25,   55,   120],
      ['Audit plus re-dressing',    'per km of line',1800, 4500, 10000],
      ['Hazard hot-spot fix',       'each',          150,  400,   950],
      ['Turning up — crew, hoist, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'Taking the dead cable down costs four times what listing it costs, and '
      + 'it is the only step that removes the hazard.',
    basis: [
      ['Audit', 'Photograph each pole, count the drops, mark what is live. Two people cover '
        + '60–120 poles a day.'],
      ['Removal', 'Needs a lift, an isolation and someone qualified to say which cable is '
        + 'dead. That qualification is most of the extra cost.'],
      ['Re-dressing', 'Bundling, tensioning and bracketing a whole span of street. Priced '
        + 'per kilometre because poles vary and spans do not.'],
      ['Hot spots', 'A low drop over a school gate, a joint in reach of a balcony. Each one '
        + 'priced on its own because no two are alike.']
    ]
  },

  'tpl-electricity-5': {
    asof: 'November 2026',
    rows: [
      ['Desk check of paperwork',      'per system',  20,  45, 100],
      ['Household inspection, up to 10 kWp','per system',90,200,450],
      ['Building or municipal, 10–100 kWp','per kWp',12, 26,  55],
      ['Post-fire or post-fault investigation','per hour',40, 80, 160],
      ['Turning up — inspector, a car, test kit', 'per visit', 60, 120, 220]
    ],
    headline: 'An inspection costs about 2% of the system. A fire costs the system, '
      + 'the roof, and sometimes the family.',
    basis: [
      ['Sense check', 'A 6 kWp household system at $1,800 a kWp is about $11,000. A $200 '
        + 'inspection is under 2% of that.'],
      ['Per kWp above 10', 'Larger systems scale with array size, not with the visit, so the '
        + 'unit changes at 10 kWp.'],
      ['Per hour for fires', 'Nobody can quote a fire investigation. Priced per hour on '
        + 'purpose, with a cap agreed in the contract.'],
      ['What it checks', 'DC isolation, earthing, cable routing, roof fixing, battery '
        + 'ventilation. Four of those five have burned houses in Lebanon.']
    ]
  },

  'tpl-electricity-6': {
    asof: 'November 2026',
    rows: [
      ['Defection survey only',         'per completed record',  5,   11,   24],
      ['Survey plus bill impact analysis','per completed record',8,   18,   38],
      ['Survey plus shared solar pilot design','per kWp',       35,   75,  160],
      ['Survey plus net-billing readiness pack','per feeder', 1500, 3500, 8000]
    ],
    headline: 'Paid per completed record, never per attempted one, or you buy a pile '
      + 'of refusals.',
    basis: [
      ['Completed only', 'The template says it and the rate enforces it. A refused doorstep '
        + 'is not a record and is not paid for.'],
      ['What a record is', 'Household, current supply, solar installed, generator '
        + 'subscription, what they pay for each. About 12–25 a day for one surveyor.'],
      ['Pilot design', 'Per kWp, because a shared array is sized, not counted. Design only '
        + '— the build is the electricity template that fits.'],
      ['Policy pack', 'Per feeder. Net billing only means anything at the feeder the '
        + 'households actually sit on.']
    ]
  },

  'tpl-electricity-7': {
    asof: 'November 2026',
    rows: [
      ['Inventory and fault survey', 'per lamp',    3,   7,   16],
      ['Lamp-for-lamp LED retrofit', 'per lamp',   60, 130,  280],
      ['Retrofit plus circuit repair','per lamp',  90, 190,  400],
      ['— cable',               'per metre',   4,   9,   20],
      ['Standalone solar street light','per lamp',400, 750, 1500],
      ['Turning up — crew, hoist, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'An LED head is a fifth of a solar light. Fix the circuit first and go '
      + 'solar only where there is no circuit left.',
    basis: [
      ['LED head', 'A 30–60 W luminaire is $35–$120 imported. The rest is the '
        + 'lift, the fixing and the wiring.'],
      ['Lebanese projects', 'UNDP CEDRO retrofits sized at about 30 W a lamp — 65 lamps '
        + 'on 1.92 kWp at Ghalboun, saving $910 a year.'],
      ['Solar lamp', 'Panel, battery, LED, controller, pole and anti-theft fixings. Buy it '
        + 'where the cable is gone, not where the cable is broken.'],
      ['Survey first', 'At $7 a lamp, surveying a whole town costs less than ten retrofits '
        + 'and tells you which ten.']
    ]
  },

  'tpl-electricity-8': {
    asof: 'November 2026',
    rows: [
      ['Audit and repair of existing lights','per lamp',  40,  95,  220],
      ['All-in-one lights on existing poles','per lamp', 180, 380,  750],
      ['New pole with split-panel light',    'per lamp', 450, 850, 1700],
      ['— pole and foundation',         'each',     120, 250,  500],
      ['Battery replacement and anti-theft', 'per lamp',  70, 150,  320],
      ['Turning up — crew, hoist, signs', 'per visit', 400, 700, 1300]
    ],
    headline: 'Most dead solar lights have a dead battery, not a dead light. Replacing '
      + 'it costs a fifth of a new unit.',
    basis: [
      ['Battery is the failure', 'Lead-acid in a hot pole head lasts two or three years. '
        + 'That is why this is its own class and its own budget line.'],
      ['All-in-one', 'Panel, battery and LED in one head on a pole you already own. The '
        + 'cheapest way to light a street that already has poles.'],
      ['Pole separately', 'New-pole jobs carry the foundation as its own line, so a council '
        + 'can see what the pole costs against what the light costs.'],
      ['Anti-theft', 'Security bolts, a welded bracket, a serial number. Cheap, and the '
        + 'reason the next audit still finds the panel there.']
    ]
  },

  'tpl-electricity-9': {
    asof: 'November 2026',
    rows: [
      ['Walk-through audit',        'per building',    300,  700, 1500],
      ['Detailed audit with measurement','per building',1500, 3500, 8000],
      ['— or for large buildings','per m²',  0.40, 0.90,  2.00],
      ['Rooftop solar up to 20 kWp','per kWp',         1300, 1800, 2600],
      ['Savings contract, setup and measurement','per building',1200, 2800, 6000],
      ['Turning up — crew, van, meters and fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'Bhamdoun’s own study: $339,945 for 310 kWp, $120,200 saved in year '
      + 'one, 3.2 years to pay back. A 20 kWp school is the same arithmetic, smaller.',
    basis: [
      ['Real Lebanese case', 'Green Essence Lebanon for Bhamdoun Municipality, 14 November '
        + '2026, measured against a $0.35 a kWh generator tariff.'],
      ['Small roofs cost more', '20 kWp will not reach $1,097 a kWp. Design, scaffolding '
        + 'and commissioning do not shrink with the array.'],
      ['Per m² for large buildings', 'A hospital cannot be audited for the same fee as '
        + 'a two-room clinic, so the unit changes with size.'],
      ['Paid from savings', 'The setup and the metering are the priced part. The fee itself '
        + 'is a share of a measured saving, which is why the measurement must be bought.']
    ]
  },

  'tpl-electricity-10': {
    asof: 'November 2026',
    rows: [
      ['Lead-acid collection point',  'per tonne',    60,  130,   280],
      ['Collection plus triage for second life','per battery',4, 9, 20],
      ['Collection, storage, licensed handover','per tonne',120, 260, 550],
      ['Take-back campaign with installers','per campaign',2500, 6000, 14000],
      ['Store fit-out',               'one-off',    3000, 8000, 18000],
      ['Turning up — crew, lorry, drums and pallets', 'per visit', 250, 450, 800]
    ],
    headline: 'Lead has a scrap value, so collection can pay for itself. Lithium does '
      + 'not yet, which is why the handover line matters.',
    basis: [
      ['Lead pays', 'Scrap lead-acid has a real market in Lebanon. The collection point is '
        + 'the cheapest class here and can run at close to break-even.'],
      ['Lithium does not', 'No Lebanese route for end-of-life lithium, so handover to a '
        + 'licensed exporter is a cost, not a revenue.'],
      ['Triage', 'Per battery, because testing is per battery. A pack with 70% capacity left '
        + 'has a second life in a street light.'],
      ['Store fit-out', 'Bunded floor, ventilation, fire separation, a lock. One-off, and '
        + 'the thing that makes a licensed handover possible at all.']
    ]
  }

});
/* ---- ENVIRONMENT ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-environment-1': {
    asof: 'November 2026',
    rows: [
      ['Class A: house and hamlet clearing','per building treated', 40,  90,  200],
      ['Class B: access and escape route clearing','per km of road',350, 800, 1800],
      ['Class C: village fire watch, training','per volunteer',     60, 130,  280],
      ['— then patrolling',          'per patrol-day',         18,  30,   55],
      ['Class D: fuel break on the settlement edge','per metre',     4,   9,   20],
      ['Turning up — crew, van, brush-cutting kit', 'per visit', 150, 280, 500]
    ],
    headline: 'Clearing ten metres round a house costs less than a week of patrolling. '
      + 'The fuel break is the only one that holds with nobody watching.',
    basis: [
      ['Clearing', 'Brush, dead wood and overhanging branches within 10 m of the wall. Two '
        + 'workers treat 3–6 buildings a day at $15 a day each.'],
      ['Patrol-day', 'A trained volunteer with a radio and fuel money, not a wage. Above the '
        + '$15 market day rate because it is evenings and weekends.'],
      ['Fuel break', 'Priced per metre by width band. The wider band is more than double, '
        + 'because it needs machinery rather than hand tools.'],
      ['Season', 'The template’s own window is November to April. Cutting in July is '
        + 'both illegal and how fires start.']
    ]
  },

  'tpl-environment-2': {
    asof: 'November 2026',
    rows: [
      ['Class A: find and measure a tip','per site registered',   180,  420,   950],
      ['Class B: hazard screening',   'per site screened',        250,  600,  1400],
      ['— asbestos identification',   'per bulk sample',            35,   75,   160],
      ['Class C: remove and haul',    'per m³ removed',             9,   22,    55],
      ['— haulage beyond 15 km',     'per m³ per extra km',       0.4,  0.9,   2.1],
      ['Class D: crush and keep it',  'per m³ crushed',             6,   14,    32],
      ['Class E: restore the ground', 'per m² restored',            9,   22,    50],
      ['Class F: close the access',   'per access closed',        800, 2200,  6000],
      ['— then watching it',         'per month',                 60,  140,   320],
      ['Turning up — crew, van, fencing and marking', 'per visit', 150, 280, 500]
    ],
    headline: 'Haulage decides everything. Past about fifteen kilometres to the nearest '
      + 'site that will take it, crushing on the spot is cheaper than moving it.',
    basis: [
      ['Registering a tip', 'Measure the footprint, estimate the depth, photograph from '
        + 'four points, record what is downhill of it. Two people cover 3–5 sites a day '
        + 'including the drive.'],
      ['Screening', 'Laboratory fee shown separately. A positive asbestos result takes '
        + 'the site out of this template entirely and into licensed removal, which is '
        + 'several times the rate here and is not included.'],
      ['Removal', 'Priced per cubic metre in place, measured the same way at the start '
        + 'and the end. Haulage past fifteen kilometres is a separate line because the '
        + 'distance to a site that will accept the material varies more than the digging.'],
      ['Crushing', 'A mobile crusher turns clean concrete and stone into sub-base the '
        + 'town would otherwise buy. Cheaper than hauling on any long haul, and it has to '
        + 'pass a grading test before it goes into a road.'],
      ['Restoration', 'Reshape, reopen the channel, soil and plant. Soil and plants are '
        + 'separate lines with the source named: imported soil and a distant nursery move '
        + 'the price more than the earthworks.'],
      ['Closing the access', 'A bund or a ditch and a fixed photo point. The cheapest '
        + 'line on the card and the only one that stops the tip coming back.']
    ]
  },

  'tpl-environment-3': {
    asof: 'November 2026',
    rows: [
      ['Class A: register only',          'per site registered',    120, 280, 600],
      ['Class B: register plus change monitoring','per site/quarter',60, 140, 320],
      ['Class C: make one abandoned face safe','per m² treated',12,  28,  65],
      ['Class D: rehabilitate one quarry','per m² restored',      9,  22,  50],
      ['Turning up — crew, van, fencing and marking', 'per visit', 150, 280, 500]
    ],
    headline: 'Free satellite imagery makes monitoring cheap. Making a face safe is '
      + 'the expensive half, and the only one that stops a death.',
    basis: [
      ['Register', 'Boundary, operator, permit status, volume taken, photographs. A day a '
        + 'site including the drive and the desk work.'],
      ['Monitoring', 'Quarterly comparison of free satellite imagery against the registered '
        + 'boundary, with a site visit only where it has moved.'],
      ['Making safe', 'Benching, scaling loose rock and fencing. Priced per square metre of '
        + 'face, which is what the work actually is.'],
      ['Rehabilitation', 'Cheaper per m² than making safe, because it is soil and '
        + 'planting on ground that is already stable.']
    ]
  },

  'tpl-environment-4': {
    asof: 'November 2026',
    rows: [
      ['Class A: burn watch and evidence log','per watch-month',    250, 550, 1200],
      ['Class B: watch plus smoke measurement','per monitor-month', 400, 900, 2000],
      ['Class C: remove the reason to burn','per tonne diverted',    45,  90,  180],
      ['Class D: green waste alternative','per m³ diverted',     6,  14,   30],
      ['Turning up — two people, a car, monitor and mounts', 'per visit', 60, 120, 220]
    ],
    headline: 'Watching records the fire. Taking the waste away is what stops it, at '
      + 'about twice the cost of a year of watching.',
    basis: [
      ['Watch-month', 'Scheduled observation, photographs with time and place, a log a '
        + 'prosecutor can read. Part-time, not a guard post.'],
      ['Smoke measurement', 'A low-cost particulate monitor, its mounting, power and '
        + 'calibration. The calibration is why this is per month and not per unit.'],
      ['Class C', 'Takes the stream that is being burned — usually tyres, plastic or '
        + 'hospital waste. Half the cost of collection and twice the effect.'],
      ['Green waste', 'Cheapest line here. Chipping and composting prunings is the single '
        + 'biggest cut in rural Lebanese burning.']
    ]
  },

  'tpl-environment-5': {
    asof: 'November 2026',
    rows: [
      ['Class A: health survey only',     'per hectare surveyed',  15, 35,  75],
      ['Class B: survey plus soil and larval monitoring','per sample point',25,55,120],
      ['Class C: sanitary felling and removal','per tree felled',  25, 55, 130],
      ['Class D: assisted replanting',    'per seedling planted',   5,  9,  18],
      ['Turning up — crew, van, saws and sample kit', 'per visit', 150, 280, 500]
    ],
    headline: 'UNDP puts Lebanese reforestation at about $7,000 a hectare at 800 '
      + 'seedlings — $8.75 a tree. Without irrigation it is $2,500 and half of them live.',
    basis: [
      ['Lebanese source', 'UNDP’s woodland restoration work: ~$7,000/ha at 800 '
        + 'seedlings/ha; unirrigated trials ~$2,500/ha at 50–70% survival; direct '
        + 'seeding under $600/ha at 35%.'],
      ['National programme', 'The 40 Million Trees programme budgeted $400m for 40m trees '
        + 'over 20 years — $10 a tree, planting, care and protection included.'],
      ['Felling', 'Infested trees must come out and be removed, not stacked. The removal is '
        + 'most of the cost.'],
      ['Drought-tolerant mix', 'Costs the same to plant and survives better, which is the '
        + 'only honest way to beat the survival rates above.']
    ]
  },

  'tpl-environment-6': {
    asof: 'November 2026',
    rows: [
      ['Class A: street trees',        'per tree planted',  90, 200, 450],
      ['Class B: pocket forest',       'per m² planted',18,  40,  90],
      ['Class C: reopen and repair a green space','per m² reopened',12,30,70],
      ['Class D: protect what exists', 'per tree registered', 6,  14,  30],
      ['Turning up — crew, van, water bowser', 'per visit', 150, 280, 500]
    ],
    headline: 'A street tree costs twenty times a forest seedling — the pit, the '
      + 'guard and three summers of watering, not the tree.',
    basis: [
      ['Street tree', 'Breaking the pavement, a 1 m³ pit, soil, a guard, a stake and '
        + 'watering through three summers. The sapling is $10–$25 of it.'],
      ['Pocket forest', 'Dense native planting on cleared ground — no pits, no guards, '
        + 'no pavement. That is the whole price difference.'],
      ['Protecting', 'A numbered register with girth and condition, so a tree cannot be '
        + 'removed quietly. Cheapest line, biggest effect on canopy.'],
      ['Season', 'The template’s own window is November to March. A tree planted in '
        + 'May is a tree bought twice.']
    ]
  },

  'tpl-waste-11': {
    asof: 'December 2026',
    rows: [
      ['Single site',               'per site',              120, 280,  620],
      ['Street or block programme', 'per block',             420, 900, 1950],
      ['Sewer or drain baiting',    'per manhole, per cycle',  9,  20,   45],
      ['Turning up — surveyor, bait, boxes and the record', 'per visit', 110, 200, 380]
    ],
    headline: 'The cheap half of this template is not the poison. It is the survey '
      + 'and the bins: every authority that has published on it says the waste is the '
      + 'rat problem, and the bait is what you do after.',
    basis: [
      ['Lebanese source', 'None found. No Lebanese pest-control tariff exists that we '
        + 'could trace. The turning-up line is the council’s own crew and van figure; '
        + 'the treatment bands are built from the method below, not quoted.'],
      ['Why the survey comes first', 'The United States CDC’s rodent manual treats '
        + 'the exterior survey as the primary way to know what you have, and says '
        + 'integrated pest management needs a shift away from control that leans on '
        + 'poisoning and trapping. Milestone 0 is that survey.'],
      ['Why milestone 1 is the waste', 'Toronto’s 2025 city plan puts it plainly: '
        + 'the most effective municipal strategy is the core city services, above all '
        + 'waste management, and control means removing the food, water and shelter. '
        + 'A council that bait-boxes a street and leaves the bins open pays again.'],
      ['Why a block, not a building', 'A 2022 review in Frontiers found that sustained '
        + 'control needs large areas of a town treated together. One building is a '
        + 'Class A job; a run of streets is Class B and cheaper per door.'],
      ['What Paris learnt', 'Paris budgeted about €1.5 million in 2017 on traps '
        + 'around its bins, then moved to sealed bins and away from extermination. '
        + 'Anticoagulant pellets may no longer be scattered loose, so bait sits in '
        + 'boxes — slower, and the reason the per-manhole line is per cycle.'],
      ['What Singapore counts', 'Singapore surveys burrows on a two-month cycle and '
        + 'hands the count to each town council, which is what makes milestone 3 '
        + 'possible. A re-inspection with no first count proves nothing.']
    ]
  },
  'tpl-environment-11': {
    asof: 'December 2026',
    rows: [
      ['Catch, neuter, vaccinate, return', 'per animal',            18,  38,   75],
      ['One dangerous animal',             'each',                  60, 140,  300],
      ['Holding and rehoming',             'per animal, per month', 35,  70,  140],
      ['Turning up — catcher, van, vet on call', 'per visit', 120, 230, 420]
    ],
    headline: 'A neutered and vaccinated dog costs about a fifth of a month in a '
      + 'shelter. Every country that built shelters first ran out of places.',
    basis: [
      ['Lebanese source', 'None found, and there is no Lebanese RSPCA to quote. '
        + 'Law 47/2017 Article 12 still makes the stray plan the council’s duty, '
        + 'carried out directly or through a body the Ministry of Agriculture licenses.'],
      ['Where the per-animal figure comes from', 'An economic case study of the Jaipur '
        + 'programme in India costed sterilising and vaccinating a dog at about '
        + '$10.78, and vaccinating alone at $1.86, in 2016/17 prices. Brought forward '
        + 'and lifted for Lebanese veterinary rates, which are well above Indian ones. '
        + 'It is the closest costed programme we found to this method.'],
      ['Why return, not remove', 'The World Organisation for Animal Health’s own '
        + 'standard on dog population management says mass culling is ineffective and '
        + 'may be counterproductive, and puts the weight on responsible ownership and '
        + 'on programmes that are sustained and evaluated. Milestone 4, the re-count, '
        + 'is that evaluation.'],
      ['Turkey, as the warning', 'Turkey legislated for catch-neuter-vaccinate-return '
        + 'in 2021 and left it to municipalities, which largely could not do it; by '
        + '2024 the law turned to rounding dogs into shelters, against roughly 110,000 '
        + 'places for a population in the millions. Capacity, not law, is what decides.'],
      ['Egypt, as the model that fits', 'Egypt runs a national catch-neuter-vaccinate-'
        + 'release campaign with civil-society organisations rather than municipal '
        + 'shelters, reporting about 121,000 dogs vaccinated and 8,311 sterilised in '
        + '2025. Vaccination scales; surgery does not. That is why the bands differ.'],
      ['Holding is the expensive class', 'Class C is a monthly cost with no end date '
        + 'until the animal is rehomed. A council that chooses it for a settled '
        + 'population rather than for the few that cannot be returned will spend more '
        + 'in six months than Class A costs for the whole street.']
    ]
  },
  'tpl-environment-12': {
    asof: 'December 2026',
    rows: [
      ['Class A: inspect and record',    'per tree inspected',  15,  35,   80],
      ['Class B: cut back what overhangs','per tree pruned',     60, 140,  320],
      ['Class C: take the tree down',    'per tree felled',    180, 420,  950],
      ['Class D: clear what has already come down','per call-out',120,300,700],
      ['Turning up — crew, van, chipper and signs', 'per visit', 180, 330, 600]
    ],
    headline: 'Inspecting costs a twentieth of felling. Most of what is reported as a '
      + 'dangerous tree needs a look and a cut back, not a chainsaw at the base.',
    basis: [
      ['Lebanese source', 'None found. No arborist tariff for Lebanon exists that we '
        + 'could trace, so these bands are built rather than quoted.'],
      ['Turning up', 'Taken from the council’s own crew and van line on templates 5 '
        + 'and 6, plus a chipper and road signs. This is the Lebanese part of the card.'],
      ['Cutting', 'Benchmarked against published contractor guides abroad '
        + '(about $200 to $2,000 a tree, a crane adding several hundred a day) and '
        + 'brought down to Lebanese labour. A starting band for a quote, not a price.'],
      ['Ownership', 'Class A is cheap on purpose. It is the step that decides whether '
        + 'the council pays at all, and skipping it is how a council ends up paying for '
        + 'a private owner’s tree.'],
      ['Season', 'None. Template 6 plants between November and March; a branch about to '
        + 'fall is dealt with in the week it is reported.']
    ]
  },
  'tpl-environment-7': {
    asof: 'November 2026',
    rows: [
      ['Class A: use survey',          'per farm surveyed',      15,   35,   75],
      ['— container collection',  'per container',        0.60, 1.40,    3],
      ['Class B: buffer strips along the watercourse','per metre of bank',5,12,28],
      ['Class C: IPM training',        'per farmer trained',     40,   90,  200],
      ['— demonstration plot',    'per plot',              600, 1400, 3000],
      ['Class D: residue and water monitoring','per sample analysed',60,130,280],
      ['Turning up — two people, a car, sample bottles', 'per visit', 60, 120, 220]
    ],
    headline: 'Residue testing is the most expensive sample in this catalogue. Test '
      + 'few, test well, and test the same places every time.',
    basis: [
      ['Residue samples', 'Multi-residue screens need a specialist laboratory and are four '
        + 'to five times a water chemistry sample.'],
      ['Buffer strips', 'Priced per metre of bank by strip width. Most of the cost is '
        + 'compensating the farmer for the strip, not planting it.'],
      ['Demonstration plot', 'One plot on a real farm, run for a season, with the yield '
        + 'recorded. It is what convinces the next twenty farmers.'],
      ['Containers', 'Triple-rinsed and collected. Cheap per unit, and the only visible '
        + 'proof the survey changed anything.']
    ]
  },

  'tpl-environment-8': {
    asof: 'November 2026',
    rows: [
      ['Class A: litter survey only',  'per 100 m transect round',  80,  180,   400],
      ['Class B: bathing water sampling','per sample analysed',     40,   85,   180],
      ['Class C: clean-up day',        'per day',                  400,  900,  2000],
      ['— shoreline cleared',     'per metre',               1.50, 3.50,     8],
      ['Class D: clean-beach certificate','per beach per year',   2500, 6000, 14000],
      ['Turning up — crew, van, bags and transect kit', 'per visit', 150, 280, 500]
    ],
    headline: 'A clean-up day is cheap and repeats forever. The certificate costs ten '
      + 'of them and is the only one that changes who is responsible.',
    basis: [
      ['Counted, not just cleared', 'Class A produces data on a fixed 100 m transect, so '
        + 'next year’s round means something.'],
      ['Certificate', 'Water quality testing, facilities, signage, an audit and an annual '
        + 'renewal. The renewal is why it changes behaviour.'],
      ['Sampling', 'Laboratory fee separately. A season of weekly testing on one beach is '
        + '$600–$2,500.'],
      ['Source control', 'Included in class C and always cheaper per tonne than cleaning. '
        + 'Also always harder to get agreed.']
    ]
  },

  'tpl-environment-9': {
    asof: 'November 2026',
    rows: [
      ['Class A: fixed monitoring',    'per monitor-month',       250,  600, 1400],
      ['Class B: source apportionment walk','per source point',    25,   55,  120],
      ['Class C: car-free street or day pilot','per closure-day',  600, 1500, 3500],
      ['Class D: school exposure and the school run','per school',1500, 3500, 8000],
      ['Turning up — two people, a car, monitor and mounts', 'per visit', 60, 120, 220]
    ],
    headline: 'A low-cost monitor is affordable. Keeping it calibrated, powered and '
      + 'mounted for a year is what costs.',
    basis: [
      ['Per monitor-month', 'Priced by the month, not by the unit, because the hardware is '
        + 'the small part and the upkeep is the real one.'],
      ['Source walk', 'Generators, bakeries, open burning, idling ranks — recorded by '
        + 'position so a reading can be attributed to something.'],
      ['Closure-day', 'Barriers, signs, stewards and the notices. Cheap for one day, and it '
        + 'produces a before-and-after no model can argue with.'],
      ['Schools', 'The highest-value class and the one with a named beneficiary: measured '
        + 'exposure, a changed drop-off, a moved idling rank.']
    ]
  },

  'tpl-environment-10': {
    asof: 'November 2026',
    rows: [
      ['Class A: emergency post-fire slope treatment','per m² treated',1.20,2.80,6],
      ['Class B: repair existing terraces','per metre of wall rebuilt',35, 75, 160],
      ['Class C: new contour measures','per metre of contour bank',     5,  11,  24],
      ['Class D: close one gully',     'per metre of gully treated',   25,  60, 140],
      ['Turning up — crew, loader, stone and mulch', 'per visit', 250, 450, 800]
    ],
    headline: 'Post-fire treatment is the cheapest per square metre and has the '
      + 'shortest window — it works in the first rains or not at all.',
    basis: [
      ['Post-fire', 'Mulch, log barriers and seeding on a burned slope. Cheap material, '
        + 'heavy labour, and it must be done before the first heavy rain.'],
      ['Terraces', 'Dry stone rebuilt by hand. The most skilled work in this group and '
        + 'priced accordingly, at about $75 a metre of wall.'],
      ['Contour banks', 'Machine-formed on cultivated ground, so a fifth of the price of '
        + 'stone and a fraction of the life.'],
      ['Gully', 'Check dams and reshaping. Expensive per metre, but a gully left open takes '
        + 'the field with it.']
    ]
  }

});
/* ---- PUBLIC LAND ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-publicland-1': {
    asof: 'November 2026',
    rows: [
      ['Soft clearing',             'per metre of route',   3,   8,   18],
      ['Bollard line',              'per metre of route',  35,  75,  160],
      ['Fixed obstacle relocation', 'per obstacle',       150, 400, 1000],
      ['Route rebuild',             'per m²',         25,  50,   95],
      ['Turning up — crew, van, bollards and tools', 'per visit', 150, 280, 500]
    ],
    headline: 'Clearing costs a tenth of bollards and lasts until the next delivery '
      + 'van. The bollards are what make the clearing stick.',
    basis: [
      ['Soft clearing', 'Moving planters, A-boards, parked crates and generator cabinets, '
        + 'and serving notice. Two workers cover 100–250 m a day.'],
      ['Bollards', 'Imported or cast steel at $25–$80 each, set at 1.5 m centres, plus '
        + 'foundations. That spacing is why it is priced per metre of route.'],
      ['Obstacles', 'A pole, a transformer plinth, a step. Each one priced alone because '
        + 'the owner and the permit differ every time.'],
      ['Cross-check', 'Rebuild is the same rate as the roads sidewalk template — same '
        + 'tiles, same kerb, same crew.']
    ]
  },

  'tpl-publicland-2': {
    asof: 'November 2026',
    rows: [
      ['Micro-forest',           'per m²', 18,  40,  90],
      ['Pocket park',            'per m²', 45, 100, 220],
      ['Greened strip',          'per m²', 25,  55, 120],
      ['Shared municipal plot',  'per m²', 12,  28,  65],
      ['Turning up — crew, van, plants and soil', 'per visit', 150, 280, 500]
    ],
    headline: 'A micro-forest is a quarter the price of a pocket park per square '
      + 'metre, because nobody has to be able to sit in it.',
    basis: [
      ['What drives the price', 'Paving, seating, lighting and drainage. A park has all '
        + 'four; a micro-forest has none.'],
      ['Micro-forest', 'Dense native planting, 2–3 seedlings a m², soil '
        + 'preparation and two years of watering.'],
      ['Shared plot', 'Cheapest because the residents do the work. The municipality buys '
        + 'the water, the fence and the agreement.'],
      ['Running cost', 'None of these rates include maintenance. A park with no maintenance '
        + 'line becomes the closed-parks template within two years.']
    ]
  },

  'tpl-publicland-3': {
    asof: 'November 2026',
    rows: [
      ['Desk file',        'per property',      150,  350,  750],
      ['Measured survey',  'per property',      600, 1500, 3500],
      ['Shoreline sweep',  'per km of shoreline',400,  900, 2000],
      ['Removal witness',  'per property',      300,  700, 1600],
      ['Turning up — surveyor, a car, instrument', 'per visit', 60, 120, 220]
    ],
    headline: 'The desk file is cheap and is what a court reads. The measured survey '
      + 'is what it believes.',
    basis: [
      ['Desk file', 'Title, permits, decrees, aerial imagery across years. Two to four '
        + 'professional days a property at $100–$150 a day.'],
      ['Measured survey', 'A licensed surveyor fixing the maritime public domain boundary '
        + 'on the ground. Four times the desk file and the only version that holds up.'],
      ['Sweep', 'Per kilometre, to find the properties worth filing on. Cheaper than filing '
        + 'on all of them.'],
      ['Witness', 'Being present and recording when a removal happens, so the record exists '
        + 'if it is reversed later.']
    ]
  },

  'tpl-publicland-4': {
    asof: 'November 2026',
    rows: [
      ['Record only',       'per building',           400,  900,  2000],
      ['Emergency propping','per building',          3000, 9000, 25000],
      ['Weathering-in',     'per m² of roof and openings',35, 80, 180],
      ['Permit review',     'per permit',             250,  600,  1400],
      ['Turning up — crew, scaffold lorry, props', 'per visit', 400, 700, 1300]
    ],
    headline: 'Propping buys a year. Weathering-in buys a decade for a fraction of '
      + 'the price, and it is the thing nobody funds.',
    basis: [
      ['Record', 'Measured drawing, photographs, condition notes. What survives if the '
        + 'building does not.'],
      ['Propping', 'Scaffold, raking shores, needles. Hired by the month, so the cost keeps '
        + 'running until something permanent happens.'],
      ['Weathering-in', 'Temporary roof, boarded openings, gutters cleared. Priced per '
        + 'm² of roof and openings because that is what stops the water.'],
      ['Permit review', 'Checking a demolition or alteration permit against the record. '
        + 'Cheap, and the only line that prevents a loss instead of recording it.']
    ]
  },

  'tpl-publicland-5': {
    asof: 'November 2026',
    rows: [
      ['Dropped kerb crossing',  'per crossing',      350, 700, 1400],
      ['Ramp at a step',         'per ramp',          400, 900, 2000],
      ['Tactile paving retrofit','per m²',        80, 160,  320],
      ['Accessible route upgrade','per metre of route',40,  85,  170],
      ['Turning up — crew, van, kerbs and tactile units', 'per visit', 150, 280, 500]
    ],
    headline: 'One ramp on its own is worth nothing. The route is the unit — '
      + 'price it per metre, end to end.',
    basis: [
      ['Route, not point', 'A wheelchair needs every metre to work. A $900 ramp that leads '
        + 'to an uncrossable kerb has bought nothing.'],
      ['Tactile paving', 'Imported at $40–$90 a m²; retrofit costs about double '
        + 'supply, because the existing surface has to come up.'],
      ['Crossing', 'Two dropped kerbs, tactile warning, markings. Same rate as the roads '
        + 'crossing-point class — same work.'],
      ['Cross-check', 'Florida DOT pays $430 a m² for tactile paving. Hand-laid in '
        + 'Lebanon is about a third.']
    ]
  },

  'tpl-publicland-6': {
    asof: 'November 2026',
    rows: [
      ['Register build',          'per plot',    40,  90,  200],
      ['Occupation check',        'per plot',    25,  55,  120],
      ['Priority violation file', 'per plot',   300, 700, 1600],
      ['Recovery and reopening',  'per m²', 12,  30,   70],
      ['Turning up — two people, a car, cadastral file', 'per visit', 60, 120, 220]
    ],
    headline: 'Registering a plot costs $90. Recovering one costs thousands. The '
      + 'register is what makes recovery possible at all.',
    basis: [
      ['Register', 'Cadastral reference, boundary, current use, photographs. Half a day a '
        + 'plot including the land registry search.'],
      ['Occupation check', 'A revisit against the register. Cheaper than the build because '
        + 'the research is already done.'],
      ['Violation file', 'The evidence pack a lawyer or a council can act on — and the '
        + 'reason this class is per plot and not per hectare.'],
      ['Recovery', 'Clearing, fencing, surfacing and opening. Priced per m², because '
        + 'that is what the public gets back.']
    ]
  },

  'tpl-publicland-7': {
    asof: 'November 2026',
    rows: [
      ['Open the gate',                 'per park',    300,  800, 2000],
      ['Light refresh and reopen',      'per m²',   8,   20,   45],
      ['Community management agreement','per park',    800, 1800, 4000],
      ['Funded maintenance contract',   'per month',   400, 1000, 2500],
      ['Turning up — crew, van, tools and bins', 'per visit', 150, 280, 500]
    ],
    headline: 'Most closed parks need a key, a bin round and somebody named. The '
      + 'maintenance contract is the only line that keeps it open.',
    basis: [
      ['Open the gate', 'A lock, a bin round, a safety check and published hours. The '
        + 'cheapest class in this group and often the whole answer.'],
      ['Refresh', 'Cut back, repair the surface, replace broken seating and lamps. Priced '
        + 'per m² so two parks can be compared.'],
      ['Agreement', 'A named group, a written scope, a key and an insurance position. It '
        + 'costs professional days, not materials.'],
      ['The monthly line', 'Without it the park closes again. Twelve months at $1,000 costs '
        + 'less than reopening it a second time.']
    ]
  },

  'tpl-publicland-8': {
    asof: 'November 2026',
    rows: [
      ['Reopen an existing toilet',   'per toilet',  1500,  4000,  9000],
      ['Attach to an existing building','per toilet',5000, 12000, 28000],
      ['Standalone unit with a kiosk','per toilet', 15000, 35000, 80000],
      ['Cleaning and opening contract','per month',   400,   900,  2000],
      ['Turning up — crew, van, fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'The building is the cheap part. A toilet with no cleaning contract is '
      + 'shut within a month, every time.',
    basis: [
      ['Reopen', 'Usually water, drainage, a door, fittings and a lock. A fraction of '
        + 'building new, and most towns have a closed one already.'],
      ['Attaching', 'Shares the water, the drain and the walls of a building that is '
        + 'already staffed — which also solves who holds the key.'],
      ['Standalone', 'Needs its own connections, its own structure and its own supervision. '
        + 'The kiosk exists to pay for the last of those.'],
      ['The monthly line', 'Cleaning, consumables and opening hours. Shown separately so no '
        + 'council can approve the build without it.']
    ]
  },

  'tpl-publicland-9': {
    asof: 'November 2026',
    rows: [
      ['Census and map',   'per pitch',    12,  28,   60],
      ['Zone marking',     'per pitch',    25,  55,  120],
      ['Permit scheme',    'per permit',   15,  35,   75],
      ['Relocation with a replacement pitch','per vendor',350, 900, 2200],
      ['Turning up — two people, a car, paint and forms', 'per visit', 60, 120, 220]
    ],
    headline: 'Marking the pitch costs twice what counting it costs, and settles most '
      + 'of the argument.',
    basis: [
      ['Census', 'Position, size, trade, hours, who claims it. Fast work — 30–60 '
        + 'pitches a day for a pair.'],
      ['Marking', 'Paint, a number and a published map. Once the line is on the ground the '
        + 'dispute is about a fact, not an opinion.'],
      ['Permit', 'A card, a register entry and a renewal date. Cheap per permit, and it is '
        + 'what turns a tolerated pitch into a revenue line.'],
      ['Relocation', 'The expensive class, and the only fair one where a vendor is being '
        + 'moved rather than removed.']
    ]
  },

  'tpl-publicland-10': {
    asof: 'November 2026',
    rows: [
      ['Street trees',             'per tree',             90, 200, 450],
      ['Porous surface retrofit',  'per m²',          35,  75, 160],
      ['Rain garden or holding square','per m³ of storage',150, 350, 750],
      ['Channel or stream restoration','per metre of channel',120, 280, 650],
      ['Turning up — crew, loader, trees and soil', 'per visit', 250, 450, 800]
    ],
    headline: 'A tree is the cheapest shade and the slowest to arrive. For water, a '
      + 'rain garden stores a cubic metre for less than half what porous paving does.',
    basis: [
      ['The arithmetic', 'Porous paving holds roughly 0.1 m³ a m², so $75 a '
        + 'm² is about $750 a m³ stored. A rain garden is $350.'],
      ['Street tree', 'Same rate as the urban tree template: pit, guard, stake and three '
        + 'summers of watering. The sapling is the small part.'],
      ['Restoration', 'Reopening a culverted stream carries the most storage per metre and '
        + 'the most objections per metre.'],
      ['Heat and water together', 'Trees answer heat, gardens answer water. A square needs '
        + 'both lines, and councils routinely fund only one.']
    ]
  }

});
/* ---- NGO INITIATIVES ---- */
Object.assign(window.__BS_RATES__, {

  'tpl-ngoinit-1': {
    asof: 'November 2026',
    rows: [
      ['Mobile clinic round',        'per clinic day',   600, 1400, 3000],
      ['Fixed clinic session block', 'per 4-hour session',150, 350,  750],
      ['Chronic medicine desk',      'per patient-month', 12,   28,   60],
      ['Community health worker round','per household visit',4,  9,   20]
    ],
    headline: 'A household visit costs $9. A mobile clinic day costs 150 of them, and '
      + 'reaches the people a visit cannot treat.',
    basis: [
      ['Mobile day', 'Vehicle, fuel, a doctor, a nurse, a dispenser and the drugs carried. '
        + 'The clinician time is roughly half.'],
      ['Chronic desk', 'Priced per patient-month, because hypertension and diabetes are a '
        + 'subscription, not an event.'],
      ['Health worker', 'A trained resident paid above the $15 market day rate, visiting '
        + '8–15 households a day.'],
      ['Lebanese context', 'The survival basket for a family of five was $509 a month in '
        + 'September 2025. Medicines are what gets dropped from it first.']
    ]
  },

  'tpl-ngoinit-2': {
    asof: 'November 2026',
    rows: [
      ['Hot meal run',        'per meal',        1.20, 2.20,  4.00],
      ['Food parcel round',   'per parcel',        25,   45,    80],
      ['Kitchen equipping and food safety','per kitchen',4000,10000,25000],
      ['Shelter-linked delivery contract','per shelter-day',120, 300, 700],
      ['Turning up — crew, van, insulated boxes', 'per visit', 150, 280, 500]
    ],
    headline: 'The standard Lebanese transfer is $145 a month for a family of five '
      + 'against a $509 basket. A meal at $2.20 is the same arithmetic from the other end.',
    basis: [
      ['Lebanese figures', 'WFP and UNHCR raised multipurpose cash from $115 to $145 a '
        + 'month for a family of five; the survival basket reached $509 in September 2025.'],
      ['Meal cost', 'Ingredients are about half. The rest is gas, the cook, transport and '
        + 'the containers.'],
      ['Parcel', 'Dry goods for a family for one to two weeks. Cheaper per calorie than hot '
        + 'meals, useless to anyone with no kitchen.'],
      ['Kitchen upgrade', 'A one-off. Extraction, a cold chain, handwashing and surfaces — '
        + 'the difference between feeding people and an outbreak.']
    ]
  },

  'tpl-ngoinit-3': {
    asof: 'November 2026',
    rows: [
      ['Shelter equipping kit round','per shelter',  250,  550,  1200],
      ['Collective shelter washing and toilet upgrade','per shelter',3000,8000,20000],
      ['Household cash grant round','per family',    145,  200,   350],
      ['Rent top-up',               'per family-month',100, 170,  300],
      ['Turning up — crew, van, kits', 'per visit', 150, 280, 500]
    ],
    headline: '$145 a month for a family of five is the standard Lebanese transfer. '
      + 'The survival basket was $509 in September 2025.',
    basis: [
      ['Why $145 is the floor', 'It is the agreed WFP and UNHCR value, so a grant below it '
        + 'has to be explained. It covers about 28% of the basket.'],
      ['Kit', 'Mattresses, blankets, a stove, basic lighting, a lockable box. Replaced '
        + 'roughly yearly in a collective setting.'],
      ['Washing and toilets', 'The expensive class and the one that decides whether a '
        + 'collective shelter is habitable through a winter.'],
      ['Rent top-up', 'Per family-month. Cheaper than any shelter build, and it stops the '
        + 'eviction that creates the next caseload.']
    ]
  },

  'tpl-ngoinit-4': {
    asof: 'November 2026',
    rows: [
      ['Zone assessment and register','per building surveyed',  8,   18,   40],
      ['Debris and glass clearance',  'per m³ of debris',  10,   22,   48],
      ['Weatherproofing repair',      'per housing unit',      400,  900, 2000],
      ['Minor structural repair, engineer-signed','per housing unit',1500,3500,8000],
      ['Turning up — crew, lorry, skips', 'per visit', 250, 450, 800]
    ],
    headline: 'Weatherproofing a unit costs a quarter of a structural repair and is '
      + 'what gets a family through the winter.',
    basis: [
      ['Assessment', 'Per building surveyed, not per zone, so a dense block is not paid the '
        + 'same as a scattered hamlet.'],
      ['Debris', 'Same clearing and haulage economics as the waste templates — the '
        + 'lorry and the tipping fee, not the shovel.'],
      ['Weatherproofing', 'Glazing, doors, roof sheets, a sealed envelope. Fast, cheap and '
        + 'the measure with the shortest useful window.'],
      ['Engineer-signed', 'Structural work must carry a named engineer’s signature. '
        + 'That signature is a real part of the cost and is why the class is separate.']
    ]
  },

  'tpl-ngoinit-5': {
    asof: 'November 2026',
    rows: [
      ['Remedial and exam tutoring term','per learner-term',   60,  130,   280],
      ['One-room class',                 'per class-term',   2500, 6000, 14000],
      ['School meal round',              'per meal',         0.80, 1.60,  3.00],
      ['Back-to-school kit round',       'per learner',        25,   50,   100]
    ],
    headline: 'A school meal is $1.60. A term of tutoring is 80 meals, and both are '
      + 'usually needed by the same child.',
    basis: [
      ['Tutoring', 'A term of small-group sessions. Teacher time is nearly all of it, at '
        + 'Lebanese teaching rates.'],
      ['One-room class', 'A teacher, a room, materials and a term, for 15–25 learners '
        + '— about $300 a learner, cheaper than tutoring them individually.'],
      ['Meal', 'Cheaper than a community kitchen meal because it is bulk, scheduled and '
        + 'cooked in one place.'],
      ['Kit', 'Bag, books, stationery, shoes. A one-off, and routinely the thing that '
        + 'decides whether a child is sent at all.']
    ]
  },

  'tpl-ngoinit-6': {
    asof: 'November 2026',
    rows: [
      ['Solar and battery for a clinic','per kWp',       1300, 1800, 2600],
      ['Solar pumping for water',       'per kWp',       1300, 1800, 2600],
      ['Solar for a school or shelter', 'per kWp',       1200, 1700, 2400],
      ['Fuel bridge with metering','per litre, metered hours',0.90,1.20,1.70],
      ['Turning up — crew, van, mounting and cabling', 'per visit', 150, 280, 500]
    ],
    headline: 'A real Lebanese quote: $1,097 a kWp at 310 kWp. At clinic scale expect '
      + '$1,800. A fuel bridge costs that every few months, forever.',
    basis: [
      ['Real Lebanese rate', 'Green Essence Lebanon, Bhamdoun, 14 November 2026: $1,097 a '
        + 'kWp ex-VAT at 310 kWp, storage $178 a kWh.'],
      ['Small is dearer', 'A 10 kWp clinic array carries the same design, mounting and '
        + 'commissioning as a 300 kWp one, spread over a thirtieth of the plant.'],
      ['Clinics cost most', 'Cold chain and night load mean more storage per kWp than a '
        + 'school, which mostly runs in daylight.'],
      ['Fuel bridge', 'Metered against hours run, never against a claim. Cheap this month '
        + 'and the most expensive line in the template over three years.']
    ]
  },

  'tpl-ngoinit-7': {
    asof: 'November 2026',
    rows: [
      ['Door-to-door collection round','per household-month',2.00, 3.60,  6.50],
      ['Sorting at source campaign',   'per household',         9,   18,    35],
      ['Sorting point and recyclables sale','per tonne sorted',25,   45,    90],
      ['Illegal dump clearance and closure','per site',      2500, 6000, 14000],
      ['Turning up — crew, lorry, bins', 'per visit', 250, 450, 800]
    ],
    headline: 'Same rates as the municipal templates, because it is the same lorry '
      + 'and the same wage. An NGO round is not cheaper, it is just funded.',
    basis: [
      ['Deliberately identical', 'Matched to the waste templates on purpose, so a council '
        + 'can compare an NGO bid with its own contractor on the same line.'],
      ['Lebanese chain', 'Collection to disposal runs $120–$175 a tonne in Lebanon. '
        + '$3.60 a household a month works out at about $31 a tonne collected.'],
      ['Sorting point', 'Sale of recyclables offsets part of it, but never all. Show the '
        + 'sale as income, not as a lower cost.'],
      ['Handover', 'An NGO round that ends with no municipal contract rebuilds the same '
        + 'dump eighteen months later.']
    ]
  },

  'tpl-ngoinit-8': {
    asof: 'November 2026',
    rows: [
      ['Spring or source protection','per source',      2500, 6000, 14000],
      ['Water point rehabilitation', 'per water point', 1500, 3500,  8000],
      ['Latrine and shower block',   'per cubicle',      900, 2000,  4500],
      ['Household water treatment and hygiene','per household',18, 38, 80],
      ['Turning up — crew, van, fittings', 'per visit', 150, 280, 500]
    ],
    headline: 'Protecting the spring costs about what three cubicles cost, and it '
      + 'protects everyone downstream of it.',
    basis: [
      ['Source protection', 'Fencing, a spring box, drainage away from the eye, and keeping '
        + 'livestock out. Cheap civil work with the widest reach in this template.'],
      ['Water point', 'Tapstands, a hard standing, drainage and a working valve. Most '
        + 'failures are drainage, not the tap.'],
      ['Per cubicle', 'The only fair unit. A block of four and a block of twelve are not '
        + 'comparable on any other basis.'],
      ['Household round', 'Filter or chlorine, soap and a demonstration. Cheapest per person '
        + 'and the first thing to stop when funding ends.']
    ]
  },

  'tpl-ngoinit-9': {
    asof: 'November 2026',
    rows: [
      ['Civil documentation desk','per case',  40,  90, 200],
      ['Residency and legal stay counselling','per case',35, 80, 180],
      ['Housing, land and property desk','per case',90, 200, 450],
      ['Labour rights and wage claims desk','per case',70, 160, 350]
    ],
    headline: 'A birth registration case costs $90 and decides whether a child exists '
      + 'on paper for the rest of their life.',
    basis: [
      ['Per case', 'Intake, file, representation and follow-up. Caseworker and lawyer time '
        + 'is nearly the whole cost.'],
      ['Why property costs more', 'Housing, land and property cases need documents from '
        + 'registries that may be closed, destroyed or in another country.'],
      ['Lebanese fees', 'A lawyer or senior caseworker day is $100–$200. A $200 case '
        + 'is one to two days spread over months.'],
      ['Cheapest in the catalogue', 'Measured against what it prevents — statelessness, '
        + 'eviction, unpaid wages — nothing here is close.']
    ]
  },

  'tpl-ngoinit-10': {
    asof: 'November 2026',
    rows: [
      ['Municipal task round',       'per worker-day',  18,  26,   40],
      ['Skilled crew round',         'per worker-day',  30,  45,   70],
      ['Savings group formation',    'per group',      600,1400, 3000],
      ['Micro-enterprise start grant','per enterprise',400, 900, 2000]
    ],
    headline: 'Cash-for-work pays above the $15 market day rate on purpose. Below it, '
      + 'you are competing with the jobs people already have.',
    basis: [
      ['Lebanese wage', 'ILO, February 2025: $15 a day average, construction $13–$17. '
        + 'A cash-for-work rate of $26 is deliberately above that.'],
      ['What it buys', 'The same municipal work the roads, waste and public land templates '
        + 'price — clearing, planting, painting, surveying.'],
      ['Skilled crew', 'Masons, electricians, plumbers. Roughly 70% more a day, and the '
        + 'only way the work outlasts the programme.'],
      ['Grants', 'Per enterprise, with the business plan and two follow-ups included. '
        + 'Without the follow-ups it is a one-off payment, not a livelihood.']
    ]
  }

});
