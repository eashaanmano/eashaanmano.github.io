"""Optional: bake data/now.json into index.html's static Now list (what visitors without JavaScript see).
The page refreshes the list from data/now.json on load either way."""
import json, html, re, pathlib
from datetime import datetime
root = pathlib.Path(__file__).resolve().parents[2]
page = root / 'index.html'
now = json.loads((root / 'data' / 'now.json').read_text(encoding='utf8'))
panels = {'raftkv', 'ledgerflow', 'orderbook', 'tinyinfer', 'proctor', 'hireflo'}
esc = lambda t: html.escape(str(t), quote=True)
def short(iso):
    d = datetime.fromisoformat(iso[:10]); return f"{d.day} {d.strftime('%b')}"
def li(e):
    t = ''
    if e.get('title'):
        slug = e['title'].lower()
        t = (f'<a class="nc-t" href="#{slug}">{esc(e["title"])}</a> ' if slug in panels else f'<b class="nc-t">{esc(e["title"])}</b> ')
    tag = now['tags'].get(e['tag'], e['tag'])
    return f'<li><p class="nc-meta"><span class="nc-tag">{esc(tag)}</span><time datetime="{e["date"]}">{short(e["date"])}</time></p><p class="nc-text">{t}{esc(e["text"])}</p></li>'
s = page.read_text(encoding='utf8')
items = now['items']
s = re.sub(r'(<ol class="nc-list" id="now-list">)(.*?)(</ol>)', lambda m: m.group(1) + '\n        ' + '\n        '.join(li(e) for e in items[:4]) + '\n      ' + m.group(3), s, count=1, flags=re.S)
s = re.sub(r'(<ol class="nc-list" id="now-older">)(.*?)(</ol>)', lambda m: m.group(1) + '\n          ' + '\n          '.join(li(e) for e in items[4:16]) + '\n        ' + m.group(3), s, count=1, flags=re.S)
s = re.sub(r'(<p class="nc-upd" id="now-upd">)Updated [^<]*(</p>)', lambda m: m.group(1) + 'Updated ' + short(items[0]['date']) + m.group(2), s, count=1)
page.write_text(s, encoding='utf8')
print('baked', len(items), 'entries')
