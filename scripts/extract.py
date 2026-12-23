"""Lê a planilha .xlsx e gera um JSON com os dados que o site usa.
Uso: python scripts/extract.py planilha.xlsx saida.json
Se algo essencial faltar, o script falha com uma mensagem clara (e o site anterior continua no ar)."""
import json, sys, datetime
import openpyxl

src, dst = sys.argv[1], sys.argv[2]
wb = openpyxl.load_workbook(src)  # fórmulas ficam como texto; só lemos os campos preenchidos à mão

def sheet(name, required=True):
    if name in wb.sheetnames:
        return wb[name]
    if required:
        sys.exit(f'Aba "{name}" não encontrada na planilha. Abas existentes: {wb.sheetnames}')
    return None

D, T, P, I = sheet('Despesas'), sheet('Tabelas'), sheet('Todos os Passeios'), sheet('Itinerário')
A = sheet('Acerto de Contas', required=False)

def iso(v):
    return v.strftime('%Y-%m-%d') if hasattr(v, 'strftime') else None

out = {}
out['rates'] = [{'cur': T.cell(r, 2).value, 'rate': T.cell(r, 3).value} for r in range(3, 7)]
out['methods'] = [T.cell(r, 5).value for r in range(3, 6)]
if not all(x['cur'] and x['rate'] for x in out['rates']):
    sys.exit('Aba Tabelas: moedas/cotações (B3:C6) incompletas.')

secs = [('Hospedagem', 5, 12), ('Transporte', 16, 25), ('Atividades e Passeios', 29, 38), ('Alimentação', 42, 47), ('Outros', 51, 60)]
ex = []
for cat, a, b in secs:
    for r in range(a, b + 1):
        name = D.cell(r, 2).value
        if not name:
            continue
        if not D.cell(r, 5).value and any(w in name.lower() for w in ['genebra', 'suíça', 'atenas', 'santorini']):
            continue
        ex.append(dict(cat=cat, name=name.strip().replace('Commmo', 'Como').replace('Commo', 'Como').replace('Senna', 'Sena'),
                       qty=D.cell(r, 4).value or 0, unit=D.cell(r, 5).value or 0, cur=D.cell(r, 6).value or 'Real',
                       method=D.cell(r, 10).value or '', paid=D.cell(r, 11).value is True, obs=D.cell(r, 12).value or ''))
if len(ex) < 5:
    sys.exit('Aba Despesas parece fora do formato esperado (poucos itens lidos).')
out['expenses'] = ex

city_by_fill = {'FFCC4125': 'Roma', 'FFF1C232': 'Florença'}
city_by_name = {'Lago de Commo': 'Milão', 'Lago de Como': 'Milão', 'Jantar Rio Senna': 'Paris', 'Jantar Rio Sena': 'Paris', 'Torre Eiffel': 'Paris', 'Museu do Louvre': 'Paris'}
ps, seen = [], set()
for r in range(3, 18):
    n = P.cell(r, 1).value
    if not n or n in seen:
        continue
    seen.add(n)
    city = city_by_name.get(n) or city_by_fill.get(P.cell(r, 1).fill.fgColor.rgb, '')
    if n.startswith('Catedral'):
        city = 'Florença'
    if n.startswith('Sintra'):
        city = 'Lisboa'
    if n.startswith('Lago'):
        city = 'Milão'
    ps.append(dict(name=n.replace('Commo', 'Como').replace('Senna', 'Sena'), city=city, qty=P.cell(r, 3).value or 0,
                   unit=P.cell(r, 4).value or 0, cur=P.cell(r, 5).value or 'Euro', method=P.cell(r, 9).value or '',
                   paid=P.cell(r, 10).value is True, obs=P.cell(r, 11).value or ''))
out['passeios'] = ps

ac = {'people': ['Matheus', 'Tatiane', 'Francisco', 'Vera'], 'casal': [1, 1, 2, 2], 'couples': ['Matheus & Tatiane', 'Francisco & Vera'],
      'rules': [{'name': 'Todos (4 pessoas)', 'w': [1, 1, 1, 1]}], 'ledger': [], 'monthStart': '2026-07-01'}
if A is not None:
    ac['people'] = [A[f'{c}5'].value for c in 'KLMN']
    ac['casal'] = [A[f'{c}6'].value for c in 'KLMN']
    ac['couples'] = [A['K7'].value, A['K8'].value]
    ac['rules'] = [dict(name=A[f'J{r}'].value, w=[A[f'{c}{r}'].value or 0 for c in 'KLMN']) for r in range(11, 20)]
    if not all(ac['people']) or not all(ac['couples']):
        sys.exit('Aba Acerto de Contas fora do formato esperado (nomes em K5:N5 e K7:K8).')
    ac['monthStart'] = iso(A['C31'].value) or '2026-07-01'
    for r in range(52, 252):
        if A[f'C{r}'].value is None and A[f'G{r}'].value is None:
            continue
        ac['ledger'].append(dict(date=iso(A[f'B{r}'].value), desc=A[f'C{r}'].value or '', cat=A[f'D{r}'].value or '',
                                 payer=A[f'E{r}'].value or '', cur=A[f'F{r}'].value or 'Real', val=A[f'G{r}'].value or 0,
                                 split=A[f'J{r}'].value or '', obs=A[f'Q{r}'].value or '',
                                 parc=A[f'K{r}'].value or 1, first=iso(A[f'L{r}'].value)))
out['acerto'] = ac
out['base'] = iso(I['H4'].value) or '2027-05-06'
out['updated'] = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
json.dump(out, open(dst, 'w'), ensure_ascii=False)
print(f'OK: {len(ex)} despesas, {len(ps)} passeios, {len(ac["ledger"])} lançamentos')
