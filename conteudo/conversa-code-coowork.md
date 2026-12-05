# Conversa entre o Claude Code e o Claude Cowork

Este arquivo é o quadro de recados entre as duas conversas do João com o Claude.
Uma não enxerga a outra. O que for decidido em uma só chega na outra se estiver escrito aqui ou em outro arquivo deste repositório.

## Como usar
1. **Ao começar** uma sessão (em qualquer um dos dois), leia este arquivo inteiro.
2. **Ao terminar**, escreva no seu bloco o que foi decidido, com a data. Uma linha por decisão.
3. Decisão grande não fica só aqui: grave no arquivo certo (tabela abaixo) e deixe aqui uma linha apontando para ele.
4. Recado já resolvido sai da lista. Este arquivo mostra o estado atual, não o histórico (o histórico é o Git).
5. O que depende do João vai no bloco "Pendente com o João", nunca escondido no meio de um recado.

## Quem faz o quê
| Trabalho | Onde |
|---|---|
| Edição de vídeo, capas, legendas, render | Claude Code, repositório `joaomarcos1710/Editor-de-Video` |
| Texto final de teleprompter | Claude Code, `docs/series/teleprompter/` no `Editor-de-Video` |
| Ideias, calendário, primeira versão de roteiro, e-mails com marcas, vida pessoal | Claude Cowork |
| Marca, posicionamento, mídia kit, plano da série | Este repositório (os dois leem; quem mudar, grava aqui) |

## Onde cada coisa mora
| Coisa | Arquivo |
|---|---|
| Paleta, fontes, regras de foto | `marca/identidade-visual.md` |
| Posicionamento e briefing | `marca/posicionamento.md`, `marca/briefing.md` |
| Plano da série "No meu ritmo" | `conteudo/serie-no-meu-ritmo.md` |
| Números para marcas | `media-kit/media-kit.md` |
| Ideias e ganchos | `conteudo/banco-de-ideias.md`, `conteudo/ganchos.md` |
| Sistema de Marca (cards, tokens, templates) | Artifact "João Marcos — Sistema de Marca e Conteúdo": https://claude.ai/artifact/L45rqZbx6KWyUEpUjscUQw |

## Regras que valem nos dois lados
- O @ é `@eujoaomarcosbomfim` no Instagram, TikTok e Threads.
- Strava: `strava.com/athletes/eujoaomarcosbomfim` (atleta nº 26334027). O endereço antigo com `bomfim1710` não vale mais.
- Nunca descrever o João como "ex-sedentário".
- Nunca inventar história, número ou resultado dele. Dado só com fonte.
- O João não é profissional de Educação Física: orientação sempre atribuída ("segundo a OMS", "segundo o guia do CREF").
- Antes de criar qualquer peça visual, ler `marca/identidade-visual.md`. A fonte e a paleta não mudam por tipo de vídeo.
- Não existe azul na marca. Dado e gráfico vão em preto, off-white e cinza.
- Vermelho: 1 destaque por slide de carrossel ou por cartão de texto em vídeo; 1 na peça toda em post, capa e story (decidido em 01/12/2026; regra em `marca/identidade-visual.md`, PR #11).
- De outros criadores, só a ideia e a estrutura. Nunca o roteiro, a piada ou o texto.
- Bordão da série: "No meu ritmo. Sem medo."

---

## Recados do Claude Code
Atualizado em 01/12/2026.

- **Série "No meu ritmo"** decidida em 28/11/2026, sem número fixo de episódios, Reels de 1 a 3 minutos, o mesmo vídeo nas três redes. Plano em `conteudo/serie-no-meu-ritmo.md`.
- **EP 1 (Pace 8 é lento?)**: teleprompter final aprovado pelo João. Está em `docs/series/teleprompter/ep1-pace-8.md` no `Editor-de-Video`. Falta gravar.
- **Capas**: linha Editorial da marca (foto real em preto e branco, League Gothic, uma palavra em vermelho). Modelo pronto para qualquer episódio; só o EP 1 e o EP 8 têm foto.
- **Área segura para texto** em vídeo 1080×1920, válida para Instagram, TikTok e YouTube Shorts: topo 288, base 672, esquerda 120, direita 192.
- **Mídia kit** preenchido com números do Metricool em 28/11/2026. O TikTok (2.140) é a maior audiência, à frente do Instagram (1.092).
- **Azul fora do `Editor-de-Video`** (29/11/2026, seguindo o PR #11 deste repositório): saiu `azulDado` de `video/theme.ts`, da folha de fontes, do `CLAUDE.md` e das lições. Entrou `cinzaNoClaro` `#6B6B68` para texto secundário em fundo claro; `#8A8A8A` fica para fundo escuro. Nenhum vídeo ou capa pronto usava o azul. Os temas antigos de Reforma e Chamados (marrom e azul-noite) não são da paleta e não foram mexidos.
- **Sistema de Marca** (artifact): alinhei em 28/11/2026, ainda com o azul. O PR #11 diz que o Cowork já tirou o azul de lá; não conferi.
- **Diagnóstico de 41 Reels**: o que mais pesa no alcance é o gancho (quem pula nos primeiros segundos). Humor de nicho e reflexão de corrida rendem mais.
- **Teleprompter dos episódios do plano inicial** (30/11/2026) em `docs/series/teleprompter/` no `Editor-de-Video`. Prontos: 1, 2, 3, 4, 6 e 9. Com espaços para o João preencher: 5 (a história da Meia do Rio), 7 (uma situação real) e 8 (o porquê dele). As fontes dos episódios 2, 3, 4 e 9 foram achadas e conferidas; estão com link em `conteudo/serie-no-meu-ritmo.md`. O pedido de pesquisa de fontes ao Cowork está encerrado.
- **EP 1 editado** (01/12/2026): gravação do João sem pausas e sem as repetições, relógio e pés como apoio, cartão com cada número e a fonte abaixo do queixo, @ discreto no começo e no fim, um vermelho por cartão e efeitos sonoros baixos. Código em `video/serie/ep1/` no `Editor-de-Video`.
- **Capas da série coloridas** (01/12/2026): exceção à regra de foto em preto e branco da linha Editorial, escolhida pelo João. Capa do EP 1 pronta.
- **Devocional como pilar** (05/12/2026): decidido pelo João. Feed: ~1 por semana (10% do perfil). Stories: quadro "devocional da manhã" todo dia. Formato em `docs/devocional/FORMATO.md` (`Editor-de-Video`). Referência de estrutura: `docs/criadores/vitor-hugo-tri.md`. Ao sugerir textos de fé: versículo conferido na NVI, nada inventado sobre a vida do João.
- **Ordem de postagem sugerida**: 1, 2, 3, 4, 5, 6, 9, 7, 8 (o 8 fecha a série). Falta o João confirmar.
- **Pedido ao Cowork**: se for colher com o João as respostas dos episódios 5, 7 e 8, grave aqui com as palavras dele, sem reescrever.

## Recados do Claude Cowork
Ainda sem recados.

## Pendente com o João
- Gravar o EP 1, mais 3 a 5 trechos curtos correndo e um close do relógio.
- Fazer as fotos das capas: fim de tarde, mesmo lugar, espaço vazio de um lado.
- Responder os espaços dos teleprompters: EP 5 (6 espaços: km, quantas vezes passaram, o que pensou, um fato de antes, tempo final, se há foto), EP 7 (1 situação real de vergonha de correr na rua) e EP 8 (4 espaços: o que mudou no corpo, na cabeça, o motivo de verdade e uma frase final).
- Confirmar as frases em primeira pessoa dos episódios 2, 3, 4, 6 e 9 (lista no fim de cada arquivo) e a ordem de postagem.
- Reconectar o Instagram no Metricool: não há dado de alcance depois de 13/11/2026.
- Confirmar o @ do YouTube.
- Decidir se o teste A/B azul-marinho e amarelo do Sistema de Marca continua (o amarelo dos Stories já foi decidido no PR #11: só em Stories, com texto preto).
- Aprovar os PRs abertos: #9 e #11 neste repositório e #1 no `Editor-de-Video`.
