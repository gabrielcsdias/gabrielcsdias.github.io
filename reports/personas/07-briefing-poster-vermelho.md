# Briefing — portfólio pôster preto/vermelho (referência do usuário)

O usuário rejeitou o "system design" editorial atual e anexou uma referência que prefere: portfólio pôster, preto, vermelho e branco, tipografia condensada enorme, retrato central, estatísticas, cards de projetos, processo com círculos vermelhos e painel de depoimento vermelho. Ele gosta de preto, vermelho e, em terceiro, roxo. Quer a foto dele no site.

## Direção

- **Conceito:** pôster de estúdio, não blog. Preto dominante, vermelho como ação/ênfase, branco quente no texto, roxo só como acento terciário (badge "conceito", hover).
- **Fontes:** **Anton** (display, caixa alta, enorme), **Instrument Sans** (texto), **Caveat** (script para "Olá, eu sou" e assinatura). Remover Newsreader e JetBrains Mono.
- **Paleta:**
  - fundo `#080808`
  - painel `#111111`
  - painel 2 `#171717`
  - branco quente `#F4F1E8`
  - cinza `#9A9A9A`
  - vermelho `#E11D2E`
  - vermelho fundo `#8E0F1B`
  - roxo `#7C3AED` (só badge/hover pontual)
  - fio `#2A2A2A`
- **Sem** glass, glow, gradiente, cards arredondados genéricos, trilho lateral, numeração editorial "01." em tudo.
- `themeColor #080808`, `colorScheme dark`.

## Foto

- Usar `public/images/gabriel-portrait.webp` (600×1067, duotone vermelho, já processada a partir da foto 117×208). É uma foto pequena; o tratamento de pôster disfarça. Não gerar rosto novo.
- Hero: retrato grande à direita/centro, `mask-image` de fade no pé; no mobile, pode ser camada de fundo atrás do nome com gradiente preto para manter o CTA acima da dobra.
- `alt="Gabriel Costa"`, `priority`.

## Estrutura da página

### Header
- Esquerda: `GABRIEL COSTA` em Anton 18–20px + `DESENVOLVEDOR FULL STACK` em vermelho 10–11px.
- Centro: nav `Projetos`, `Serviços`, `Processo`, `Sobre`, `Contato`.
- Direita: ponto vermelho + `DISPONÍVEL PARA FREELANCE`; CTA `Orçamento` em link vermelho.
- Sticky preto; mobile full-screen preto; CTA visível.

### Hero (100svh)
- Fundo preto.
- Palavra gigante `PORTFOLIO` atrás, Anton, ~22vw, vermelho escuro `#4A0A10` ou vermelho com opacidade, `aria-hidden`.
- Esquerda: `Olá, eu sou` em Caveat vermelho; `GABRIEL COSTA` em Anton branco, 7–8vw, 2 linhas; `DESENVOLVEDOR FULL STACK` vermelho; intro curta; CTA vermelho `Me conta o que você precisa` + outline `Ver projetos`; linha `DISPONÍVEL PARA FREELANCE` com ponto vermelho.
- Direita: retrato duotone; atrás do nome/retrato.
- Coluna de stats na direita/embaixo, com números Anton vermelhos e labels cinza:
  - `2024` — em produção desde
  - `06` — empresas via OB9
  - `06` — projetos no portfólio
  - São fatos; não inventar números.
- No mobile: palavra gigante no topo, retrato atrás, nome/role/intro/CTA por cima; stats em 3 colunas; CTA acima da dobra se possível.

### Projetos selecionados
- Título `PROJETOS SELECIONADOS` (Anton) + intro curta.
- Grid 3 colunas × 2 linhas (6 cards), mobile 1 coluna.
- Card:
  - imagem 16:10 (SchedFlow, PoaBus, Bonfa, Maraska, Infinite TTT, TrackPath).
  - número `01` vermelho, título Anton branco, categoria vermelha/cinza, seta.
  - resumo curto.
  - `<details>` "Ver estudo" com “O problema”, “O que eu fiz”, stack e links (demo/código). Mantém a grade alinhada no topo.
  - Hover: imagem scale 1.04, borda vermelha, título vermelho, seta 3px.
- **Bonfa** e **Maraska** entram como **projetos conceituais**, com badge roxo `CONCEITO` e tag `landing page · conceito`. Não apresentar como cliente.
- Nota abaixo do grid: `Bonfa e Maraska são projetos conceituais de portfólio. Não foram contratados ou publicados por clientes.`
- Imagens novas: `/images/projects/bonfa.webp`, `/images/projects/maraska.webp` (já geradas a partir das heros). PoaBus: `/images/projects/poabus.webp` (duas telas de mapa, sem teclado/rostos).

### Serviços + Processo + Painel vermelho
- Três colunas (mobile empilha).
- Esquerda: `O QUE EU FAÇO` com 4 linhas: Site institucional, Catálogo e pedidos, Agendamento, Sistema sob medida. Título + uma linha + prazo pequeno.
- Centro: `COMO FUNCIONA` com 5 etapas, círculos vermelhos numerados e ícones (conversa, proposta, conteúdo/design, desenvolvimento, entrega).
- Direita: painel vermelho `#8E0F1B` com a frase `Não entrego só um site. Entrego um problema resolvido.` + assinatura `Gabriel` em Caveat + `COMO EU PENSO`.
- Sem depoimentos falsos.

### Sobre + Formação + Skills
- Três colunas com labels vermelhas e fios:
  - Sobre: 3 parágrafos atuais.
  - Experiência + Formação: linhas compactas.
  - Tecnologias: lista/chips em Instrument Sans uppercase, sem mono.
- Manter o texto atual, adaptar ao espaço.

### Empresas
- Faixa compacta `EMPRESAS COM QUEM JÁ TRABALHEI` + nota `via OB9, 2024–2026`.
- 6 logos em tiles claros `#F4F1E8` (para os logos ficarem legíveis) ou diretamente em branco sobre preto; escolher o que ficar melhor, sem inventar clientes.

### FAQ
- `PERGUNTAS FREQUENTES` em 2 colunas; `<details>` com `+` vermelho; respostas atuais, curtas.

### Contato
- Fundo preto com bloco vermelho.
- Título enorme `VAMOS TRABALHAR JUNTOS.` (Anton, branco, ponto vermelho).
- Lead curta; lista WhatsApp, e-mail, LinkedIn, GitHub com ícones vermelhos; CTA vermelho `Abrir WhatsApp`.
- `Disponível para freelas` + nota de privacidade.
- Footer preto com fio vermelho, links e copyright.

## Movimento

- Hero: palavra gigante com `clip-path`/scale; retrato com reveal + scale 1.06→1; nome em linhas; stats/rules.
- Projetos: cards com stagger no scroll, uma vez; hover com zoom/borda.
- Processo: linha/etapas vermelhas; números acendem.
- Contato: título com wipe.
- Barra de progresso vermelha de 2px no topo.
- Manter `ScrollReveal`/GSAP; sem pin, sem scroll-jacking, sem parallax em texto.
- `prefers-reduced-motion`: tudo visível e estático.

## Conteúdo/dados

- Adicionar ao dicionário `projects.items`:
  - **Bonfa** — tag `landing page · conceito`, summary `Landing page para o cachorro-quente Bonfa, tradição de Porto Alegre.`, problem `Marca de 1993 sem site próprio e com a história espalhada em redes sociais.`, did `Landing page com história, cardápio, endereços e pedido no WhatsApp.`, tech `HTML, CSS, JavaScript, GSAP`, demo `https://bonfa-landing.vercel.app/`, `concept: true`.
  - **Maraska Lanches** — tag `landing page · conceito`, summary `Landing page para a lanchonete Maraska, especializada em Xis.`, problem `Cardápio extenso e pedidos espalhados no WhatsApp, sem uma página que apresente a marca.`, did `Página com cardápio por categoria, como pedir, entrega e pagamento.`, tech `HTML, CSS, JavaScript`, demo `https://maraska-lanches.vercel.app/`, `concept: true`.
- `projectImages` add Bonfa/Maraska.
- Manter SchedFlow, PoaBus, Infinite Tic Tac Toe, TrackPath.
- Stats: 2024, 06 empresas via OB9, 06 projetos no portfólio.
- Atualizar PT e EN com paridade total.
- Remover `hero.index`, `audience` e `projects.counterLabel` se não forem usados.

## Validação

- `npx tsc --noEmit`, `npm run lint`, `npm run build` exit 0.
- Playwright 1440/1280/1024/820/390/320: sem overflow, console limpo, header/menu e âncoras, cards, details, labels de conceito, foto carregada.
- Reduced motion.
- Contraste ≥4,5:1 em texto normal e ≥3:1 em display.
- Lighthouse 100 em a11y/boas práticas/SEO.
- Prints em `reports/personas/after4/` (desktop-full, mobile-full, mobile-home, projetos, hero).
- Não usar a imagem antiga do PoaBus com teclado/rostos.

## Entrega

Arquivos, decisões, saídas, pendências. Se a foto 117×208 ficar ruim em algum tamanho, diga e reduza o retrato em vez de inventar.
