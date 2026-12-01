# Sistema de carrossel

Sistema de carrossel do Instagram **@eujoaomarcosbomfim** (João Marcos · atleta amador de corrida · CORRIDA • DISCIPLINA • FÉ). Três modelos, uma identidade: **Texto**, **Editorial** e **Apresentação**. Conteúdo antes da estética: um carrossel tem que sair em até 15 minutos.

Formato: **1080 × 1350 px (4:5)**. Cores: brand kit "Bomfim" (Canva) com o preto oficial **#0E0E0E**. Fontes: só **League Gothic** (títulos e números) e **Hanken Grotesk** (todo o resto), ambas do Google Fonts. Tokens na tabela no fim desta página.

> ⚠️ Esta proposta usa a paleta do Canva. A paleta de [identidade-visual.md](../identidade-visual.md) (#0B0B0C, #F4F4F1, #E63329, sem azul desde 29/11/2026) é a oficial. Os três modelos desta pasta ainda precisam ser migrados para ela.

## Regras que valem para os 3 modelos

1. **No máximo 7 slides.** Capa + até 5 de conteúdo + 1 de fechamento.
2. **2 a 3 linhas por slide.** Se não cabe, divide em dois slides ou corta.
3. **Uma palavra-chave por slide, no máximo duas.** Destaque só com a caixa de seleção (Texto) ou com o vermelho do número (Editorial).
4. **Passo a passo em vez de teoria.** Cada slide de conteúdo é uma ação ou um momento real.
5. **Pelo menos 1 prova real:** print do Garmin/Strava, foto ou frame de vídeo seu. Nada de banco de imagem ou arte de IA.
6. **Último slide = CTA de salvar ou mandar.** "Salva para o próximo longão" ou "Manda para quem vai correr a primeira meia". Nunca "comenta SIM".
7. **Nunca invente número.** Sem dado real, escreva [PREENCHER] e só poste depois de preencher.
8. Proibido: serifada, itálico decorativo, letra cursiva, roxo, verde neon, degradê, objeto 3D, brilho, emoji como ícone.

## Moldura comum (cabeçalho e rodapé)

- **Cabeçalho** a `topo` 80px: à esquerda `@eujoaomarcosbomfim`, à direita o nome da série (ex.: `DIÁRIO DE UM CORREDOR`). Estilo `meta`, cor `muted` (no Editorial, `sobre-foto` a 80%).
- **Rodapé** a `margem` 88px do fim: à esquerda `CORRIDA • DISCIPLINA • FÉ`, à direita `ARRASTA 1/5`. No último slide o contador vira o ícone de salvar em `accent`.
- O rodapé é pequeno de propósito: orienta, não compete com a frase.

## Modelo 1 · Texto

Para lista de aprendizados, erros e passo a passo curto. Base: fundo `slide-bg` **ou** `creme` (escolha um por carrossel).

- Frase em `headline` (Hanken 700, 76px), cor `ink`, alinhada à esquerda, centralizada na altura.
- **Caixa de seleção**: a palavra-chave fica dentro de um retângulo `highlight` com contorno 2px `accent`, cantos `selecao` e duas alças quadradas de 14px em `accent` (superior esquerda e inferior direita). Parece um texto selecionado no editor.
- Corpo opcional em `corpo` (38px), até 3 linhas.
- Capa pode trazer o `rotulo` acima da frase.

## Modelo 2 · Editorial (passo a passo com foto)

Para "como foi", bastidor de prova e treino com etapas. Base: **foto real em preto e branco** na metade de cima e **painel sólido `ink`** na metade de baixo.

- Painel: `numero` (League Gothic 240px) em `accent`, `titulo-display` em `sobre-foto`, uma linha de `corpo` em `sobre-foto`.
- **Vermelho nunca sobre a foto.** Sobre foto, só branco com `overlay` (garante ≥ 5,4:1 mesmo no trecho mais claro).
- Capa: foto inteira com `overlay`, `rotulo` em caixinha branca e `titulo-display` em branco no terço de baixo.

## Modelo 3 · Apresentação

Para "Quem é João Marcos?", post fixado de origem e destaque SOBRE. Base: **uma foto sua de corpo inteiro ou meio corpo**.

- Título em `titulo-display` no topo, branco sobre `overlay`.
- 4 a 6 **anotações** em `anotacao` (Hanken 600, 30px, branco) com setas finas de 2px. Cada anotação é um fato real e curto: "meia maratona do Rio · 06/06/2026", "CrossFit e musculação", "começando na natação", "fé antes do treino".
- Sem letra cursiva: a personalidade vem do conteúdo da anotação, não da fonte.

## Voz

Primeira pessoa, experiência real, tom de atleta amador. Conto o que eu fiz e o que aconteceu, com número de verdade. Quando houver dado científico, cito a fonte e separo da minha experiência.

**Faça:** "Corri 3 semanas com o longão 1 min/km mais lento. O pace de prova caiu [PREENCHER]."
**Evite:** "Se você correr leve, sua meia fica 5 minutos mais rápida." (promessa, segunda pessoa, número sem fonte)

Antes de postar, passe o texto no filtro anti-vícios de IA do projeto.

## Checklist antes de postar

- [ ] ≤ 7 slides e ≤ 3 linhas por slide
- [ ] Um modelo só por carrossel (não misture Texto com Editorial)
- [ ] Só League Gothic e Hanken Grotesk; preto #0E0E0E
- [ ] Palavra-chave na caixa de seleção (Texto) ou número vermelho no painel (Editorial)
- [ ] 1 prova real (print, foto, vídeo)
- [ ] Nenhum número inventado; nenhum [PREENCHER] sobrando
- [ ] Último slide com CTA de salvar ou mandar

## Prévias

Abra no navegador (ou pelo GitHub Pages, depois de ativado):

- [texto.html](texto.html): capa, conteúdo e fechamento
- [editorial.html](editorial.html): capa e passo com foto
- [apresentacao.html](apresentacao.html): quem é João Marcos

As prévias estão em escala 1/3 (360×450). O slide real é 1080×1350: multiplique as medidas por 3. Onde aparece o listrado cinza entra uma foto real sua.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `slide-bg` | `#FFFFFF` | Fundo padrão do modelo Texto. |
| `creme` | `#F5F4F2` | Fundo alternativo do modelo Texto (um por carrossel, nunca misturar com branco) e área de print. |
| `ink` | `#0E0E0E` | Preto oficial. Todo texto sobre slide-bg (19,3:1) ou creme (17,6:1); painel sólido do modelo Editorial. |
| `muted` | `#6B6B68` | Cabeçalho, rodapé e contorno do rótulo. 5,35:1 no branco, 4,86:1 no creme. |
| `accent` | `#E5341E` | Vermelho da marca: alças e contorno da caixa de seleção, número gigante, ícone de salvar. 4,34:1 no branco: só texto ≥ 40px no slide real; no painel ink, 4,4:1. |
| `highlight` | `#FBE2DE` | Fundo da caixa de seleção atrás da palavra-chave e da caixa da moral. Texto por cima em ink (15,7:1). |
| `frame` | `#E4E4E2` | Borda de 2px em volta de print, foto ou frame de vídeo. |
| `cinza-claro` | `#A9A8A4` | Placeholder de foto e decoração. 2,4:1: nunca texto. |
| `sobre-foto` | `#FFFFFF` | Texto sobre o painel ink ou sobre foto com overlay. |
| `overlay` | `rgba(14,14,14,0.62)` | Película sobre foto P&B quando houver texto em cima. Com ela, branco fica ≥ 5:1 até sobre a parte mais clara da foto. Vermelho NUNCA sobre foto: só no painel ink. |

| Estilo | Fonte | Tamanho no slide 1080 |
|---|---|---|
| `titulo-display` | League Gothic 400 | 150px / 0.92 |
| `numero` | League Gothic 400 | 240px / 0.85 |
| `headline` | Hanken Grotesk 700 | 76px / 1.08 |
| `corpo` | Hanken Grotesk 400 | 38px / 1.35 |
| `rotulo` | Hanken Grotesk 700 | 24px / 1.2 (espaçamento 0.16em, caixa alta) |
| `meta` | Hanken Grotesk 500 | 24px / 1.2 |
| `anotacao` | Hanken Grotesk 600 | 30px / 1.15 |

| Espaço / canto | Valor |
|---|---|
| `margem` | 88px |
| `topo` | 80px |
| `gap-bloco` | 40px |
| `gap-linha` | 16px |
| raio `rotulo` | 6px |
| raio `selecao` | 4px |
| raio `print` | 24px |

## Origem

Proposta de 28/11/2026, a partir do brand kit "Bomfim" do Canva, da seção 4 do mídia kit e de 4 modelos do Canva escolhidos como referência (só a estrutura foi aproveitada: caixa de seleção, passo numerado sobre foto e foto com anotações). A versão editável fica no design system "Carrossel Texto" no Claude.
