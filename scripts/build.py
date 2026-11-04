"""Junta o modelo do site (src/) com os dados da planilha e gera o HTML final.
Uso: python scripts/build.py dados.json dist/index.html"""
import sys, os, json
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
rd = lambda n: open(os.path.join(root, n), encoding='utf-8').read()
data = open(sys.argv[1], encoding='utf-8').read()
json.loads(data)  # valida
html = rd('head.html') + rd('body1.html') + '<script>\nconst DATA=' + data + ';\n' + rd('content.js') + '\n' + rd('content2.js') + '\n' + rd('content3.js') + '\n' + rd('app.js') + '\n</script>\n</body></html>\n'
tok = os.environ.get('SYNC_TOKEN', '').strip()
if tok:
    html = html.replace("const BUILT='__SYNC_TOKEN__'", "const BUILT='" + tok.replace("'", '') + "'")
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[2])), exist_ok=True)
open(sys.argv[2], 'w', encoding='utf-8').write(html)
print('Gerado', sys.argv[2], len(html), 'bytes')
