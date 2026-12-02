# Análise do feedback — tema escuro, Akita, scroll, header, serviços e projetos

Data: 01/12/2026. Base: versão editorial clara em `http://localhost:3001`.

## 1. Tema branco x tema escuro (referência Akita)

O AkitaOnRails usa um editorial denso: papel quente, serif para títulos e links, sans pequena para corpo, verde-floresta e ferrugem como acentos, listas com fios e tags. No modo escuro real do site:

| Token | Akita dark |
| --- | --- |
| Fundo | `#121312` |
| Texto | `#E8E2D6` |
| Títulos | `#D8E9DF` (menta pálida) |
| Secundário | `#AAA69D` |
| Fio | `#30332F` |
| Display | Newsreader |
| Corpo | Inter 12–16 px |

**Decisão:** manter a estrutura editorial atual (trilho, fios, tipografia grande), mas inverter para um **dark editorial inspirado no Akita**, sem roxo, glass ou cards genéricos:
- fundo `#121312`, superfície `#191B19`, texto `#E8E2D6`, secundário `#AAA69D`, fio `#30332F`;
- menta `#D8E9DF` para títulos e links, ferrugem `#C96A57` para índices/tags com moderação;
- **Newsreader** no display (substitui Fraunces) + Instrument Sans no corpo + JetBrains Mono em anotação;
- `themeColor` e `colorScheme` escuros; OG, favicon e seleção atualizados.

## 2. Falta de animação de scroll

A versão atual tem três animações (entrada do hero, linha do processo e pin horizontal). O pin só existe em ≥1280 px, então em notebook comum ele desaparece; o resto da página entra estático. Além disso, o pin muda a altura do documento e atrapalha a navegação por âncoras.

**Decisão:** remover o pin e adicionar movimento de scroll de verdade, sem exagero:
- barra de progresso de 2 px no topo, ligada ao scroll;
- títulos de seção com wipe (`clip-path`) na primeira entrada;
- linhas de serviço, projetos, colunas do Sobre e FAQ com stagger curto (y 20 + opacity), uma vez;
- trilho lateral com o nome da seção acesa quando ela está em viewport;
- `prefers-reduced-motion` entrega tudo estático e visível.

## 3. Header não “redireciona”

Teste com Playwright na versão estática:
- Desktop: os 5 links (`#servicos`, `#projetos`, `#processo`, `#sobre`, `#contato`) rolam; o hash muda.
- Mobile: os 5 links do menu fecham o overlay e rolam.
- **Problema real 1:** os quatro itens do “Índice de trabalhos” no hero apontam todos para `#projetos`; clicar em “PoaBus” não leva ao PoaBus.
- **Problema real 2:** após 1,2 s do clique, Processo/Sobre/Contato ainda estavam 30/82/209 px abaixo do topo. O pin do GSAP insere um espaçador e o scroll suave nativo perde o alvo.
- **Problema real 3:** não há `scroll-margin-top`; o header fixo pode cobrir o início da seção.

**Decisão:** remover o pin, dar `id` próprio a cada projeto, ligar o índice do hero a esses ids, adicionar `scroll-margin-top` igual à altura do header e testar todos os links de qualquer posição de scroll. Se o scroll suave nativo ainda variar, usar `scrollIntoView({ behavior: "smooth", block: "start" })` no clique.

## 4. Hover da seção 01 está cru

Diagnóstico no CSS atual:
- `.svc:hover` troca o fundo para `--color-ink` e o texto para `--color-paper`, criando um bloco preto de ponta a ponta;
- a linha não tem `padding-inline`; o texto começa na borda do bloco;
- a transição existe (150 ms), mas a inversão total + falta de respiro faz parecer um salto sem transição.

**Decisão:** hover discreto, com respiro:
- `padding-inline: 18–20px` com margem negativa equivalente para manter o alinhamento;
- fundo `--color-surface` (não preto puro), borda superior menta e barra interna de 2 px à esquerda;
- texto continua claro; seta desliza 3 px; transição de 200 ms;
- no mobile, sem hover.

## 5. Estilo da seção de projetos

A faixa escura com pranchas horizontais pinadas não conversa com o editorial do resto nem com a referência Akita. Em 1024–1279 px ela vira uma pilha longa; em ≥1280 px exige scroll horizontal. É difícil escanear e o pin quebra as âncoras.

**Decisão:** trocar por um **índice vertical de projetos**, no espírito da lista de artigos do Akita:
- cada projeto é uma linha com fio, miniatura à esquerda (desktop), título em Newsreader, tag, resumo, “O problema”, “O que eu fiz”, stack e links;
- hover: superfície levemente mais clara, miniatura com zoom 1.03, título em menta; sem inversão total;
- mobile: miniatura no topo, conteúdo embaixo, uma coluna;
- animação de entrada em stagger, uma vez;
- `id` por projeto para o índice do hero;
- remover contador, pin, `.plates-*` e o estado “is-pinned”.

## 6. Foto do PoaBus

A screenshot usada (`busca.png`) mostra o teclado Gboard e a foto de um casal no fundo do teclado. É um vazamento de imagem pessoal e não deve ir para o site.

**Decisão:** substituir por uma composição apenas com as telas de mapa/linha (`linha-t3.png` e `linha-t11.png`), sem teclado e sem rostos. Já gerado: `public/images/projects/poabus.webp` (1600×900, duas telas, fundo `#121312`, 80 KB). Revisar qualquer outra imagem pessoal antes de publicar.
