# -*- coding: utf-8 -*-
import io, re, html, datetime

src = io.open('/Users/kabermroue/Projects/manara/TODO.md', encoding='utf-8').read()
lines = src.split('\n')

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', t)
    t = re.sub(r'~~(.+?)~~', r'<del>\1</del>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<!\*)\*([^*\n]+)\*(?!\*)', r'<em>\1</em>', t)
    return t

out, i = [], 0
while i < len(lines):
    L = lines[i]
    if re.match(r'^\s*$', L):
        i += 1; continue
    if L.startswith('---') and set(L.strip()) == {'-'}:
        out.append('<hr>'); i += 1; continue
    m = re.match(r'^(#{1,6})\s+(.*)$', L)
    if m:
        n = len(m.group(1))
        # the file's own H1 would sit directly under the page header's title
        if n == 1:
            i += 1; continue
        out.append('<h%d id="s%d">%s</h%d>' % (n, len(out), inline(m.group(2)), n))
        i += 1; continue
    # table
    if L.lstrip().startswith('|') and i + 1 < len(lines) and re.match(r'^\s*\|[\s|:-]+\|\s*$', lines[i+1]):
        def cells(r): return [c.strip() for c in r.strip().strip('|').split('|')]
        head = cells(L); i += 2
        body = []
        while i < len(lines) and lines[i].lstrip().startswith('|'):
            body.append(cells(lines[i])); i += 1
        t = ['<div class="tw"><table><thead><tr>' +
             ''.join('<th>%s</th>' % inline(c) for c in head) + '</tr></thead><tbody>']
        for r in body:
            done = any('✅' in c for c in r)
            t.append('<tr class="%s">' % ('done' if done else '') +
                     ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>')
        t.append('</tbody></table></div>')
        out.append(''.join(t)); continue
    # a '|' line that is not a table header: emit it as a row-less paragraph
    # rather than spinning. (This is what hung the first run.)
    if L.lstrip().startswith('|'):
        out.append('<p>%s</p>' % inline(L.strip().strip('|')))
        i += 1; continue
    # paragraph
    buf = []
    while i < len(lines) and lines[i].strip() and not lines[i].lstrip().startswith('|') \
            and not lines[i].startswith('#') and not (lines[i].startswith('---') and set(lines[i].strip()) == {'-'}):
        buf.append(lines[i].strip()); i += 1
    if buf: out.append('<p>%s</p>' % inline(' '.join(buf)))

body = '\n'.join(out)
total = len(re.findall(r'<tr class="">', body))
done  = len(re.findall(r'<tr class="done">', body))

page = u'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Manara to-do</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap">
<style>
:root{
  --paper:#FBFAF8; --ink:#16211F; --dim:#55615E; --faint:#8C9794;
  --rule:#E2E0DA; --rule2:#EFEDE8; --card:#fff;
  --accent:#0F6E63; --accent-soft:#E6F0EE; --done:#9AA5A2;
}
@media (prefers-color-scheme:dark){ :root:not([data-theme="light"]){
  --paper:#121816; --ink:#E8EDEB; --dim:#A3AFAC; --faint:#73807C;
  --rule:#27322F; --rule2:#1D2插固; --card:#18201E;
  --accent:#5FBFAF; --accent-soft:#1B2E2A; --done:#5E6B67; }}
:root[data-theme="dark"]{
  --paper:#121816; --ink:#E8EDEB; --dim:#A3AFAC; --faint:#73807C;
  --rule:#27322F; --rule2:#1D2522; --card:#18201E;
  --accent:#5FBFAF; --accent-soft:#1B2E2A; --done:#5E6B67; }
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);
  font:400 16px/1.6 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  -webkit-font-smoothing:antialiased}
.wrap{max-width:1180px;margin:0 auto;padding:56px 28px 120px}
header{border-bottom:1px solid var(--rule);padding-bottom:22px;margin-bottom:8px}
.kick{font:600 11px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;
  text-transform:uppercase;color:var(--accent);margin:0 0 12px}
h1{font:400 clamp(30px,5vw,46px)/1.1 Newsreader,Georgia,serif;margin:0 0 10px;
  text-wrap:balance;letter-spacing:-.01em}
.count{font:400 14px/1.5 Inter,sans-serif;color:var(--dim);margin:0}
.sub{font:400 15px/1.6 Inter,sans-serif;color:var(--dim);margin:0 0 10px;max-width:60ch}
.count b{font-variant-numeric:tabular-nums;color:var(--ink)}
h2{font:400 clamp(21px,3vw,27px)/1.25 Newsreader,Georgia,serif;
  margin:54px 0 4px;padding-top:22px;border-top:1px solid var(--rule);
  text-wrap:balance}
h2:first-of-type{border-top:0}
h3{font:600 12px/1.4 "IBM Plex Mono",monospace;letter-spacing:.1em;
  text-transform:uppercase;color:var(--faint);margin:30px 0 2px}
p{margin:12px 0;color:var(--dim);max-width:72ch}
hr{border:0;border-top:1px solid var(--rule);margin:34px 0}
code{font:400 .88em/1 "IBM Plex Mono",monospace;background:var(--rule2);
  padding:2px 5px;border-radius:4px;color:var(--ink)}
a{color:var(--accent)}
.tw{overflow-x:auto;margin:18px 0 6px;
  border:1px solid var(--rule);border-radius:10px;background:var(--card)}
table{border-collapse:collapse;width:100%;font-size:14.5px}
th{font:600 10.5px/1.4 "IBM Plex Mono",monospace;letter-spacing:.1em;
  text-transform:uppercase;color:var(--faint);text-align:left;
  padding:13px 16px;border-bottom:1px solid var(--rule);white-space:nowrap}
td{padding:15px 16px;border-top:1px solid var(--rule2);
  vertical-align:top;color:var(--dim);line-height:1.62}
tbody tr:first-child td{border-top:0}
td:first-child{font:600 13px/1.5 "IBM Plex Mono",monospace;color:var(--ink);
  white-space:nowrap;width:1%;font-variant-numeric:tabular-nums}
td:nth-child(2){color:var(--ink);min-width:200px}
tr.done td{color:var(--done)}
tr.done td:first-child,tr.done td:nth-child(2){color:var(--done)}
tr.done strong{font-weight:500}
del{text-decoration-color:var(--done);opacity:.85}
strong{color:var(--ink);font-weight:600}
tr.done strong{color:var(--done)}
.foot{margin-top:60px;padding-top:20px;border-top:1px solid var(--rule);
  font:400 12.5px/1.6 "IBM Plex Mono",monospace;color:var(--faint)}
</style></head><body><div class="wrap">
<header>
<p class="kick">Manara &middot; BaladiSolve</p>
<h1>What is left to build</h1>
<p class="count"><b>''' + str(total) + u'''</b> open &middot; <b>''' + str(done) + u'''</b> done</p>
</header>
''' + body + u'''
<p class="foot">Generated from TODO.md on ''' + datetime.date.today().strftime('%d %B %Y') + u'''. Edit the markdown, not this page.</p>
</div></body></html>'''
page = page.replace(u'#1D2\u63d2\u56fa', u'#1D2522')
io.open('/Users/kabermroue/Projects/manara/TODO.html','w',encoding='utf-8').write(page)
print('open:', total, ' done:', done)
