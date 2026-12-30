/* Builds bs4-bids.js — who bid on what, who won, and what has been
   photographed since. Run once; the output is committed and never
   recomputed at render time.

   Everything here is anchored to something the record already says:
     · dates come from the request's OWN report date (tl.start), never
       from a hash of the id — that is what made waitDays indefensible;
     · the winner is ALWAYS the firm the record already names, so this
       file can never contradict a request's own page;
     · the winning bid IS the request's goal, because the council raises
       exactly what it agreed to pay;
     · the losing bidders are real organisations out of D.leads, filtered
       to ones tagged for that kind of work and plausibly near it.

   Usage:  node scripts/make-bids.mjs          (writes bs4-bids.js)
           node scripts/make-bids.mjs --dry    (prints, writes nothing)
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ---------- inputs, straight out of the files the app itself loads ------- */
function grabAssign(){
  const s = read('bs4-assign.js');
  return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
}
function grabTplMeta(){
  const s = read('bs4-tplmeta.js');
  const a = JSON.parse(s.slice(s.indexOf('['), s.lastIndexOf(']') + 1));
  return Object.fromEntries(a.map(m => [m.id, m]));
}
function grabData(){
  const s = read('v6.html');
  const k = 'window.__BS_DATA__ = ';
  const i = s.indexOf(k);
  if(i < 0) throw new Error('__BS_DATA__ not found in v6.html');
  const start = s.indexOf('{', i);
  /* Walk the braces rather than regex it: the blob is ~1MB of nested JSON
     with braces inside strings, so a lazy match truncates it. */
  let d = 0, inStr = false, esc = false, end = -1;
  for(let j = start; j < s.length; j++){
    const c = s[j];
    if(inStr){
      if(esc) esc = false;
      else if(c === '\\') esc = true;
      else if(c === '"') inStr = false;
      continue;
    }
    if(c === '"') inStr = true;
    else if(c === '{') d++;
    else if(c === '}'){ d--; if(d === 0){ end = j; break; } }
  }
  if(end < 0) throw new Error('could not find the end of __BS_DATA__');
  return JSON.parse(s.slice(start, end + 1));
}

const ASSIGN = grabAssign();
const TMETA  = grabTplMeta();
const D      = grabData();

/* Routes are decided at load by seedRoutes(), not stored in __BS_DATA__, so
   they alone are frozen in scripts/bids-routes.json. Everything else —
   status, price, place, the named firm — is read from v6.html, because the
   running app mutates status as the demo is clicked and we must never bake
   one person's demo state into a committed file. */
const FROZEN = JSON.parse(read('scripts/bids-routes.json'));
const ROUTE_OF = FROZEN.route;

/* seedRoutes() also INVENTS a firm where the record has none but the org
   reads like one. Replicated so this file says what the app shows. */
const CO_RX = /(\bco\.|\bltd\b|\bl\.l\.c|\bllc\b|\bs\.a\.r\.l|\bsarl\b|\binc\b|\bgroup\b|\bcontracting\b|\bengineers\b|\bsons\b)/i;
function firmOf(p){
  if(p.expert && p.expert.n) return p.expert.n;
  if(CO_RX.test(p.org || '')) return p.org;
  return null;
}

const BYID = Object.fromEntries(D.projects.map(p => [p.id, p]));
for(const id of Object.keys(ROUTE_OF)){
  if(!BYID[id]){
    console.error(`STOP: request #${id} is in the frozen route list but not in v6.html. Re-dump.`);
    process.exit(1);
  }
}

/* ---------- a seeded shuffle, so a re-run reproduces this file ----------- */
/* Seeded on the request id. This is NOT the waitDays sin: nothing here is
   read at render time, and no displayed FACT is a hash. It only decides
   which of several equally true orderings we happened to write down. */
function rng(seed){
  let x = 0;
  for(const ch of String(seed) + 'bids') x = (x * 31 + ch.charCodeAt(0)) & 0x7fffffff;
  return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; };
}

/* ---------- dates: real report date in, real-looking dates out ---------- */
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function parseDay(s){
  if(!s) return null;
  const m = String(s).match(/(\d{1,2})\s+([A-Z][a-z]{2})/);
  if(!m) return null;
  const mi = MON.indexOf(m[2]);
  if(mi < 0) return null;
  return Date.UTC(2026, mi, +m[1]);
}
function fmtDay(ms){
  const d = new Date(ms);
  return d.getUTCDate() + ' ' + MON[d.getUTCMonth()];
}
const DAY = 86400000;

/* ---------- who could plausibly have bid --------------------------------- */
/* Tagged for this kind of work, and close enough to have turned up. Never a
   sponsor, a business body or an embassy: those tags are not contractors. */
const NOT_A_CONTRACTOR = ['orgbiz', 'sponsorngo', 'embassies'];
/* A request's own type counts as well as its template's trade, exactly as
   firmsFor() in v6.html does — the two rules have to stay identical or the
   council would be offered firms the bidding never would. Request 4 is the
   case: type Electricity, template filed under ngoinit, so on the template
   alone the only possible bidders for a clinic generator were charities. */
const TYPE_TRADE = {
  'Electricity':'electricity', 'Waste Collection':'waste', 'Water':'water',
  'Public Land & Pavements':'publicland', 'Environment':'environment',
  'Roads & Traffic':'roads', 'Sewage':'sewage', 'NGOs & Initiatives':'ngoinit'
};
/* The raw records still carry the OLD eight types — request 4 says "Health"
   when the work is a clinic generator — and v6.html translates them at load
   with TY_OLD and TY_FIX. Lift both maps out of v6.html rather than copying
   them here, so they cannot drift; everything else in this file is read from
   v6.html for the same reason. */
function liftObject(name){
  const src = read('v6.html'), i = src.indexOf('var ' + name + ' = {');
  if(i < 0) throw new Error('STOP: ' + name + ' not found in v6.html. Re-dump.');
  let d = 0, st = src.indexOf('{', i);
  for(let j = st; j < src.length; j++){
    if(src[j] === '{') d++;
    else if(src[j] === '}' && --d === 0) return new Function('return ' + src.slice(st, j + 1))();
  }
  throw new Error('STOP: ' + name + ' never closes.');
}
const TY_OLD = liftObject('TY_OLD'), TY_FIX = liftObject('TY_FIX');
/* The four regional water establishments each serve more than the one
   governorate they are based in. Lifted, not copied, like the maps above. */
const SERVES = liftObject('SERVES');
const servesGov = (l, gov) => (SERVES[l.n] || []).includes(gov);
function typesOf(p){
  if(p.real) return p.ty ? [p.ty] : [];
  return TY_FIX[p.id] || TY_OLD[p.ty] || (p.ty ? [p.ty] : []);
}
function bidderPool(group, gov, exclude, p){
  const gs = [group].concat(typesOf(p).map(n => TYPE_TRADE[n]))
    .filter((g, i, a) => g && a.indexOf(g) === i);
  return D.leads.filter(l => {
    if(!l.tags || !gs.some(g => l.tags.includes(g))) return false;
    if(l.tags.every(t => NOT_A_CONTRACTOR.includes(t))) return false;
    if(l.n === exclude) return false;
    /* HIS CALL, 30 Dec: a firm may take work in any governorate, so the
       council's shortlist no longer filters on place at all. WHO ACTUALLY
       BOTHERED TO BID is a different question, and distance still answers
       it: a firm on the ground, one that works nationally, one whose
       establishment covers this governorate, or one with no base recorded
       (which under the same call counts as working anywhere). A Beirut
       jobbing contractor does not chase a $3,000 park tidy in Akkar, and
       pretending otherwise would flatten the "only bid" cases that make
       the data worth having.
       So this pool is a SUBSET of firmsFor(), never a different set —
       every bidder is a firm the council could itself have picked. */
    return !l.g || l.g === gov || l.g === 'beirut' || servesGov(l, gov);
  });
}

/* ---------- build ------------------------------------------------------- */
const JOBS = D.projects.filter(p => ROUTE_OF[p.id]).map(p => ({ ...p, route: ROUTE_OF[p.id], firm: firmOf(p) }));
const OUT = {};
const notes = [];

for(const p of JOBS){
  const tplId = ASSIGN[p.id];
  const meta  = (tplId && tplId !== 'none') ? TMETA[tplId] : null;
  const group = meta ? meta.g : null;
  const ms    = (meta && meta.ms) ? meta.ms.length : 0;
  const rnd   = rng(p.id);
  const rec   = {};

  /* --- the bidding, only where the council actually competed it --------- */
  if(p.route === 'bids'){
    if(p.st === 'proposed' || !p.firm){
      /* Not certified and not priced, so bidding has not opened. Saying
         nothing is the honest record; the page reads "not open yet". */
      notes.push(`#${p.id} ${p.loc}: route is bids but still ${p.st} — no bidding yet`);
    } else {
      const opened = parseDay(p.tl && p.tl.start);
      if(opened == null){ notes.push(`#${p.id}: no readable report date, skipped`); continue; }
      /* Bidding has to fit inside the job's OWN window. Placed in the first
         third of the stretch from the report to the target date, and made to
         close at least a fortnight before that target \u2014 a council cannot
         still be reading bids in the week the work is due. Where the target
         is not a date we can read ("Nov (before rains)", "ongoing"), fall
         back to a fixed window counted from the report. */
      const target = parseDay(p.tl && p.tl.target);
      let openAt, closeAt;
      if(target && target > opened){
        const span = target - opened;
        openAt  = opened + Math.max(10 * DAY, Math.round(span * 0.12));
        const run = (rnd() < .5 ? 14 : 21) * DAY;
        closeAt = Math.min(openAt + run, target - 14 * DAY);
        if(closeAt <= openAt){            /* a very short job: halve the window */
          openAt  = opened + Math.round(span * 0.08);
          closeAt = Math.max(openAt + 7 * DAY, target - 10 * DAY);
        }
      } else {
        openAt  = opened + Math.round(18 + rnd() * 24) * DAY;
        closeAt = openAt + (rnd() < .5 ? 14 : 21) * DAY;
      }

      const pool = bidderPool(group, p.g, p.firm, p);
      /* How many others bothered. Not a dice roll: a bigger job draws more
         firms, and a thin local pool caps it however big the job is. A
         $3,000 park tidy in Akkar genuinely may draw one bid, and that is
         what makes "only bid" a true reason rather than a decoration. */
      const pull = Math.max(0, Math.min(4, Math.round((p.goal || 0) / 8000)));
      const want = Math.max(0, Math.min(pool.length, pull + (rnd() < .4 ? 1 : 0) - (rnd() < .3 ? 1 : 0)));
      const others = pool.slice().sort(() => rnd() - .5).slice(0, want);

      const win = p.goal;                       /* the goal IS the agreed price */
      const runDays = Math.max(1, Math.round((closeAt - openAt) / DAY));
      const inWindow = () => fmtDay(openAt + Math.max(1, Math.round(1 + rnd() * (runDays - 1))) * DAY);
      const bids = [{ org: p.firm, usd: win, when: inWindow(), won: true }];
      let anyCheaper = false;
      for(const o of others){
        /* Spread around the agreed price. A quarter of them come in UNDER
           it and still lose — otherwise "why you lost" only ever teaches
           "bid less", which is not how this is decided. */
        const under = rnd() < .28;
        const swing = .06 + rnd() * .17;
        const usd = Math.round(win * (under ? 1 - swing : 1 + swing) / 10) * 10;
        if(under) anyCheaper = true;
        bids.push({ org: o.n, usd, when: inWindow() });
      }
      bids.sort((a, b) => a.usd - b.usd);

      rec.opened = fmtDay(openAt);
      rec.closes = fmtDay(closeAt);
      rec.bids   = bids;
      rec.won    = p.firm;
      rec.why    = others.length === 0 ? 'only bid' : anyCheaper ? 'experience' : 'lowest';
    }
  } else {
    /* route 'named' — handed straight to a firm, no competition. Recorded
       so the contractor's own pages can still show the job and its proof,
       and so win rate is never computed over work nobody bid for. */
    rec.direct = true;
    rec.won    = p.firm || null;
  }

  /* --- what has been photographed, for "what do I shoot to get paid" ---- */
  /* Tied to the status the record already carries, never invented past it. */
  if(ms){
    let done = 0;
    if(p.st === 'progress')      done = Math.max(1, Math.round(ms * (0.35 + rnd() * 0.3)));
    else if(p.st === 'fixed')    done = ms;
    else if(p.st === 'complete') done = ms;
    rec.msTotal = ms;
    rec.ms = Array.from({ length: done }, (_, i) => i);
    if(done){
      /* Work starts after bidding closed (or after the report, where there
         was no bidding) and the evidence is spread across the run to the
         target date, so no photograph is dated before the job was awarded
         or after it was due. */
      const from = (rec.closes ? parseDay(rec.closes) : null)
        || parseDay(p.tl && p.tl.start) || Date.UTC(2026, 0, 1);
      const to = parseDay(p.tl && p.tl.target);
      const run = (to && to > from) ? (to - from) : done * 18 * DAY;
      rec.msWhen = rec.ms.map(i =>
        fmtDay(from + Math.round(run * ((i + 1) / (done + 1)))));
    }
    rec.retention = (p.st === 'complete') ? 'released' : 'held';
  }
  /* Nothing is marked stopped. Every request that has a firm carries its
     own schedule label, and all fourteen say "On track", "Service current"
     or "Delivered on time"; three more say funding is behind, which is not
     the same as work abandoned. Inventing a stopped job would put this
     file in direct conflict with that request's own page. So the
     contractor's Stopped list stays empty and says why. */
  rec.stopped = null;
  OUT[p.id] = rec;
}

/* ---------- check, before anything is written ---------------------------- */
/* A generated file nobody checks is a file that quietly lies. These are the
   promises the header makes; if one breaks, nothing is written. */
const LEADNAMES = new Set(D.leads.map(l => l.n));
const fail = [];
for(const [id, r] of Object.entries(OUT)){
  const p = BYID[id];
  if(!r.bids) continue;
  const w = r.bids.filter(b => b.won);
  if(w.length !== 1) fail.push(`#${id}: ${w.length} winning bids, want exactly 1`);
  if(w[0] && w[0].org !== r.won) fail.push(`#${id}: winning bid is ${w[0].org}, record says ${r.won}`);
  if(w[0] && w[0].usd !== p.goal) fail.push(`#${id}: winning bid $${w[0].usd} != the goal $${p.goal}`);
  const lo = Math.min(...r.bids.map(b => b.usd));
  if(r.why === 'lowest' && w[0] && w[0].usd !== lo)
    fail.push(`#${id}: says "lowest" but ${lo} beats the winner's ${w[0].usd}`);
  if(r.why === 'experience' && w[0] && w[0].usd === lo)
    fail.push(`#${id}: says "experience" but the winner was cheapest anyway`);
  if(r.why === 'only bid' && r.bids.length !== 1)
    fail.push(`#${id}: says "only bid" but there are ${r.bids.length}`);
  const seen = new Set();
  for(const b of r.bids){
    if(seen.has(b.org)) fail.push(`#${id}: ${b.org} bid twice`);
    seen.add(b.org);
    /* The WINNER's name comes from the request itself, and some requests
       name a firm that has no entry in the network list (Laceco Architects & Engineers,
       Yelloblue, Libanconsult AGM are
       named on records but are not organisations in D.leads). That is the
       record's business, not this file's, so the winner is taken as given.
       Every LOSER, though, must be a real organisation, or this file would
       be inventing companies. */
    if(!b.won && !LEADNAMES.has(b.org))
      fail.push(`#${id}: loser ${b.org} is not an organisation in the record`);
  }
  const tgt = parseDay(p.tl && p.tl.target);
  if(r.closes && tgt && parseDay(r.closes) > tgt - 13 * DAY)
    fail.push(`#${id}: bidding closes ${r.closes}, too close to the target ${p.tl.target}`);
  if(r.opened && r.closes && parseDay(r.opened) >= parseDay(r.closes))
    fail.push(`#${id}: bidding closes before it opens`);
  for(const b of (r.bids || [])){
    const w = parseDay(b.when);
    if(w != null && (w < parseDay(r.opened) || w > parseDay(r.closes)))
      fail.push(`#${id}: ${b.org} bid on ${b.when}, outside ${r.opened}\u2013${r.closes}`);
  }
  for(const d of (r.msWhen || [])){
    if(tgt && parseDay(d) > tgt) fail.push(`#${id}: evidence dated ${d}, after the target ${p.tl.target}`);
  }
  if(r.ms && r.msTotal && r.ms.length > r.msTotal)
    fail.push(`#${id}: ${r.ms.length} milestones evidenced of ${r.msTotal}`);
}
if(fail.length){
  console.error('NOT WRITTEN \u2014 ' + fail.length + ' check(s) failed:');
  fail.forEach(f => console.error('  ' + f));
  process.exit(1);
}

/* ---------- write -------------------------------------------------------- */
const header = `/* bs4-bids.js — who bid, who won, and what has been evidenced since.
   GENERATED by scripts/make-bids.mjs on ${new Date().toISOString().slice(0, 10)}. Do not hand-edit:
   re-run the script instead, so every figure keeps its anchor.

   The bidding is demo data. The requests underneath it are not — their
   dates, places, photographs and descriptions come from Baladi Map, and
   every page that reads this file says so in its own footnote.

   Anchors, so nothing here can drift from the rest of the app:
     · the winner is always the firm the request itself names;
     · the winning bid is always the request's own goal;
     · the losing bidders are real organisations from D.leads, tagged for
       that work and in that governorate or national;
     · every date is counted forward from the request's real report date.

   Covers ${Object.keys(OUT).length} requests: those a council competed ('bids')
   and those it handed straight to a firm ('named'). Work done by a
   council's own crew never appears here. */
window.__BS_BIDS__ = `;

const body = JSON.stringify(OUT, null, 1) + ';\n';
if(process.argv.includes('--dry')){
  console.log(header + body);
} else {
  fs.writeFileSync(path.join(ROOT, 'bs4-bids.js'), header + body);
}

/* ---------- report ------------------------------------------------------- */
const comp = Object.entries(OUT).filter(([, r]) => r.bids);
const tot  = comp.reduce((n, [, r]) => n + r.bids.length, 0);
console.error(`requests covered     ${Object.keys(OUT).length}`);
console.error(`  competed (bids)    ${comp.length}`);
console.error(`  handed over        ${Object.values(OUT).filter(r => r.direct).length}`);
console.error(`bids written         ${tot}  (${comp.length ? (tot / comp.length).toFixed(1) : 0} a job)`);
console.error(`why: ` + JSON.stringify(comp.reduce((a, [, r]) => (a[r.why] = (a[r.why] || 0) + 1, a), {})));
if(notes.length) console.error('\nleft out:\n  ' + notes.join('\n  '));
