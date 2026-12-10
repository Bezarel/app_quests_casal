# Quests do Casal 💖

Protótipo standalone do app de quests do casal: a namorada vira uma **NPC** que dá quests, avalia cada uma de **1 a 5 estrelas** e o namorado sobe de nível, ganha moedas e veste o boneco dela com skins e bijuterias.

Versão simples, mobile-first, feita para rodar em qualquer celular ou computador sem instalar nada.

## Como funciona

- **Palco** — A NPC (padrão **Luna**, nome editável) aparece num palco com um boneco em SVG. Ela entrega quests prontas (ex.: *Café da manhã na cama*, 30 pontos-base) ou criadas à mão por você.
- **Avaliação** — Ao tocar em **"Fiz essa!"**, a NPC avalia a quest de 1 a 5 estrelas. Pontos ganhos = **pontos-base × estrelas**. Cada estrela também rende **R$ 0,05** em moedas na carteira.
- **Nível** — A cada 100 pontos você sobe de nível (ex.: 120 pontos = nível 2, com 20/100 para o próximo). A média das avaliações também aparece no palco.
- **Loja** — Skins das **4 estações** (Primavera, Verão, Outono e Inverno) que mudam as cores e o cenário do boneco. Bijuterias **a partir de R$ 0,10** (brinco, tiara, colar, óculos de coração, chapéu, cachecol e coroa) que vestem o boneco de verdade. Comprar desconta da carteira; equipar e desequipar funcionam.
- **Fotos de verdade** — Os dois podem colocar a foto real no lugar do boneco: a foto dela aparece no palco e a sua no ranking. Cada foto tem privacidade própria: **só meu amor** (só o casal vê) ou **todo mundo** (aparece no ranking global). As fotos são reduzidas automaticamente e ficam salvas só no navegador do celular.
- **Bijuterias de verdade** — Seção na Loja com peças reais e preços verificados em 10/12/2026: colar de corações dourado da C&A (R$ 35,99), brinco clássico de pérola da Magazine Luiza (R$ 68,59) e pulseira batimento coração da Magazine Luiza (R$ 21,90). Os links são reais, mas **ainda não geram comissão**: para ganhar, cadastre-se no programa de afiliados de cada loja (ex.: Shopee Afiliados, Amazon Associados e os programas de afiliados das lojas) e troque o link pelo seu link de afiliado — dá para ser afiliado de vários jeitos ao mesmo tempo, cada produto com o link de um lugar diferente. Use o formulário "Adicionar meu link de afiliado" no app para colocar os seus produtos com nome, loja, preço e link. Dois produtos do Mercado Livre foram descartados porque o site bloqueou a verificação com tela de login.
- **Ranking** — Abas **Cidade / Estado / País** com a sua pontuação real destacada entre casais de **demonstração** (claramente rotulados como tal).
- **Planos** — Grátis por 3 meses com anúncios, Ingresso de **R$ 10** e Premium de **R$ 15/mês** sem anúncios. Neste protótipo os planos são pagos com as **moedas do jogo** — sem dinheiro real.
- **Simulador do efeito manada** — Na aba Planos, simule a receita com os preços reais do modelo: usuários × ingresso (R$ 10) + assinantes × mensalidade (R$ 15) + vendas de bijuteria × comissão.
- **Histórico** — Todas as quests concluídas, com as estrelas recebidas e as falas da NPC.

Tudo é salvo no navegador (**localStorage**): pontos, moedas, inventário, skin equipada, plano e histórico continuam lá quando você reabrir o app.

## Como abrir localmente

**Opção 1 — duplo clique:**
Abra o arquivo `index.html` no navegador (Chrome, Edge, Firefox ou Safari).

**Opção 2 — servidor local (recomendado):**
```bash
cd app-quests-casal
python3 -m http.server 8000
```
Depois abra `http://localhost:8000` no navegador do celular ou do computador.

Não precisa instalar nada. Não há frameworks externos nem CDNs — tudo é autocontido.

## Estrutura dos arquivos

| Arquivo | O que contém |
|---|---|
| `index.html` | A página inteira: palco com o boneco em SVG, quests, loja, ranking, planos, simulador e histórico. |
| `style.css` | Todo o visual: layout mobile-first, temas das 4 estações, barra de nível, cards e navegação inferior. |
| `app.js` | Toda a lógica: estado salvo em `localStorage`, avaliação da NPC (1–5 estrelas), pontos, moedas, loja, ranking, planos e simulador. |
| `README.md` | Este arquivo. |

## Modelo de negócio

- **Ingresso:** R$ 10 para ter acesso ao app pago.
- **Plano grátis:** 3 meses grátis com anúncios.
- **Premium:** R$ 15/mês, sem anúncios.
- **Loja:** itens para o boneco a partir de R$ 0,10 e skins das 4 estações.
- **Bijuterias:** comissão pequena por venda (ex.: ~R$ 1 por peça), que com o **efeito manada** — muitos casais comprando ao mesmo tempo — vira uma receita relevante.

## Observação

Este é um **protótipo** para validar a ideia. Os casais do ranking são fictícios (demonstração), os planos usam moedas do jogo e nenhum pagamento real é processado. O ranking público entre casais deve ser **opt-in** (só participa quem quiser) e respeitar o consentimento dos dois.
