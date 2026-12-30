/* place-orgs.mjs — give a map pin to organisations that fix things and have none.

   HIS CALL, 30 Dec: "find their location from their website/insta account. if
   they dont have location then they are nationwide."

   Every one of these already states a place in its own record. This turns that
   sentence into a point, by the method in the project's notes: one named lookup
   per place, accepted only if the result lands in the governorate the record
   already claims. An organisation whose place is a whole region or the country
   is not geocoded at all — it is flagged nationwide, which is what it is.

   Run: node scripts/place-orgs.mjs          (dry, prints what it would do)
        node scripts/place-orgs.mjs --write  (edits v6.html and index.html)  */
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* The place each record already names, reduced to what a gazetteer can find.
   null = the record names a region or the country, so there is no point to put. */
const PLACE = {
  'Green Essence Lebanon': null,
  'SWIM Initiative': null,
  'Ahmoudhassan496': 'Tripoli',
  'Jbs.community': 'Hazmieh',
  'Greentrack.lb': 'Majdlaya',
  'Mandrglobalservices': 'Gherfine',
  'Save Beirut Heritage': 'Gemmayze, Beirut',
  'Mohamad.alomar1': 'Tripoli',
  'Tajrouba.leb': 'Tripoli',
  'Sohamneimneh': 'Beirut',
  'Manateq_ (Dr. Youssef Touq)': 'Bsharri',
  'Kabeela.community': 'Lassa',
  'Électricité de Jbeil (EDJ)': 'Jbeil',
  'Green Glass Recycling Initiative Lebanon (GGRIL)': 'Sarafand',
  'Lebanon Waste Management': 'Beirut',
  'Recycle Beirut': 'Beirut',
  'Nadeera': null,
  'Green Mount Recycling': null,
  'Solidarités International Lebanon': null,
  'Difaf': null,
  'CatalyticAction': null,
  'The Chain Effect': 'Beirut',
  'Dictaphone Group': 'Beirut',
  'Beirut Green Project': 'Beirut',
  'Beirut Madinati': 'Beirut',
  'Zawarib': 'Beirut',
  'Green Community NGO': null,
  "Riders' Rights": 'Beirut',
  'SUEZ Lebanon (Degrémont)': 'Tripoli',
  'Oxfam Lebanon': null,
  'MARCH Lebanon': 'Tripoli',
  'Nation Station': 'Geitawi, Beirut'
};
/* What Nominatim's own words must contain for the governorate the record
   claims. A hit that does not match is refused rather than nudged. */
const GOVWORD = {
  beirut:['Beirut'], mtlebanon:['Mount Lebanon'], keserwan:['Keserwan','Jbeil','Byblos'],
  north:['North','Tripoli','Zgharta','Bsharri','Koura','Batroun'], akkar:['Akkar'],
  bekaa:['Beqaa','Bekaa','Zahle'], baalbek:['Baalbek','Hermel'],
  south:['South','Sidon','Tyre','Saida','Sour','Zahrani'], nabatieh:['Nabatieh','Nabatiyeh']
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function lookup(q){
  /* accept-language=en, or the answer comes back in Arabic and the
     governorate check below compares English words to محافظة الشمال. */
  const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=3' +
    '&countrycodes=lb&addressdetails=1&accept-language=en&q=' +
    encodeURIComponent(q + ', Lebanon');
  const r = await fetch(url, { headers:{ 'User-Agent':'civic-map-placement/1.0' } });
  if(!r.ok) throw new Error(q + ': HTTP ' + r.status);
  return r.json();
}

const src = read('v6.html');
const i = src.indexOf('window.__BS_DATA__ = ');
let st = src.indexOf('{', i), d = 0, inS = false, esc = false, end = 0;
for(let j = st; j < src.length; j++){
  const c = src[j];
  if(inS){ if(esc) esc = false; else if(c === '\\') esc = true; else if(c === '"') inS = false; continue; }
  if(c === '"') inS = true; else if(c === '{') d++;
  else if(c === '}' && --d === 0){ end = j; break; }
}
const D = JSON.parse(src.slice(st, end + 1));
const leadOf = n => D.leads.find(l => l.n === n);

const pins = [], nationwide = [], refused = [];
for(const [name, q] of Object.entries(PLACE)){
  const l = leadOf(name);
  if(!l){ refused.push(name + ': not on the register'); continue; }
  if(!q){ nationwide.push(name); continue; }
  let hits;
  try { hits = await lookup(q); } catch(e){ refused.push(name + ': ' + e.message); await sleep(1100); continue; }
  const words = GOVWORD[l.g] || [];
  /* Trust the structured governorate when Nominatim gives one; fall back to
     the display name. Either way the record's own claim has to be met. */
  const ok = hits.find(h => words.some(w =>
    ((h.address && h.address.state) || h.display_name || '').includes(w)));
  if(!ok) refused.push(name + ': "' + q + '" did not land in ' + l.g +
    (hits[0] ? ' (got ' + hits[0].display_name.slice(0, 60) + ')' : ' (no hit)'));
  else pins.push({ n:name, lat:+(+ok.lat).toFixed(5), lon:+(+ok.lon).toFixed(5), g:l.g });
  await sleep(1100);   /* Nominatim asks for one request a second. */
}

console.log('\nPINNED ' + pins.length);
pins.forEach(p => console.log('  ' + p.n.padEnd(48) + p.lat + ', ' + p.lon + '  ' + p.g));
console.log('\nNATIONWIDE ' + nationwide.length + '  (record names a region or the country)');
nationwide.forEach(n => console.log('  ' + n));
console.log('\nREFUSED ' + refused.length);
refused.forEach(n => console.log('  ' + n));

if(process.argv.includes('--write')){
  for(const f of ['v6.html', 'index.html']){
    let s = read(f), n = 0;
    const anchor = '"experts":[';
    if(!s.includes(anchor)){ console.log(f + ': no experts list, skipped'); continue; }
    const add = pins.filter(p => !s.includes('{"n":"' + p.n + '","lat"'));
    s = s.replace(anchor, anchor + add.map(p =>
      JSON.stringify({ n:p.n, lat:p.lat, lon:p.lon, g:p.g })).join(',') + (add.length ? ',' : ''));
    n += add.length;
    for(const name of nationwide){
      const key = '{"n":' + JSON.stringify(name) + ',"tags":';
      const at = s.indexOf(key);
      if(at < 0) continue;
      const close = s.indexOf('}', at);
      if(s.slice(at, close).includes('"nat"')) continue;
      s = s.slice(0, close) + ',"nat":1' + s.slice(close);
      n++;
    }
    fs.writeFileSync(path.join(ROOT, f), s);
    console.log(f + ': ' + n + ' records changed');
  }
}
