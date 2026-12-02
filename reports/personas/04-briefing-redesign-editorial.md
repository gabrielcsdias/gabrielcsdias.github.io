# Redesign 2 — direção editorial "caderno de obra"

## Por que refazer

O resultado anterior ficou com cara de landing page gerada por IA: fundo quase preto, roxo, glass/glow, cards iguais, labels em caixa alta, numeração "01." em tudo, terminal e microcopy de SaaS. O usuário rejeitou explicitamente ("tá com muita cara de IA"). O conteúdo e a arquitetura de informação estão bons; o **sistema visual e o movimento** precisam ser refeitos do zero.

Leia antes de codar:
- `design-taste-frontend` (skill): `references/copy-tells.md`, `references/motion.md`, `references/layout-v4.md`, `references/system.md`, `references/sections.md`
- `frontend-design` (skill)
- `web-design-guidelines` (skill)

## Conceito

**"Caderno de obra"**: um portfólio editorial, impresso, de quem constrói coisas. Papel, tinta, uma cor de acento, linhas finas, margens generosas, tipografia grande, trabalho real em placas. Parece um caderno de estúdio de arquitetura/design, não um SaaS.

O site vende serviço para pequenos negócios. A estética precisa transmitir ofício, processo e presença humana. Nada de estética "dev".

## Sistema visual

### Cores (substituir todo o tema escuro)
- `--paper: #F2F0EA` (fundo principal)
- `--paper-deep: #E7E2D8` (faixas)
- `--ink: #141311` (texto)
- `--ink-soft: #5E584F` (texto secundário)
- `--rule: #D3CDC1` (linhas)
- `--accent: #D9382A` (vermelho vermilion)
- `--accent-deep: #8E1D13` (hover/texto pequeno)
- Uma faixa escura (`--ink`) para a seção de Projetos, com texto `--paper`.
- Proibido: roxo, lavanda, gradiente, glass, glow, sombra colorida, fundo quase preto como base.

### Tipografia
- Display: **Fraunces** (serif variável; 400 e 600; itálico para uma ou duas frases).
- Texto: **Instrument Sans** (400/500/600).
- Mono: **JetBrains Mono** só para anotações técnicas curtas (stack, índices, metadados). Nunca em título, nunca em label de seção.
- H1: `clamp(3rem, 8vw, 7.5rem)`, line-height ~0.95, tracking -0.03em.
- H2: 2.5–4rem, serif.
- Corpo: 17–18px, line-height 1.55, medida ≤ 65ch.
- Sem caixa alta em labels. Sentence case. Sem `letter-spacing` largo em tudo.

### Grid e layout
- 12 colunas, max-width 1280–1360, margens 24px (mobile) / 48–64px (desktop).
- **Trilho lateral** de 140–180px com índice e nome da seção, alinhado à esquerda; conteúdo na coluna da direita. No mobile, vira uma linha superior.
- Seções separadas por fios de 1px, não por cards. Raio 0–2px. Sem cards dentro de cards.
- Edge esquerdo e direito iguais em todos os blocos.
- Alternar respiro e densidade: hero alto, serviços em lista, projetos em faixa escura, sobre em duas colunas, contato grande.

### Componentes
- **Header:** papel, fio inferior, wordmark "Gabriel Costa" em Fraunces. Nav em Instrument Sans. CTA "Orçamento" como link sublinhado com seta, não pill. Mobile: overlay tela cheia em ink, links em Fraunces grandes.
- **Hero:** H1 grande à esquerda; à direita, um **índice de trabalhos** (SchedFlow, PoaBus, Infinite Tic Tac Toe, TrackPath) com ano e categoria, separado por fios. Sem card "O que eu resolvo", sem chips, sem terminal.
- **Faixa "Para quem":** uma frase e uma lista separada por vírgulas/fios (padarias, restaurantes, clínicas, escritórios, oficinas, estúdios, startups). Sem pills.
- **Serviços:** lista editorial de 4 linhas com número, título em serif, descrição, "inclui" em frase e prazo à direita. Hover: linha inverte para ink/paper, seta desliza. Sem grid de cards iguais.
- **Projetos:** faixa `--ink` com **scroll horizontal pinado** no desktop (GSAP ScrollTrigger). Cada placa: imagem real grande + título serif + "O problema" / "O que eu fiz" + stack + links. Contador 01/04. Mobile: empilhado vertical, sem pin.
- **Processo:** 5 etapas em lista com linha vertical que se desenha no scroll; marcadores ficam vermelhos. Numerar é legítimo (é sequência).
- **Sobre:** duas colunas; uma frase grande em Fraunces, parágrafos, tabela de experiência/formação com fios, stack em texto mono. Sem foto inventada. Se não houver retrato, usar uma composição tipográfica (iniciais/marca) e deixar o slot pronto para foto futura, sem placeholder feio.
- **Empresas:** parede de logos em escala de cinza sobre papel, com a nota "via OB9".
- **FAQ:** duas colunas; `<details>` nativo com fios; sem cards.
- **Contato:** tipografia enorme "Me conta o que você precisa."; WhatsApp como link gigante sublinhado em vermilion; e-mail e LinkedIn abaixo. Sem grade de 4 cards.
- **Footer:** colofão em uma linha, localização, privacidade, copyright.

## Movimento (GSAP + Motion)

Instalar já feito: `gsap@3.15` e `@gsap/react@2.1` em `package.json`.

Regras: movimento só com propósito; nada de fade-up em toda seção; nada de parallax em texto; nada de scroll-jacking; `prefers-reduced-motion` desliga tudo e entrega o estado final; mobile mantém o essencial.

1. **Entrada do hero (GSAP, uma vez):** H1 palavra por palavra saindo de máscaras (`yPercent: 110 -> 0`, stagger 40ms), fio do acento desenhando (`scaleX`), depois intro/CTA sobem 12px. ~1,1s. Sem loader.
2. **Projetos (GSAP ScrollTrigger, desktop ≥1024px):** pin da seção + translate horizontal do track; cada imagem faz um parallax interno de 4–6%; contador 01/04 atualiza. `ScrollTrigger.matchMedia`/`gsap.matchMedia`; desligado no mobile e em reduced motion. É o momento principal do site.
3. **Processo (GSAP scrub):** linha vertical `scaleY` 0→1; marcadores ganham a cor de acento ao entrar. Sem mover texto.
4. **Header/menu (Motion):** overlay mobile com stagger dos links; fio do header aparece no scroll; sem esconder o header.
5. **Hover (CSS/Motion):** linhas de serviço invertem; imagens de projeto dão zoom 1.03 dentro da moldura; links desenham sublinhado; botões sobem 1px e afundam no clique; seta desliza 3px. Nada de tilt, glow, magnético ou cursor customizado.
6. **FAQ:** `<details>` com sinal que gira; sem animar altura.
7. **Contato:** link do WhatsApp com sublinhado que cresce no hover; sem loop.

Performance: GSAP só na home; animações em transform/opacity; limpar contexto no unmount; `ScrollTrigger.refresh()` depois de fontes/imagens; sem animação em `width/height/top/left`.

## Copy — trocar os tells de IA

Manter a estrutura de chaves, mas revisar o texto. Evitar: em dash em tudo, "sob medida" repetido, "sem X, sem Y", "Vamos começar?", "O que eu resolvo", "sem surpresa no meio do caminho", "Do site institucional ao agendamento online", chips de resposta em 1 dia útil, "Sites e sistemas sob medida para o seu negócio" (genérico).

Sugestão de abertura:
- H1: `Sites e sistemas para pequenos negócios.`
- Intro: `Trabalho sozinho, do primeiro rascunho até o site no ar. Você fala comigo, não com um time de vendas.`
- CTA: `Me conta o que você precisa` (WhatsApp) / `Ver projetos`
- Linha: `Porto Alegre · projetos em produção desde 2024`
- Índice lateral: `SchedFlow / agendamento / 2026`, `PoaBus / mobile / 2026`, `Infinite Tic Tac Toe / tempo real / 2025`, `TrackPath / API / 2025`

Serviços: `Site institucional`, `Catálogo e pedidos`, `Agendamento`, `Sistema sob medida`. Intro: `Quatro tipos de projeto. Escopo, prazo e preço combinados antes de começar.`

Projetos: intro `O problema, o que eu fiz e o que está no ar.` Labels `O problema` / `O que eu fiz`.

Processo: `Como eu trabalho` / `Cinco etapas, com você acompanhando.` Remover "30 dias de ajustes inclusos" (não confirmado) e "sem surpresa no meio do caminho".

Sobre: `Trabalho sozinho. Quem responde o e-mail é quem escreve o código.` Manter formação/experiência.

Contato: `Me conta o que você precisa.` / `Uma mensagem no WhatsApp basta. Me diz o que o seu negócio faz e o que você quer resolver.` / `Abrir WhatsApp` / `Enviar e-mail`. Nota: `Quem responde é o Gabriel.`

FAQ: manter as 7 perguntas, respostas mais curtas e diretas.

PT e EN com paridade total. Traduzir o EN com o mesmo tom, não literal.

## Correções pendentes da rodada anterior

1. `siteUrl` default está `https://gabrielcosta.dev`, que não resolve. Produção confirmada: `https://gabrielcsdias.github.io`. Corrigir em `src/lib/data.ts` (metadataBase, OG, sitemap, robots, JSON-LD).
2. `/privacidade` tem Header/Footer com âncoras `#servicos`, `#home` etc. que não existem na rota. Tornar o Header/Footer path-aware (`/#servicos` fora da home) ou esconder a nav na privacidade. Testar clique.
3. Alvos de toque: `LanguageToggle` usa 32–40px; logo do header/footer pequenos. ≥44px.
4. `ProjectImage` alt em inglês (`preview`); usar o título ou alt localizado.
5. Remover a promessa "1 dia útil" se não for confirmada; ou manter em um único lugar.

## Critérios de aceite

- [ ] Nenhum vestígio do tema escuro/roxo/glass/cards iguais/labels caixa alta/numeração "01." como decoração.
- [ ] Fraunces + Instrument Sans carregadas; paleta papel/tinta/vermilion.
- [ ] Hero sem card de features e sem terminal; índice de trabalhos visível.
- [ ] Serviços em lista editorial; projetos em faixa escura com scroll horizontal pinado no desktop.
- [ ] GSAP funcionando; Motion no menu/hover; reduced motion desliga o pin e os reveals.
- [ ] Mobile 390 sem overflow; pin desligado; alvos ≥44px.
- [ ] `npx tsc --noEmit` e `npm run lint` exit 0; console limpo.
- [ ] PT/EN completos; links WhatsApp/demo/GitHub corretos; `/privacidade` navegável.
- [ ] `siteUrl` correto.
- [ ] Prints finais em `reports/personas/after2/` (desktop-full, mobile-full, mobile-home, projetos desktop).

## Entrega

Informe arquivos alterados, decisões de design, como o movimento foi implementado, resultados de tsc/lint e o que ficou pendente. Não rode `npm run build` (dev server ativo). Não mexa em `reports/` além de `after2/`.
