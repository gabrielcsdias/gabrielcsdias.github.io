# Briefing de implementação — portfólio orientado a pequenos negócios

## Objetivo

Reposicionar o portfólio de "currículo de dev" para **aquisição de clientes de pequeno porte**, sem perder a credibilidade técnica que já existe. O site tem que responder, acima da dobra: o que o Gabriel faz, para quem, como começa e qual o próximo passo. O painel de 6 personas (padaria, advocacia, arquitetura, oficina, clínica e startup) deu média 4,5/10 e nenhum "contrataria". Leia `reports/personas/01-analises.md` e `02-sintese-e-decisoes.md` antes de codar.

## Arquivos de referência

- Análises: `reports/personas/01-analises.md`
- Síntese/decisões: `reports/personas/02-sintese-e-decisoes.md`
- Baseline e prints: `reports/personas/00-baseline.md`, `reports/personas/shots/`
- Código: `src/` (Next.js 16, App Router, React 19, Tailwind v4, Framer Motion, i18n tipado em `src/i18n/dictionaries/{pt,en}.ts`)

## Regras invioláveis

- **Não inventar** preço, métrica, depoimento, cliente, prazo entregue ou resultado. Use só fatos verificáveis do site/README/currículo.
- **Paridade PT/EN**: toda chave nova nos dois dicionários. `en.ts` é tipado por `Dictionary`, então o TypeScript cobra.
- Manter stack e identidade dark; não trocar framework, não adicionar biblioteca pesada.
- Não alterar `reports/` nem `next.config.ts` (já corrigido com `images.unoptimized`).
- Manter acessibilidade: contraste ≥4,5:1, foco visível, `aria-label` em ícones, `prefers-reduced-motion`.
- Não usar imagens falsas de interface. Para projeto sem screenshot, criar capa tipográfica/abstrata em CSS.
- Todos os links externos com `target="_blank"` e `rel="noopener noreferrer"`; links de demo/código só quando existirem.

## Nova arquitetura da página

Header: `Serviços` · `Projetos` · `Processo` · `Sobre` · `Contato` + CTA **"Pedir orçamento"** (WhatsApp). No mobile, o CTA precisa estar visível sem abrir o menu.

1. Hero (`#home`)
2. Para quem (faixa curta, pode ser o topo de Serviços)
3. Serviços (`#servicos`) — 01
4. Projetos (`#projetos`) — 02 (inclui Empresas)
5. Processo (`#processo`) — 03
6. Sobre (`#sobre`) — 04 (inclui experiência, formação, stack)
7. FAQ (`#faq`) — 05
8. Contato (`#contato`) — 06
9. Footer + `/privacidade`

## Copy deck (PT-BR)

### Hero
- Eyebrow: `Desenvolvedor Full Stack · Porto Alegre`
- Título: `Sites e sistemas sob medida para o seu negócio.`
- Intro: `Do site institucional ao agendamento online: eu cuido do design, do código e da entrega. Atendimento direto comigo, com escopo e prazo definidos antes de começar.`
- CTA primário: `Pedir orçamento` → WhatsApp com mensagem `Olá, Gabriel! Vi seu portfólio e quero um orçamento para o site do meu negócio.`
- CTA secundário: `Ver projetos`
- Chips de confiança: `Resposta em até 1 dia útil` · `Projetos em produção desde 2024` · `Porto Alegre · atendimento remoto`
- Cartão lateral (substitui o terminal): título `O que eu resolvo`; itens:
  - `Site que aparece no Google e passa confiança`
  - `Pedidos e agendamentos sem telefone tocando`
  - `Sistemas e integrações que tiram tudo da planilha`

### Para quem
- Título curto: `Para quem eu trabalho`
- Texto: `Pequenos negócios que precisam vender, atender e organizar melhor — sem depender de plataforma pronta.`
- Itens: `Padarias e restaurantes` · `Clínicas e consultórios` · `Escritórios e serviços` · `Oficinas e comércio local` · `Estúdios criativos` · `Startups e operações`

### Serviços — 01
- Título: `O que eu construo`
- Intro: `Projetos fechados por escopo, com prazo e investimento definidos na proposta. Sem mensalidade de plataforma e sem taxa escondida.`
- Cards:
  1. **Site institucional e landing page** — `Para quem precisa existir no Google, passar confiança e transformar visita em contato.` Inclui: `até 5 páginas`, `textos e estrutura`, `botão de WhatsApp`, `SEO local`, `analytics`, `treinamento`. Prazo típico: `2 a 3 semanas`.
  2. **Catálogo e pedidos online** — `Para padarias, restaurantes e lojas que recebem pedido no WhatsApp e perdem venda por falta de cardápio atualizado.` Inclui: `catálogo`, `pedido via WhatsApp`, `fotos`, `Google Meu Negócio`. Prazo típico: `1 a 2 semanas`.
  3. **Agendamento e área do cliente** — `Para clínicas, consultórios e estúdios que marcam tudo por telefone.` Inclui: `agenda`, `lembretes`, `painel`, `Google Calendar`, `boas práticas de LGPD`. Prazo típico: `3 a 5 semanas`.
  4. **Sistema sob medida e integrações** — `Para operações que dependem de planilha, ERP ou processo manual.` Inclui: `MVP`, `login e permissões`, `integrações`, `testes`, `deploy`. Prazo típico: `4 a 8 semanas`.
- Nota: `Todo projeto começa com uma conversa de 20 minutos e uma proposta com escopo, prazo e investimento fechados.`

### Projetos — 02
- Título: `Projetos`
- Intro: `Problema, solução e o que está no ar. Código e demo quando existem.`
- Case 1 — **SchedFlow** · tag `Agendamento`
  - `Agendamento online para pequenos negócios.`
  - Problema: `Agenda no telefone, e-mails manuais e risco de horário duplicado.`
  - Solução: `Autenticação, painel administrativo, templates de e-mail e integração com Google Calendar.`
  - Tech: `Next.js`, `Supabase`, `PostgreSQL`, `Tailwind CSS`, `JWT`, `Nodemailer`
  - Links: demo `https://sched-flow.vercel.app/`
- Case 2 — **PoaBus** · tag `Mobile · tempo real`
  - `Ônibus de Porto Alegre em tempo real.`
  - Problema: `Apps de transporte com login, anúncio e ETA pouco claro.`
  - Solução: `App Android nativo com mapa vetorial, GPS a cada 15 s, ETA calculado localmente, favoritos e 26 testes automatizados.`
  - Tech: `Kotlin`, `Jetpack Compose`, `MapLibre`
  - Link: `https://github.com/gabrielcsdias/PoaBus`
  - Imagem: `/images/projects/poabus.webp`
- Case 3 — **Infinite Tic Tac Toe** · tag `Tempo real`
  - `Jogo multiplayer com estado sincronizado.`
  - Problema: `Sincronizar partidas em tempo real sem travar.`
  - Solução: `Frontend React/Next, backend Node/Express e lógica de partida compartilhada.`
  - Tech: `React`, `Next.js`, `TypeScript`, `Node.js`, `Express`
  - Links: demo `https://infinite-ttt-online.vercel.app/`, código `https://github.com/gabrielcsdias/infinite-tic-tac-toe-front`
- Case 4 — **TrackPath** · tag `Integração de API`
  - `Busca e organização de mídia.`
  - Problema: `Dados espalhados e busca lenta.`
  - Solução: `Next.js, API de normalização e busca com debounce.`
  - Tech: `Next.js`, `React`, `TypeScript`, `Tailwind CSS`
  - Link: `https://github.com/gabrielcsdias/TrackPath`
- Empresas (subseção): título `Empresas com quem já trabalhei`; nota `Projetos e integrações desenvolvidos via OB9, entre 2024 e 2026.`; manter os 6 logos e descrições atuais.

### Processo — 03
- Título: `Como funciona`
- Intro: `Um processo simples, com você acompanhando cada etapa.`
- Etapas:
  1. `Conversa` — `20 minutos para entender o problema, o prazo e o orçamento. Eu digo o que faz sentido e o que não faz.`
  2. `Proposta` — `Escopo, prazo e investimento fechados por escrito. Sem surpresa no meio do caminho.`
  3. `Conteúdo e design` — `Estrutura, textos e layout aprovados por você antes de virar código.`
  4. `Desenvolvimento` — `Entregas semanais e ambiente de teste para acompanhar de perto.`
  5. `Entrega e suporte` — `Site no ar, treinamento e 30 dias de ajustes inclusos. Manutenção opcional depois.`

### Sobre — 04
- Título: `Sobre`
- Parágrafos:
  1. `Sou Gabriel Costa, desenvolvedor full stack em Porto Alegre. Trabalho com React, Next.js, C# e .NET, construindo sites, sistemas e integrações que rodam em produção.`
  2. `Desde 2024 atuo como PJ na OB9, em produtos para hotéis, educação, logística e ERP. Antes disso, passei por atendimento e rotinas administrativas — o que me ajudou a entender que tecnologia só serve quando resolve um problema de gente.`
  3. `Meu jeito de trabalhar: escopo claro, entregas semanais e contato direto comigo. Você não fala com um comercial e depois descobre que o projeto foi para outra pessoa.`
- Manter formação e stack, mas com menos destaque que Serviços/Projetos.
- Microcopy: `Atendimento direto comigo` · `Porto Alegre e remoto`.
- O terminal pode ser removido ou virar um detalhe pequeno no Sobre; **não pode ser a primeira impressão**.

### FAQ — 05
- Título: `Perguntas frequentes`
- 1. **Quanto custa um site?** `Depende do escopo. Depois de uma conversa de 20 minutos, envio uma proposta com escopo, prazo e investimento fechados. Sem taxa escondida.`
- 2. **Em quanto tempo fica pronto?** `Landing pages costumam levar de 1 a 2 semanas; sites com agendamento, de 3 a 5; sistemas sob medida, a partir de 4 semanas. O prazo exato entra na proposta.`
- 3. **Preciso ter logo, fotos e textos?** `Não. Se você já tem, uso o que existe. Se não, a gente estrutura o conteúdo junto e você aprova antes de publicar.`
- 4. **O site é meu?** `Sim. Domínio, hospedagem e código ficam no seu nome. Você não fica preso a mim nem a uma plataforma.`
- 5. **Quem cuida da manutenção?** `Você pode atualizar sozinho depois do treinamento ou contratar um plano de manutenção. O que for combinado fica por escrito.`
- 6. **Você atende fora de Porto Alegre?** `Sim. Atendo remoto em todo o Brasil, com reuniões por vídeo e WhatsApp.`
- 7. **E a LGPD?** `Seus dados são usados apenas para responder ao contato. O site pode incluir política de privacidade, consentimento e boas práticas de segurança.`

### Contato — 06
- Título: `Vamos começar?`
- Intro: `Me conte em duas linhas o que seu negócio precisa. Respondo em até 1 dia útil com os próximos passos — sem compromisso.`
- CTA primário: `Falar no WhatsApp`
- CTA secundário: `Enviar e-mail`
- Canais: `WhatsApp`, `E-mail`, `LinkedIn`, `GitHub`
- Nota: `Atendimento direto comigo. Seus dados são usados apenas para responder ao contato.` + link `Política de privacidade`.

### Footer
- `Porto Alegre · RS · atendimento remoto`
- `Sites e sistemas para pequenos negócios.`
- `Política de privacidade`
- Copyright atual.

### `/privacidade`
Página curta, PT + EN:
- Quem é o responsável (Gabriel Costa, contato `gc7601700@gmail.com`).
- Quais dados: nome, e-mail, telefone e mensagem enviados voluntariamente por WhatsApp/e-mail.
- Finalidade: responder ao contato e elaborar proposta.
- Compartilhamento: não vende nem compartilha dados; usa apenas serviços de hospedagem/e-mail necessários.
- Retenção: enquanto durar a conversa/projeto; exclusão mediante pedido.
- Direitos: acesso, correção e exclusão pelo e-mail de contato.
- Cookies: apenas a preferência de idioma (`locale`); sem analytics nem rastreamento.
- Última atualização: novembro de 2026.

## Direção visual

- Manter dark, mas com **menos glass/glow e mais hierarquia editorial**. Roxo como acento, não como decoração em tudo.
- Reduzir (ou remover) a estética "janela de código": sem `.tsx` nos cards, sem bolinhas de macOS como elemento dominante, sem numeração "01." gritante.
- Tipografia: Geist para texto, JetBrains Mono só em labels/tags curtas. Corpo confortável no mobile (mín. 16 px).
- Hero assimétrico no desktop (texto + cartão "O que eu resolvo"), empilhado no mobile, CTA acima da dobra.
- Serviços em grid 2×2; cases em cards com tag, problema/solução e links; processo em timeline; FAQ em `<details>` nativo ou acordeão acessível.
- Contraste: corrigir os botões (roxo/vermelho com texto branco) e `text-primary` sobre fundo escuro. Alvo Lighthouse a11y 100.
- Imagens: `next/image` com `sizes`, lazy abaixo da dobra, capas CSS para TrackPath. PoaBus já está em WebP 1600×900.
- Mobile: reduzir altura total, menu com CTA visível, alvos de toque ≥44 px, sem overflow horizontal.

## Técnico

- Atualizar `src/lib/data.ts`: `socials.whatsapp`, mensagem por idioma, `projectImages` com PoaBus.
- Atualizar `src/i18n/dictionaries/pt.ts` e `en.ts` com toda a copy nova (tradução fiel; não invente claims).
- `src/app/page.tsx`: nova ordem de seções.
- `src/app/layout.tsx`: metadata nova + JSON-LD `ProfessionalService` (nome, url, email, telefone, areaServed, sameAs) + OG image.
- `src/app/sitemap.ts`: incluir `/privacidade`.
- Criar `src/app/privacidade/page.tsx` (com `LocaleProvider`).
- Criar componentes de seção em `src/components/sections/`.
- Ajustar `Button` para contraste e `aria`.
- Manter `LanguageToggle`, `Background`, `SectionHeading` (corrigir o bug de `[&>span]:hidden` que esconde o título de Contato; se o heading sumir, o problema é esse).
- OG image: se der, gerar `public/og.png` 1200×630 com marca + posicionamento; senão, avisar.
- Não rodar `npm run build` (o dev server está ativo). Validar com `npx tsc --noEmit` e `npm run lint`.

## Critérios de aceite

- [ ] Em 5 segundos, um dono de padaria entende que o Gabriel faz site/sistema para o negócio dele.
- [ ] WhatsApp é o CTA mais visível no hero, header e contato, com mensagem pronta.
- [ ] Serviços, processo, FAQ e cases existem e são escaneáveis no mobile.
- [ ] PoaBus aparece com imagem, stack e link do GitHub.
- [ ] Nenhum número, depoimento ou preço inventado.
- [ ] PT e EN completos, sem chave faltando e sem texto em inglês no PT.
- [ ] `npx tsc --noEmit` e `npm run lint` com exit 0.
- [ ] Sem overflow horizontal em 390 px e 1440 px; sem erros no console.
- [ ] Contraste ≥4,5:1 nos CTAs e textos pequenos.
- [ ] Título "Contato" renderiza.

## Entrega

Ao terminar, informe: arquivos alterados/criados, decisões visuais, o que ficou pendente e os resultados de `tsc`/`lint`. Não mexa em `reports/`.
