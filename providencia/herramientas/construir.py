# Correr desde esta carpeta despues de cambiar cualquier archivo de la app: python3 construir.py
# Actualiza sw.js para que los equipos reciban la version nueva.
import hashlib,json,os
d='..'
fs=sorted(os.path.relpath(os.path.join(r,f),d) for r,_,x in os.walk(d) for f in x if 'herramientas' not in r and f not in('sw.js','LEEME.md','index.html'))
fs=[f for f in fs if not f.startswith('herramientas')]
h=hashlib.sha256(b''.join(open(os.path.join(d,f),'rb').read() for f in fs+['index.html'])).hexdigest()[:10]
open(d+'/sw.js','w').write(open('sw.tpl.js').read().replace('__V__',h).replace('__F__',json.dumps(['./']+fs)))
print('version',h,'con',len(fs),'archivos')
