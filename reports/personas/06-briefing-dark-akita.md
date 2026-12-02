# Briefing — dark editorial (referência Akita) + correções de UX

Leia `reports/personas/05-analise-feedback.md` antes de codar. O objetivo é corrigir os 5 pontos do feedback sem refazer o conteúdo. Mantenha a arquitetura de seções, a copy e o i18n.

## 1. Tema escuro editorial

Substituir a paleta clara por um dark quente inspirado no modo escuro do AkitaOnRails, sem copiar o site:

```
--color-paper: #121312;        /* fundo */
--color-paper-deep: #191b19;   /* superfície */
--color-surface: #191b19;
--color-surface-2: #20231f;
--color-ink: #e8e2d6;          /* texto */
--color-ink-soft: #aaa69d;     /* secundário */
--color-rule: #30332f;
--color-rule-strong: #3a3e39;
--color-accent: #d8e9df;       /* títulos/links (menta pálida) */
--color-accent-deep: #b7d4c2;  /* hover/realce */
--color-accent-soft: #9dbfa8;
--color-rust: #c96a57;         /* índices/tags, com moderação */
```

- `themeColor: "#121312"`, `colorScheme: "dark"`.
- `::selection`: menta com texto escuro.
- Sem roxo, glass, glow, gradiente, sombra colorida.
- Superfícies por `--color-paper-deep`, fios por `--color-rule`.
- Header/menu mobile: fundo `paper` (escuro), texto `ink` (claro). O overlay do menu deve ser escuro, não claro.
- Logos das empresas: tiles claros (`#e8e2d6`) com texto escuro, sobre o fundo escuro, para os logos continuarem legíveis. Não inverter os logos.
- O `band-ink` atual deixa de existir; projetos usam o fundo normal com fios.
- OG image e favicon: regenerar em dark; favicon com fundo claro/menta para aparecer na aba escura.

## 2. Tipografia

- Trocar **Fraunces** por **Newsreader** no display (400/600 + itálico), via `next/font/google`; manter **Instrument Sans** no corpo e **JetBrains Mono** em anotação.
- Ajustar `--font-display` e o layout.tsx. Conferir que a OG image também usa Newsreader.

## 3. Projetos: sair do pin e virar índice editorial

Remover completamente o scroll horizontal pinado, o contador, `.plates-*`, `is-pinned` e o `ScrollTrigger` de pin. A seção passa a ser uma lista vertical no espírito da lista de artigos do Akita:

- Cada projeto é um `<article>` com `id="projeto-<slug>"`, separado por fio.
- Desktop ≥1024: miniatura 280×158 à esquerda; à direita, cabeçalho com título (Newsreader), tag e links; abaixo, resumo, duas colunas “O problema” / “O que eu fiz”, stack em mono e links “Ver demo” / “Ver código”.
- Mobile: miniatura 16:9 no topo, conteúdo embaixo, uma coluna. Nada de overflow horizontal.
- Hover: fundo `--color-surface`, miniatura com zoom 1.03, título em menta, seta desloca 3 px; padding-inline de 16–20 px com margem negativa para o texto não encostar na borda.
- Sem cards flutuantes, sem abas, sem contador.
- Ordem: SchedFlow, PoaBus, Infinite Tic Tac Toe, TrackPath.

## 4. Índice do hero e navegação

- Adicionar `id` em cada projeto e fazer cada item do “Índice de trabalhos” apontar para o projeto correto (SchedFlow → `#projeto-schedflow`, etc.), não todos para `#projetos`.
- `scroll-margin-top: calc(var(--nav) + 20px)` em `section[id]` e nos artigos de projeto.
- Testar os 5 links do header no desktop e no menu mobile, a partir do topo e do meio da página. O alvo deve ficar no topo, abaixo do header, em até ~1 s. Se o scroll suave nativo ainda variar, usar `scrollIntoView({ behavior: "smooth", block: "start" })` no clique.
- O logo deve voltar ao topo na home e para `/` na privacidade. Manter o `aria-current` da seção ativa.

## 5. Hover dos serviços

- `.svc` com `padding-inline: 18px` e `margin-inline: -18px` (mantém o alinhamento do texto).
- Hover: fundo `--color-surface` (não preto puro), borda superior em menta, barra interna de 2 px à esquerda em menta, seta desloca 3 px, transição 200 ms.
- Texto continua claro; não inverter a linha inteira para branco/preto.
- Sem hover no mobile.

## 6. Animações de scroll

Adicionar movimento discreto, uma vez, com GSAP ScrollTrigger + Motion, e desligar tudo em `prefers-reduced-motion`:

1. **Barra de progresso** de 2 px no topo, menta, `scaleX` ligada ao scroll (Framer Motion `useScroll`/`useSpring`), `aria-hidden`.
2. **Títulos de seção**: wipe com `clip-path: inset(0 0 100% 0)` → `inset(0)` na primeira entrada, 0,7 s.
3. **Linhas de serviço, projetos, colunas do Sobre e FAQ**: stagger curto (y 20, opacity 0, 0,5 s, 60 ms entre itens), uma vez.
4. **Processo**: manter a linha que se desenha e os marcadores.
5. **Hero**: manter a entrada atual com máscaras.
6. Nada de parallax em texto, scroll-jacking, loop ou marquee. Tudo visível sem JS e em reduced motion.
7. `ScrollTrigger.refresh()` após `document.fonts.ready` e `load`.

Implementar um componente cliente `ScrollReveal` (ou equivalente) que anima `[data-reveal]`/`[data-reveal-item]` no escopo da página, com cleanup no unmount.

## 7. Imagem do PoaBus

Já substituída por `public/images/projects/poabus.webp` (duas telas de mapa/linha, sem teclado e sem rostos). Confirme que a nova imagem é a usada e que nenhum cache/antiga referência ficou. Não usar `busca.png`.

## 8. Validação

- `npx tsc --noEmit` e `npm run lint` exit 0.
- `npm run build` exit 0 (rodar com `.next` limpo se o bug de fonte do Turbopack aparecer).
- Playwright em 1440, 1280, 1024, 820, 390 e 320: sem overflow, sem erro de console.
- Testar os 5 links do header no desktop e mobile; alvo no topo; índice do hero levando a cada projeto.
- Testar hover dos serviços e dos projetos (padding/transition).
- Testar reduced motion: sem animações, conteúdo visível, sem pin.
- Conferir contraste ≥4,5:1 em texto normal e ≥3:1 em texto grande.
- Regenerar prints em `reports/personas/after3/` (desktop-full, mobile-full, mobile-home, projetos-desktop, servicos-hover).
- Não mexer em `reports/` além de `after3/`.

## Entrega

Informe arquivos alterados, decisões, saídas de tsc/lint/build e pendências. Se algo do feedback não for viável, diga o motivo em vez de inventar.
