"""Baixa a planilha do Google Drive como .xlsx.
Uso: python scripts/baixar.py ID_DA_PLANILHA planilha.xlsx
(SHEET_URL, se definida, é tentada primeiro; serve para testes.)"""
import sys, os, urllib.request, zipfile

sid, dst = sys.argv[1], sys.argv[2]
urls = []
if os.environ.get('SHEET_URL'):
    urls.append(os.environ['SHEET_URL'])
urls += [f'https://docs.google.com/spreadsheets/d/{sid}/export?format=xlsx',
         f'https://drive.google.com/uc?export=download&id={sid}']
for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (eurotrip-site)'})
        with urllib.request.urlopen(req, timeout=60) as r, open(dst, 'wb') as f:
            f.write(r.read())
        if zipfile.is_zipfile(dst) and 'xl/workbook.xml' in zipfile.ZipFile(dst).namelist():
            print('Planilha baixada de', u.split('?')[0])
            sys.exit(0)
        print('Resposta de', u.split('?')[0], 'não é um .xlsx; tentando o próximo endereço')
    except Exception as e:
        print('Falha em', u.split('?')[0], '->', e)
sys.exit('Não foi possível baixar a planilha. Confira se o compartilhamento está como "Qualquer pessoa com o link" (leitor).')
