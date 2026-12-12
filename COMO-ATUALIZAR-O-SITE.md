# Como atualizar o site

O site tem 6 páginas. Cada uma é uma pasta com um `index.html`:

| Página | Pasta | Onde ficam os dados |
|---|---|---|
| Início | `/` (raiz) | no próprio `index.html` |
| Calendário de corridas | `calendario/` | `calendario/dados/AAAA-MM.json` (um arquivo por mês) |
| Próximas corridas | `proximas-corridas/` | `proximas-corridas/dados.json` |
| Patrocínio | `patrocinio/` | no próprio `index.html` |
| Conteúdo | `conteudo/` | no próprio `index.html` |
| Redes e contato | `redes/` | no próprio `index.html` (número sempre com fonte e data) |

As cores e fontes das páginas internas ficam em `assets/site.css`.
Onde aparecer `[PREENCHER]`, o dado é seu: troque pelo real ou apague o bloco.

## Calendário: um mês novo
1. Copie `calendario/dados/2027-01.json` com o nome do mês novo, por exemplo `2027-02.json`.
2. Troque `"mes"`, `"titulo"` e as provas. Cada prova tem:
   - `nome`, `data` (formato `2027-02-14`), `cidade`, `distancias`
   - `organizadora`: o nome da organizadora com fonte, ou `null` enquanto não souber
   - `inscricao`: o link **direto** da inscrição oficial
   - `conferido_em`: a data em que você conferiu (formato `2026-12-11`)
   - `observacao` (opcional)
3. Provas sem link direto vão em `"a_confirmar"`, com o campo `motivo`.
4. Em `calendario/dados/indice.json`, acrescente o mês em `"meses"` e troque `"atual"`.
5. O mês antigo continua acessível em `calendario/?mes=2027-01`.

### Rascunho e publicado
- `"status": "rascunho"`: aparece tudo, com o aviso "organizadora a identificar".
- `"status": "publicado"`: a página **esconde sozinha** toda prova com `"organizadora": null`.
  É a sua regra: prova sem organizadora não entra.

## Próximas corridas
Só entra prova que você decidir mostrar. Dentro de `"provas"` em `proximas-corridas/dados.json`:
```json
{ "nome": "Nome oficial da prova", "data": "2027-03-07", "cidade": "Cidade/UF",
  "distancia": "21 km", "link": "https://site-oficial-da-prova" }
```
Lista vazia mostra "Em breve".

## Ver o site no seu computador antes de publicar
As páginas leem arquivos `.json`, então abrir o `index.html` com dois cliques não mostra as provas. No Terminal do Mac:
```bash
cd caminho/para/eujoaomarcosbomfim
python3 -m http.server 8000
```
Depois abra `http://localhost:8000` no navegador. Para parar, aperte `Ctrl + C` no Terminal.
