# Proposta de presença digital · Móveis Kunrath

Pacote para apresentar aos donos da Kunrath por que investir em marketing digital, com diagnóstico da concorrência, identidade visual proposta e um feed organizado. Tudo foi gerado a partir de dados e componentes neste repositório e pode ser refeito com um comando.

## O que tem aqui

| Arquivo / pasta | O que é |
|---|---|
| `Proposta-Kunrath-Apresentacao.pdf` | Apresentação de 15 slides (14 + anexo de método e fontes): onde estão hoje, mercado em 20 km, números lado a lado, brecha, plano de 90 dias, 3 pacotes e próximo passo |
| `Proposta-Kunrath-Brand-Book.pdf` | Brand book de 16 páginas: conceito “A luz na fresta”, 3 direções exploradas, logo e versões, área de proteção, usos proibidos, paleta (HEX/RGB/CMYK), tipografia com licença, elementos, foto, voz, aplicações |
| `Proposta-Kunrath-Guia-do-Feed.pdf` | Guia de 10 páginas: pilares, 6 modelos, grid de 12 posts, carrossel, stories e destaques, calendário de 30 dias, legendas, métricas |
| `identidade/logos/*.svg` | 13 versões do logo (principal, horizontal, vertical, símbolo, negativa, positiva, mono, avatar) |
| `identidade/png/` | As mesmas versões em PNG transparente (256, 512, 1024, 2048 px) |
| `identidade/qr-site.svg` | QR do protótipo do site novo |
| `feed/posts` `carrossel` `stories` `destaques` | 12 posts 1080×1350, 7 slides de carrossel, 2 stories 1080×1920, 7 capas de destaque |
| `dados/auditoria-instagram.csv` | Números coletados + colunas `CONFERIR_*` em branco para completar antes da reunião |
| `dados/prints/` | Capturas dos sites analisados (03/12/2026) |
| `renders/` | Imagens 3D do protótipo do site usadas no lugar de fotos reais |
| `previews/` | Miniaturas de cada slide/página |

## Antes de apresentar (pendências conhecidas)

1. **Nome, contato e preços da agência**: estão como `[Nome da agência]`, `[Seu nome]`, `[WhatsApp · e-mail]` e `R$ ____`. Edite `src/data.mjs` (nome/contato) e `src/deck.mjs` (preços).
2. **Seguidores dos concorrentes**: vieram do resumo público que os buscadores guardam de cada perfil (o Instagram exige login). Confira no dia da reunião e atualize `src/data.mjs`.
3. **Não verificado**: engajamento real, anúncios ativos (Biblioteca de Anúncios da Meta), nota no Google e posição nas buscas. As colunas estão na planilha.
4. **Imagens**: não há fotos reais da Kunrath. Os posts usam renders 3D do protótipo; os modelos de depoimento e bastidor estão marcados como layout para trocar por material real.
5. **“Conrad”**: o pedido citava “Móveis Conrad”; foi tratado como **Móveis Kunrath** (Canoas/RS). Se for outra empresa, troque `kunrath` em `src/data.mjs`.
6. **Colisão de nome**: existe uma “Kunrath” em Dois Irmãos/RS com site próprio. Vale perguntar se é a mesma empresa.
7. **Cases e resultados da agência**: o slide do protótipo reserva espaço para eles. Nada foi inventado.

## Concorrentes escolhidos

Critério: faz móveis planejados/sob medida, fica a até 20 km de Canoas, tem site e Instagram; ordem pelo alcance público.

1. Móveis Innovazione (Cachoeirinha) · 2. Móveis Planejados Tradição (Canoas) · 3. Marcenaria Mackias (Cachoeirinha) · 4. Bartzen Canoas Centro (Canoas). Quem ficou de fora e por quê está no anexo da apresentação.

## Como refazer

```bash
node proposta/build.mjs              # tudo
node proposta/build.mjs deck         # só a apresentação
node proposta/build.mjs feed brandbook posts logos dados
```

Requer Node 22 e o Playwright (caminho em `PLAYWRIGHT_PATH`, padrão `/opt/node22/lib/node_modules/playwright`).
Os renders vêm de `tools/capture-renders.mjs` (precisa do site rodando com `VITE_CAPTURE=1`); os logos vêm de `tools/build-logos.py` (fontTools). Fontes locais em `src/fonts` (Space Grotesk e Inter, licença OFL; Montserrat Black só foi usada para desenhar o logo).

## Ética dos dados

Só dados públicos: busca, HTML dos sites e o print do perfil enviado pelo cliente. Nenhum perfil foi acessado por login, nenhuma conta falsa foi usada e não há métricas inventadas.
