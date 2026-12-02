<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Portfólio do Gabriel Costa

Guia de contexto para agentes que forem trabalhar neste repositório. Leia antes de mexer em layout, copy, âncoras, imagens ou deploy.

## 1. O que é este projeto

Portfólio pessoal e comercial de **Gabriel Costa**, desenvolvedor full stack em Porto Alegre.

- **Posicionamento:** sites, catálogos, agendamento e sistemas sob medida para pequenos negócios.
- **Também serve** para recrutadores: experiência, formação e stack continuam no Sobre.
- **Formato:** one-page em PT/EN + rota `/privacidade`.
- **Produção:** export estático no GitHub Pages.

O objetivo do site não é “ser um portfólio bonito de dev”. É fazer um dono de pequeno negócio entender, em poucos segundos, o que o Gabriel faz, para quem, como começa e qual é o próximo passo (WhatsApp).

## 2. Estado atual (dez/2026)

- **Visual:** pôster preto/vermelho, tipografia condensada, retrato recortado e palavra `PORTFÓLIO` ao fundo.
- **Projetos:** 5 cards + 1 card de CTA:
  1. `.Partida` — produto próprio, PWA de partidas casuais (`pontopartida.com`).
  2. `PoaBus` — app Android de ônibus em tempo real.
  3. `Bonfa` — landing page **conceitual**.
  4. `Maraska Lanches` — landing page **conceitual**.
  5. `Infinite Tic Tac Toe` — jogo multiplayer em tempo real.
  6. Card CTA “Seu projeto pode ser o próximo.” com WhatsApp.
- **Removidos de propósito:** SchedFlow e TrackPath.
- **Empresa:** **D9 Future** (não usar OB9 em nenhum texto).
- **Sem números de marketing:** não há barra de stats, prazos de serviço, “20 minutos” nem faixas de semanas no FAQ.
- **IA & Automação:** bloco separado no Sobre com MCP, Agentes de IA, Tool calling, RAG, Orquestração de agentes, Automação de workflows, Integrações via API e LLMs.
- **Empresas:** logos brancos diretamente no preto, sem tiles brancos.

## 3. Stack e comandos

- Next.js **16.4.6** (App Router, Turbopack), React 19, TypeScript.
- Tailwind CSS v4, Framer Motion, GSAP + `@gsap/react`, Lucide.
- Fontes via `next/font/google`: **Anton**, **Instrument Sans**, **Caveat**.
- Export estático (`output: "export"`) com `images.unoptimized: true`.

```bash
npm run dev                 # http://localhost:3000
npm run build               # gera out/ (export estático)
npm run lint                # eslint
npx tsc --noEmit            # typecheck
npx serve out -l 3001       # servir o export localmente
```

- Não há suíte de testes no repo. A validação é feita com Playwright/scripts locais e Lighthouse.
- Build com Turbopack pode falhar em `next/font/google` por cache corrompido. Se acontecer:
  `rm -rf .next && npm run build`.

## 4. Estrutura

```
src/
├── app/
│   ├── layout.tsx          # fontes, metadata, OG, JSON-LD
│   ├── page.tsx            # ordem das seções
│   ├── globals.css         # tokens, layout, componentes
│   ├── privacidade/        # política PT/EN
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Header.tsx          # nav, CTA, menu mobile, language toggle
│   ├── Footer.tsx
│   ├── ProgressBar.tsx     # barra de scroll 2px
│   ├── ScrollReveal.tsx    # wipes/stagger + correção de hash
│   ├── sections/           # Hero, Projects, Services, Process, About, Companies, Faq, Contact, Privacy
│   └── LanguageToggle.tsx
├── i18n/
│   ├── dictionaries/pt.ts  # fonte da verdade do tipo Dictionary
│   ├── dictionaries/en.ts  # precisa ter paridade total
│   └── provider.tsx
└── lib/
    ├── data.ts             # devSkills, aiSkills, socials, WhatsApp, projectImages, siteUrl
    ├── gsap.ts             # registro de ScrollTrigger + ScrollToPlugin
    └── scroll.ts           # scroll determinístico de âncoras
```

## 5. Design system

- **Cores (em `globals.css`):**
  - fundo `#080808`
  - painel `#111111` / `#171717`
  - texto `#F4F1E8`
  - cinza `#9A9A9A`
  - vermelho `#E11D2E`, vermelho fundo `#8E0F1B`
  - roxo `#7C3AED` **somente** em badge de conceito/hover pontual
  - fio `#2A2A2A`
  - `--color-red-text` `#F5333F` para texto pequeno em vermelho (contraste).
- **Tipografia:**
  - Anton: títulos, nome, números de projeto.
  - Instrument Sans: corpo.
  - Caveat: “Olá, eu sou” e assinatura.
- **Padrões:** seções com `border-t`, labels em caixa alta, botões vermelhos com texto claro, cards sem cantos arredondados.
- **Hero:** `PORTFÓLIO` em `::before` (não como texto real) para não reprovar no axe; retrato recortado; sem barra de stats.
- **Header:** `PT | EN` em texto, barra fina no meio, idioma ativo em vermelho. Não voltar para dois quadrados.
- **Empresas:** logos brancos com `filter: brightness(0) invert(1)`; sem tile branco.
- **Cards de projeto:** imagem 16:10, número vermelho, título Anton, tag, resumo, `<details>` “Ver estudo” com problema/o que fiz/stack/links. Bonfa e Maraska levam badge `CONCEITO`.

## 6. i18n

- `src/i18n/dictionaries/pt.ts` é a **fonte do tipo** `Dictionary`.
- `en.ts` é tipado por ele; toda chave nova precisa existir nos dois arquivos.
- O idioma é cookie `locale`, lido no cliente; não há i18n no servidor.
- Não deixar texto em inglês no dicionário PT nem placeholder.

## 7. Conteúdo e regras editoriais

- **Nunca inventar** preço, depoimento, métrica, cliente ou resultado.
- **Bonfa e Maraska** são estudos conceituais, sem contratação/publicação por clientes e sem vínculo oficial com as marcas. Manter o badge e a nota.
- **D9 Future** é a empresa atual no texto. Não reintroduzir OB9.
- **Não recolocar** SchedFlow nem TrackPath sem pedido explícito.
- **Sem prazos/números de pressão** em Serviços, Processo, FAQ e hero. Podem existir fatos: anos de experiência/formação, “26 testes” do PoaBus, telefone.
- **Projetos:** .Partida, PoaBus, Bonfa, Maraska e Infinite TTT. O sexto slot é o CTA de WhatsApp.
- **Tecnologias:** `devSkills` + `aiSkills` em `src/lib/data.ts`.
- **Contato:** WhatsApp, e-mail, LinkedIn e GitHub; sem formulário próprio.
- **Privacidade:** manter `/privacidade` coerente com o que o site coleta (apenas cookie `locale`; sem analytics).

## 8. Navegação e scroll (não quebrar)

- Todas as âncoras usam `scrollToId` em `src/lib/scroll.ts`, com GSAP ScrollToPlugin (0,5 s).
- **Não** reintroduzir `scroll-behavior: smooth` no `html`; ele briga com o ScrollToPlugin.
- `targetScrollTop` desconta `scroll-margin-top` e, para `<section>`, também o `padding-top` computado. O conteúdo deve parar em ~92 px no desktop e ~77 px no mobile.
- Âncoras do header, menu mobile, “Ver projetos” do hero, logo e links da `/privacidade` precisam ser testadas após qualquer mudança de seção.
- Serviços e Processo são seções separadas; não voltar a colocá-los na mesma faixa.
- `#contato` tem padding-bottom extra para a página permitir o offset final.
- `ScrollReveal` usa `clip-path`/stagger uma vez; respeitar `prefers-reduced-motion`.
- `ProgressBar` é uma barra de 2 px ligada ao scroll; não remover sem pedido.

## 9. Assets

- **Foto:** `public/images/gabriel-cutout.webp` (580×798, fundo transparente, rosto original). Não gerar rosto novo; se trocar, rodar remoção de fundo e manter a proporção.
- **Alias antigo:** `public/images/gabriel-portrait.webp` existe para HTML em cache antigo não mostrar imagem quebrada. Não remover sem necessidade.
- **Projetos:** `public/images/projects/{pontopartida,poabus,bonfa,maraska}.webp` + `infinite-ttt.png`.
- **Logos:** `public/images/business/`; aplicados em branco via CSS.
- **OG/favicon:** `public/og.png`, `public/favicon-g.svg`. Se mudar a identidade, regenerar.
- **PoaBus:** usar a montagem de mapas, sem teclado ou rostos.
- **Imagens de pessoas/clientes:** não publicar dados pessoais; revisar screenshots.

## 10. Deploy

- Repositório: `https://github.com/gabrielcsdias/gabrielcsdias.github.io`
- Produção: `https://gabrielcsdias.github.io/`
- `siteUrl` em `src/lib/data.ts` aponta para a produção.
- Push em `main` dispara `.github/workflows/nextjs.yml` (build + GitHub Pages).
- `out/` e `.next/` são ignorados no git.

## 11. Segurança e arquivos locais

- **Não commitar** `opencode.json` (contém chave de API); ele está no `.gitignore`.
- `reports/personas/shots`, `after*`, `verify*` e `final*` são capturas locais e estão ignoradas. Os relatórios `.md` são versionados.
- Não subir `.env`, tokens, credenciais ou dumps.

## 12. Checklist de validação

Antes de considerar uma mudança pronta:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `rm -rf .next && npm run build` (ou build normal; limpar cache se falhar em fontes)
4. Testar em 1440, 1280, 1024, 820, 390 e 320:
   - sem overflow horizontal;
   - console limpo;
   - foto carregada;
   - 5 cards + CTA;
   - badges de conceito;
   - logos brancos;
   - chips de IA.
5. Testar os 5 links do header, menu mobile, “Ver projetos”, logo e `/privacidade`.
6. Verificar que Serviços e Processo levam a posições diferentes e que o conteúdo para abaixo do header sem faixa vazia.
7. Lighthouse: acessibilidade, boas práticas e SEO em 100.
8. `prefers-reduced-motion`: tudo visível, sem animação/pin.

## 13. Onde estão as análises

- `reports/personas/01-analises.md` — as 6 personas e notas.
- `reports/personas/02-sintese-e-decisoes.md` — prioridades.
- `reports/personas/05-analise-feedback.md` — tema, scroll, hover, projetos.
- `reports/personas/08-ajustes-conteudo.md` — D9 Future, IA, logos, remoções.

Esses documentos são contexto histórico; o site publicado é a fonte final.
