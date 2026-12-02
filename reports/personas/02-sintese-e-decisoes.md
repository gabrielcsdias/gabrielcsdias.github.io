# Síntese do painel e decisões de ajuste

## Placar

| Agente | Negócio | Nota | Veredito |
| --- | --- | ---: | --- |
| Iracema | Padaria | 4/10 | Talvez |
| Rafael | Advocacia | 3/10 | Talvez |
| Marina | Arquitetura | 4/10 | Talvez (só como executor) |
| Cláudio | Oficina | 4/10 | Talvez |
| Ana Beatriz | Clínica | 6/10 | Talvez |
| Lucas | Startup SaaS | 6/10 | Talvez |

**Média: 4,5/10. Nenhum "contrataria"; nenhum "não".** O portfólio passa competência técnica e some quando o cliente tenta decidir.

## Convergências (quantas personas apontaram)

1. **A primeira tela fala com dev/recrutador, não com dono de negócio** — 6/6.
2. **Terminal, `<gabriel.costa />` e jargão assustam ou afastam** — 6/6.
3. **Falta oferta clara: serviços, escopo, prazo, investimento** — 6/6.
4. **Contato só por e-mail/telefone, sem WhatsApp nem formulário** — 6/6.
5. **Projetos sem problema → solução → resultado; projetos de lazer diluem a relevância** — 5/6.
6. **Falta prova: depoimentos, cases, métricas, resultado** — 6/6.
7. **Mobile longo (~8.000 px), CTA tarde, controles pequenos** — 5/6.
8. **Logos de clientes sem contexto (o que ele fez?)** — 3/6.
9. **LGPD/privacidade/segurança ausentes** — 2/6.
10. **Estética "template de dev", pouco editorial** — 1/6 (Marina, com peso alto).
11. **Gmail pessoal e sem domínio próprio** — 2/6.
12. **Sem OG image / preview ruim ao compartilhar** — 1/6.

## Decisões

### Posicionamento
- De "Desenvolvedor Full Stack disponível para oportunidades" para **"Sites e sistemas sob medida para pequenos negócios"**.
- Full stack continua como credibilidade, não como proposta de valor.
- Público explícito: comércio local, clínicas, escritórios, oficinas, estúdios e startups.

### Oferta
- Nova seção **Serviços** com 4 frentes: site institucional/landing, catálogo e pedidos, agendamento/área do cliente, sistema sob medida e integrações.
- Cada frente com "para quem", o que está incluso e prazo típico.
- **Investimento sem número inventado**: proposta fechada após conversa, sem taxa escondida. Números ficam pendentes de decisão do Gabriel.
- Nova seção **Como funciona** em 5 etapas, com entregas semanais.
- **FAQ** respondendo preço, prazo, conteúdo, propriedade, manutenção, atendimento remoto e LGPD.

### Conversão
- CTA primário vira **WhatsApp com mensagem pronta**; e-mail fica como alternativa.
- Header com botão "Pedir orçamento" visível também no mobile.
- Contato com promessa de resposta em até 1 dia útil (**confirmar com o Gabriel**), atendimento direto e nota de privacidade.
- Cases com links de demo/código quando existem; sem botão vazio.

### Prova
- Projetos reescritos como **problema → solução → stack → status**.
- **PoaBus entra** como case mobile/tempo real: Kotlin, Compose, MapLibre, GPS a cada 15 s, ETA local, 26 testes JVM. Imagem em `public/images/projects/poabus.webp`.
- Integrações passam a ser **"Empresas com quem já trabalhei (via OB9)"**, com o que foi feito e um aviso claro sobre o contexto.
- **Nada de depoimento, métrica ou preço inventado.** O que não existe fica de fora.

### Experiência
- Hero sem terminal como primeira impressão; terminal pode sobreviver como detalhe secundário no Sobre ou sair.
- Remover sufixos `.tsx`, janelinha de macOS e numeração "01." como linguagem dominante.
- Mobile: reduzir altura, CTA no topo, controles com área de toque adequada.
- Contraste: corrigir botões roxos/vermelhos (3,76–3,95:1) e `text-primary` sobre fundo escuro (4,38:1) para ≥4,5:1.
- Dark mode mantido, com menos glass/glow e mais hierarquia editorial.
- OG image 1200×630 e metadados atualizados.

### LGPD
- Página `/privacidade` curta: dados coletados no contato, finalidade, compartilhamento, retenção, direitos e cookies (apenas preferência de idioma). Link no footer e no contato.

## Pendências que dependem do Gabriel

1. **Faixas de preço** — 4 personas pediram. Sem valores, a seção explica o modelo, mas não quebra a objeção.
2. **Depoimentos reais** — 6 personas pediram. Não serão inventados.
3. **E-mail profissional/domínio** — o Gmail foi lido como amador por 2 personas. Não dá para inventar; fica como recomendação.
4. **Prazo de resposta e política de manutenção** — usar "1 dia útil" e "30 dias de ajustes" como padrão e confirmar depois.
5. **Métricas de cases** — se existirem (tempo de entrega, usuários, conversão), entram depois.
