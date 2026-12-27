import base64,json,re
from pathlib import Path
html=Path("index.html").read_text()
css='\n'.join(Path(f).read_text() for f in re.findall('href="([^"]+css)"',html))
html=re.sub('<link [^>]+>','',html)
mods={}
def visit(f):
 if f in mods:return
 src=Path(f).read_text()
 deps=re.findall(r"""(?:from\s*|import\s*)["']\./([^"']+\.js)["']""",src)
 for d in deps:src=src.replace('./'+d,'coh/'+d)
 mods[f]='data:text/javascript;base64,'+base64.b64encode(src.encode()).decode()
 for d in deps:visit(d)
visit('main.js')
html=html.replace('</head>','<style>'+css+'</style></head>').replace('<script type="module" src="/main.js"></script>','<script type="importmap">'+json.dumps(dict(imports={'coh/'+k:v for k,v in mods.items()}))+'</script><script type="module">import "coh/main.js"</script>')
Path('Mainkan.html').write_text(html)
