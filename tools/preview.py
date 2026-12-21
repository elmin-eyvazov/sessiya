"""Build an offline study copy with no cloud credentials or authentication."""
from pathlib import Path
import json,re
p=Path('index.html').read_text('utf8')
catalog=json.loads(Path('data/catalog.json').read_text('utf8'))['banks']
bundle={}
for m in catalog:
 if m.get('hidden'):continue
 qs=json.loads(Path('data/banks/'+m['id']+'.json').read_text('utf8'))['qs']
 assert len(qs)==m['count']
 for q in qs:
  assert q['q'].strip()
  if m['type']=='mc':assert 0<=q['a']<len(q['o'])
 bundle[m['id']]=qs
p=re.sub(r'const FB_CONFIG=\{.*?\};','const FB_CONFIG=null;',p,flags=re.S)
p=re.sub(r'<link [^>]*?(?:fonts\.googleapis|manifest.webmanifest|icons/)[^>]*>','',p)
def js(x):return json.dumps(x,ensure_ascii=False).replace('</','<\\/')
p=p.replace('const Cat={','const bundled='+js(bundle)+';const Cat={')
p=p.replace('async loadStatic(){','async loadStatic(){this.staticMetas='+js([dict(m,src='static') for m in catalog if not m.get('hidden')])+';return;')
p=p.replace('async loadPack(){','async loadPack(){this.pack=bundled;return bundled;')
p=p.replace('async loadQs(meta){','async loadQs(meta){if(bundled[meta.id])return bundled[meta.id];')
p=p.replace('setTimeout(()=>this.prefetch(),8000);','')
p=p.replace('href="t/"','href="#catalog"').replace('href="app/sessiya.apk"','href="https://elmin-eyvazov.github.io/sessiya/app/sessiya.apk"')
p=p.replace('</header>','</header><div class="note" style="margin-bottom:12px" id="localLabel"></div>').replace("document.documentElement.lang=LANG;", "document.documentElement.lang=LANG;$('localLabel').textContent=label(13)+' · ' + ({az:'Bulud sinxronizasiyası yoxdur',ru:'Без облачной синхронизации',en:'Cloud sync is off'})[LANG];")
Path('../Sessiya-Preview.html').write_text(p,'utf8')
print(len(bundle),sum(map(len,bundle.values())))

