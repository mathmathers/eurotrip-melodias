# Eurotrip Melo & Dias – site automático

O site é regenerado a partir da planilha do Google Drive a cada hora (e quando você clicar em **Run workflow**).

## Como ativar (uma vez só)
1. Crie um repositório no GitHub (ex.: `eurotrip-melodias`) e suba todo o conteúdo desta pasta (incluindo `.github/`).
2. **Settings → Pages → Source: GitHub Actions**.
3. Na planilha do Drive: **Compartilhar → Acesso geral → "Qualquer pessoa com o link" (Leitor)**.
4. **Actions → "Atualizar site da viagem" → Run workflow**. Em ~1 min o endereço aparece em Settings → Pages.

## Atenção
- Pages gratuito exige repositório **público**: o código do site fica visível. Os valores da planilha só chegam ao HTML publicado, mas esse HTML é público para quem tiver o link.
- Não mude a posição das células do "Acerto de Contas" (nomes K5:N8, regras J11:O19, lançamentos linhas 52–251, mês inicial C31) nem os nomes das abas. Se mudar, o build falha com mensagem clara e o site anterior continua no ar.
- Para outra planilha, defina a variável `SHEET_ID` em Settings → Variables.
- Se o repositório ficar 60 dias sem atividade o GitHub pausa o agendamento; é só reativar em Actions.
