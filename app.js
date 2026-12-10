/* ============================================================
   Quests do Casal — protótipo standalone
   Tudo salvo em localStorage. Sem frameworks, sem CDNs.
   Moedas em centavos (inteiros) para evitar erro de float.
   ============================================================ */

'use strict';

var CHAVE = 'questsCasalState_v1';
var MOEDA_POR_ESTRELA = 5; // R$ 0,05 por estrela

/* ---------------- Dados fixos ---------------- */

var QUESTS_PRONTAS = [
  { id: 'q1', nome: 'Café da manhã na cama', pontos: 30 },
  { id: 'q2', nome: 'Massagem de 10 minutos', pontos: 25 },
  { id: 'q3', nome: 'Dançar uma música juntos', pontos: 20 },
  { id: 'q4', nome: 'Escrever um bilhete de amor', pontos: 15 },
  { id: 'q5', nome: 'Cozinhar o jantar juntos', pontos: 35 },
  { id: 'q6', nome: 'Piquenique no parque', pontos: 40 },
  { id: 'q7', nome: 'Maratona de filme com pipoca', pontos: 20 },
  { id: 'q8', nome: 'Banho de espuma a dois', pontos: 30 }
];

var SHOP = [
  { id: 'skin-primavera', tipo: 'skin', nome: 'Skin Primavera', emoji: '🌸', preco: 0,   season: 'primavera', desc: 'Flores, rosa e verde.' },
  { id: 'skin-verao',     tipo: 'skin', nome: 'Skin Verão',     emoji: '☀️', preco: 100, season: 'verao',     desc: 'Sol, amarelo e laranja.' },
  { id: 'skin-outono',    tipo: 'skin', nome: 'Skin Outono',    emoji: '🍂', preco: 100, season: 'outono',    desc: 'Folhas e tons terrosos.' },
  { id: 'skin-inverno',   tipo: 'skin', nome: 'Skin Inverno',   emoji: '❄️', preco: 100, season: 'inverno',   desc: 'Neve e azul gelado.' },
  { id: 'brinco',   tipo: 'item', nome: 'Brinco de Coração',   emoji: '💗', preco: 10, slot: 'orelha',  svg: 'jw-brinco',   desc: 'Brinquinho de coração.' },
  { id: 'tiara',    tipo: 'item', nome: 'Tiara Floral',        emoji: '🌼', preco: 20, slot: 'cabeca',  svg: 'jw-tiara',    desc: 'Tiara delicada de flores.' },
  { id: 'colar',    tipo: 'item', nome: 'Colar de Pérola',     emoji: '📿', preco: 30, slot: 'pescoco', svg: 'jw-colar',    desc: 'Colarzinho de pérolas.' },
  { id: 'oculos',   tipo: 'item', nome: 'Óculos de Coração',   emoji: '😍', preco: 25, slot: 'rosto',   svg: 'jw-oculos',   desc: 'Óculos em forma de coração.' },
  { id: 'chapeu',   tipo: 'item', nome: 'Chapéu de Sol',       emoji: '👒', preco: 40, slot: 'cabeca',  svg: 'jw-chapeu',   desc: 'Chapéu amarelo de verão.' },
  { id: 'cachecol', tipo: 'item', nome: 'Cachecol Quentinho',  emoji: '🧣', preco: 35, slot: 'pescoco', svg: 'jw-cachecol', desc: 'Cachecol vermelho quentinho.' },
  { id: 'coroa',    tipo: 'item', nome: 'Coroa Dourada',       emoji: '👑', preco: 50, slot: 'cabeca',  svg: 'jw-coroa',    desc: 'Coroa dourada de princesa.' }
];

var CENARIOS = {
  primavera: '🌸 🌷 🌸',
  verao: '☀️ 🌊 ☀️',
  outono: '🍂 🍁 🍂',
  inverno: '❄️ ⛄ ❄️'
};

/* Falas da NPC por avaliação (1 a 5 estrelas) */
var FALAS = {
  5: ['Perfeito! Você é o melhor namorado do mundo! 💖', 'Uau! Nota máxima! Eu te amo cada dia mais! 😍'],
  4: ['Adorei! Você se esforçou de verdade! 💕', 'Que lindo! Quase perfeito, amor! 🥰'],
  3: ['Foi bom! Na próxima capricha mais, tá? 😘', 'Gostei! Dá pra melhorar um pouquinho. 💗'],
  2: ['Hmm... dá pra melhorar, meu bem. 😅', 'Valeu a tentativa! Tenta de novo com mais carinho. 💛'],
  1: ['Sério isso? Tenta de novo, vai! 🙈', 'Nota 1... mas eu te amo mesmo assim. 😂']
};

/* Casais de demonstração do ranking */
var RANKING_DEMO = {
  cidade: { nome: 'Areia', lista: [['Casal Silva', 320], ['Ana & Bruno', 280], ['Lu & Rafa', 150], ['Mari & João', 90]] },
  estado: { nome: 'Paraíba', lista: [['Casal Silva', 1250], ['Ana & Bruno', 980], ['Bia & Caio', 720], ['Lu & Rafa', 540], ['Mari & João', 310]] },
  pais:   { nome: 'Brasil', lista: [['Casal Silva', 5400], ['Ana & Bruno', 4100], ['Bia & Caio', 3600], ['Lu & Rafa', 2900], ['Mari & João', 1800], ['Duda & Léo', 1200]] }
};

var PRECO_INGRESSO = 1000;  // R$ 10,00 em centavos
var PRECO_PREMIUM = 1500;   // R$ 15,00 em centavos

/* Bijuterias reais — produtos verificados em 10/12/2026 (ainda sem código de afiliado) */
var AFILIADOS_EXEMPLO = [
  { nome: 'Colar Corrente com Corações Dourado', loja: 'C&A', preco: 3599, link: 'https://www.cea.com.br/colar-corrente-com-coracoes-dourado-1075911-ouro/p?idsku=6293148', afiliado: false, meu: false },
  { nome: 'Brinco Clássico Pérola Revestido em Ouro', loja: 'Magazine Luiza', preco: 6859, link: 'https://www.magazineluiza.com.br/brinco-classico-perola-revestido-em-ouro-vl-accessoires/p/de00898b66/md/bric/', afiliado: false, meu: false },
  { nome: 'Pulseira Feminina Batimento Coração', loja: 'Magazine Luiza', preco: 2190, link: 'https://www.magazineluiza.com.br/pulseira-feminina-batimento-coracao-amor-exclusivo-wb/p/ea8d049747/md/pueb/', afiliado: false, meu: false }
];

/* ---------------- Estado ---------------- */

function estadoInicial() {
  return {
    npcNome: 'Luna',
    pontos: 0,
    moedas: 0,               // centavos
    avaliacoes: [],          // estrelas recebidas
    questsCriadas: [],       // {id, nome, pontos}
    historico: [],           // {quest, estrelas, pontos, moedas, fala, data}
    inventario: ['skin-primavera'],
    skin: 'primavera',
    equipados: { orelha: null, cabeca: null, pescoco: null, rosto: null },
    plano: 'gratis',
    regiaoRanking: 'cidade',
    fotoNPC: null,           // foto real dela (dataURL, reduzida)
    fotoEu: null,            // minha foto real (dataURL, reduzida)
    privNPC: 'parceiro',     // 'parceiro' = só meu amor vê | 'global' = todo mundo vê
    privEu: 'parceiro',
    afiliados: []            // links de afiliado adicionados por mim
  };
}

var estado = estadoInicial();

function carregar() {
  try {
    var salvo = localStorage.getItem(CHAVE);
    if (salvo) {
      var s = JSON.parse(salvo);
      estado = Object.assign(estadoInicial(), s);
      estado.equipados = Object.assign({ orelha: null, cabeca: null, pescoco: null, rosto: null }, s.equipados || {});
    }
  } catch (e) { /* dados corrompidos: começa do zero */ }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* armazenamento cheio/bloqueado */ }
}

/* ---------------- Utilidades ---------------- */

function $(id) { return document.getElementById(id); }
function fmt(centavos) {
  return (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function estrelasTexto(n) {
  var s = '';
  for (var i = 0; i < 5; i++) s += (i < n) ? '★' : '☆';
  return s;
}
function pontosParaNivel(nivel) {
  // pontos acumulados para chegar ao nível: 100, 300, 600, 1000... (cada nível exige 100 a mais que o anterior)
  return 50 * nivel * (nivel - 1);
}
function nivelAtual() {
  var n = 1;
  while (estado.pontos >= pontosParaNivel(n + 1)) n++;
  return n;
}
function progressoNivel() {
  var nivel = nivelAtual();
  var atual = pontosParaNivel(nivel);
  var proximo = pontosParaNivel(nivel + 1);
  return { feito: estado.pontos - atual, falta: proximo - atual };
}
function mediaAvaliacoes() {
  if (!estado.avaliacoes.length) return null;
  var soma = estado.avaliacoes.reduce(function (a, b) { return a + b; }, 0);
  return (soma / estado.avaliacoes.length).toFixed(1).replace('.', ',');
}
function todasQuests() { return QUESTS_PRONTAS.concat(estado.questsCriadas); }
function itemPorId(id) {
  for (var i = 0; i < SHOP.length; i++) if (SHOP[i].id === id) return SHOP[i];
  return null;
}
function nomeNPC() { return estado.npcNome || 'Luna'; }
function falar(texto) { $('fala').textContent = texto; }

/* Avaliação da NPC: sorteio ponderado (mais chance de 4 e 5) */
function sortearEstrelas() {
  var bolsa = [3, 4, 4, 5, 5, 5, 4, 3, 5, 4, 2, 5];
  return bolsa[Math.floor(Math.random() * bolsa.length)];
}
function falaPara(estrelas) {
  var lista = FALAS[estrelas];
  return lista[Math.floor(Math.random() * lista.length)];
}

/* ---------------- Renderização ---------------- */

function renderCarteira() { $('carteira').textContent = fmt(estado.moedas); }

function renderStatus() {
  var prog = progressoNivel();
  $('nivel').textContent = nivelAtual();
  $('nivel-progresso').textContent = prog.feito + '/' + prog.falta + ' pts';
  $('barra-nivel').style.width = (prog.falta ? (prog.feito / prog.falta) * 100 : 100) + '%';
  $('pontos').textContent = estado.pontos;
  $('media').textContent = mediaAvaliacoes() ? mediaAvaliacoes() + ' ★' : '—';
}

function renderPalco() {
  var stage = $('stage');
  stage.setAttribute('data-season', estado.skin);
  $('cenario').textContent = CENARIOS[estado.skin] || '';
  document.querySelectorAll('.nome-npc-ref').forEach(function (el) { el.textContent = nomeNPC(); });
  $('nome-npc').value = nomeNPC();
  // bijuterias equipadas aparecem no boneco
  SHOP.forEach(function (item) {
    if (item.tipo !== 'item') return;
    var g = $(item.svg);
    if (!g) return;
    var equipado = estado.equipados[item.slot] === item.id;
    g.style.display = equipado ? '' : 'none';
  });
  // foto real da NPC substitui o boneco no palco (só quem usa o app vê o palco)
  var boneco = document.querySelector('.boneco');
  var fotoImg = $('foto-npc-img');
  var btnVoltar = $('voltar-boneco');
  if (estado.fotoNPC) {
    fotoImg.src = estado.fotoNPC;
    fotoImg.style.display = 'block';
    if (boneco) boneco.style.display = 'none';
    btnVoltar.style.display = 'inline-block';
  } else {
    fotoImg.style.display = 'none';
    if (boneco) boneco.style.display = 'block';
    btnVoltar.style.display = 'none';
  }
  // resumo da privacidade
  var resumo = $('priv-resumo');
  if (resumo) {
    var quemNPC = estado.privNPC === 'global' ? 'todo mundo no ranking 🌍' : 'só você 💕';
    var quemEu = estado.privEu === 'global' ? 'todo mundo no ranking 🌍' : 'só seu amor 💕';
    resumo.textContent = 'A foto dela é vista por ' + quemNPC + '. A sua foto é vista por ' + quemEu + '.';
  }
  // marca os radios de privacidade conforme o estado
  document.querySelectorAll('input[name="priv-npc"]').forEach(function (r) {
    r.checked = r.value === estado.privNPC;
  });
  document.querySelectorAll('input[name="priv-eu"]').forEach(function (r) {
    r.checked = r.value === estado.privEu;
  });
  // anúncio só no plano Grátis ou Ingresso
  $('anuncio').classList.toggle('oculto', estado.plano === 'premium');
}

function renderQuests() {
  var lista = $('lista-quests');
  lista.innerHTML = '';
  todasQuests().forEach(function (q) {
    var div = document.createElement('div');
    div.className = 'card quest';
    div.id = 'quest-' + q.id;
    div.innerHTML =
      '<div class="quest-info"><div class="quest-nome"></div>' +
      '<div class="quest-pontos"></div></div>' +
      '<button class="btn btn-rosa">Fiz essa!</button>';
    div.querySelector('.quest-nome').textContent = q.nome;
    div.querySelector('.quest-pontos').textContent = q.pontos + ' pontos-base × estrelas';
    div.querySelector('button').addEventListener('click', function () { concluirQuest(q, div); });
    lista.appendChild(div);
  });
}

function renderLoja() {
  var skins = $('lista-skins');
  var bijus = $('lista-bijus');
  skins.innerHTML = '';
  bijus.innerHTML = '';

  SHOP.forEach(function (item) {
    var div = document.createElement('div');
    var comprado = estado.inventario.indexOf(item.id) !== -1;
    var emUso = false;
    if (item.tipo === 'skin') emUso = estado.skin === item.season;
    else emUso = estado.equipados[item.slot] === item.id;
    div.className = 'card item-loja' + (emUso ? ' equipado' : '');
    var botao = '';
    if (item.tipo === 'skin') {
      botao = comprado
        ? (emUso ? '<button class="btn" disabled>Em uso ✓</button>' : '<button class="btn btn-verde">Usar skin</button>')
        : '<button class="btn btn-rosa">Comprar</button>';
    } else {
      botao = comprado
        ? (emUso ? '<button class="btn">Desequipar</button>' : '<button class="btn btn-verde">Equipar</button>')
        : '<button class="btn btn-rosa">Comprar</button>';
    }
    div.innerHTML =
      '<div class="item-emoji">' + item.emoji + '</div>' +
      '<div class="item-nome"></div>' +
      '<div class="item-desc"></div>' +
      '<div class="item-preco">' + (item.preco === 0 ? 'Grátis' : fmt(item.preco)) + '</div>' +
      (emUso ? '<span class="selo">EQUIPADO</span><br><br>' : '') + botao;
    div.querySelector('.item-nome').textContent = item.nome;
    div.querySelector('.item-desc').textContent = item.desc;
    div.querySelector('button').addEventListener('click', function () { acaoLoja(item); });
    (item.tipo === 'skin' ? skins : bijus).appendChild(div);
  });
}

function renderRanking() {
  var regiao = estado.regiaoRanking;
  var demo = RANKING_DEMO[regiao];
  $('regiao-nome').textContent = demo.nome;
  document.querySelectorAll('.aba-ranking').forEach(function (b) {
    b.classList.toggle('ativa', b.getAttribute('data-regiao') === regiao);
  });

  var linhas = demo.lista.map(function (c) {
    return { nome: c[0], pontos: c[1], voce: false, demo: true };
  });
  linhas.push({ nome: 'Você', pontos: estado.pontos, voce: true, demo: false });
  linhas.sort(function (a, b) { return b.pontos - a.pontos; });

  var ol = $('lista-ranking');
  ol.innerHTML = '';
  linhas.forEach(function (l, i) {
    var li = document.createElement('li');
    if (l.voce) li.className = 'voce';
    var medalha = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1) + 'º';
    li.innerHTML =
      '<span class="pos">' + medalha + '</span>' +
      '<span class="quem"><strong></strong><small>' + (l.voce ? 'você — pontuação real' : 'casal de demonstração') + '</small></span>' +
      '<span class="pts">' + l.pontos + ' pts</span>';
    li.querySelector('strong').textContent = l.nome;
    // minha foto real só aparece no ranking se eu escolhi "todo mundo"
    if (l.voce && estado.privEu === 'global' && estado.fotoEu) {
      var img = document.createElement('img');
      img.className = 'avatar-ranking';
      img.src = estado.fotoEu;
      img.alt = 'Minha foto';
      li.insertBefore(img, li.querySelector('.quem'));
    }
    ol.appendChild(li);
  });
}

/* Bijuterias reais com links de afiliado */
function renderAfiliados() {
  var lista = $('lista-afiliados');
  if (!lista) return;
  lista.innerHTML = '';
  var todos = AFILIADOS_EXEMPLO.concat(estado.afiliados);
  todos.forEach(function (p, idx) {
    var div = document.createElement('div');
    div.className = 'card item-loja';
    div.innerHTML =
      '<div class="item-emoji">💍</div>' +
      '<div class="item-nome"></div>' +
      '<div class="item-desc"></div>' +
      '<div class="item-preco">' + fmt(p.preco) + '</div>' +
      (p.afiliado ? '' : '<span class="selo">LINK REAL</span><br><br>') +
      '<a class="btn btn-rosa" href="' + p.link + '" target="_blank" rel="noopener">Comprar 💍</a>';
    div.querySelector('.item-nome').textContent = p.nome;
    div.querySelector('.item-desc').textContent = p.loja + (p.afiliado ? ' — seu link de afiliado' : ' — link real, ainda sem comissão');
    if (p.meu) {
      var remover = document.createElement('button');
      remover.className = 'btn btn-cinza btn-mini';
      remover.textContent = 'Remover';
      remover.style.marginTop = '8px';
      remover.addEventListener('click', function () {
        estado.afiliados.splice(idx - AFILIADOS_EXEMPLO.length, 1);
        salvar();
        renderAfiliados();
      });
      div.appendChild(remover);
    }
    lista.appendChild(div);
  });
}

function renderPlanos() {
  var nomes = { gratis: 'Grátis', ingresso: 'Ingresso (R$ 10)', premium: 'Premium (R$ 15/mês)' };
  $('plano-atual').textContent = nomes[estado.plano] || 'Grátis';
  document.querySelectorAll('[data-plano]').forEach(function (btn) {
    var plano = btn.getAttribute('data-plano');
    if (plano === estado.plano) {
      btn.disabled = true;
      btn.textContent = 'Plano atual';
    } else if (plano === 'gratis') {
      btn.disabled = false;
      btn.textContent = 'Voltar ao Grátis';
    } else {
      var preco = plano === 'ingresso' ? PRECO_INGRESSO : PRECO_PREMIUM;
      btn.disabled = estado.moedas < preco;
      btn.textContent = estado.moedas < preco
        ? 'Faltam moedas (' + fmt(preco) + ')'
        : (plano === 'ingresso' ? 'Comprar com moedas' : 'Assinar com moedas');
    }
  });
  renderSimulador();
}

function renderSimulador() {
  var usuarios = parseInt($('sim-usuarios').value, 10) || 0;
  var pct = parseFloat($('sim-assinantes').value) || 0;
  var vendas = parseInt($('sim-vendas').value, 10) || 0;
  var comissao = parseFloat($('sim-comissao').value.replace(',', '.')) || 0;

  var assinantes = Math.round(usuarios * pct / 100);
  var recIngressos = usuarios * 10;              // R$ 10 por usuário
  var recMensal = assinantes * 15;               // R$ 15 por assinante/mês
  var recComissoes = vendas * comissao;          // comissão por venda
  var total = recIngressos + recMensal + recComissoes;
  var recorrente = recMensal + recComissoes;

  $('sim-ingressos').textContent = fmt(Math.round(recIngressos * 100));
  $('sim-mensalidades').textContent = fmt(Math.round(recMensal * 100)) + '/mês';
  $('sim-comissoes').textContent = fmt(Math.round(recComissoes * 100)) + '/mês';
  $('sim-total').textContent = fmt(Math.round(total * 100));
  $('sim-recorrente').textContent = fmt(Math.round(recorrente * 100)) + '/mês';
}

function renderHistorico() {
  var lista = $('lista-historico');
  lista.innerHTML = '';
  if (!estado.historico.length) {
    lista.innerHTML = '<p class="dica">Nenhuma quest concluída ainda. Vai lá no palco e surpreende a ' + nomeNPC() + '! 💕</p>';
    return;
  }
  estado.historico.slice().reverse().forEach(function (h) {
    var div = document.createElement('div');
    div.className = 'card hist-item';
    var data = new Date(h.data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    div.innerHTML =
      '<div class="hist-topo"><strong></strong><span class="estrelas">' + estrelasTexto(h.estrelas) + '</span></div>' +
      '<div>+' + h.pontos + ' pts • +' + fmt(h.moedas) + '</div>' +
      '<div class="hist-fala"></div>' +
      '<div class="hist-data">' + data + '</div>';
    div.querySelector('strong').textContent = h.quest;
    div.querySelector('.hist-fala').textContent = '“' + h.fala + '” — ' + nomeNPC();
    lista.appendChild(div);
  });
}

function renderTudo() {
  renderCarteira();
  renderStatus();
  renderPalco();
  renderQuests();
  renderLoja();
  renderRanking();
  renderPlanos();
  renderHistorico();
  renderAfiliados();
}

/* ---------------- Ações ---------------- */

function concluirQuest(quest, cardEl) {
  if (cardEl.classList.contains('avaliando')) return;
  cardEl.classList.add('avaliando');
  falar(nomeNPC() + ' está avaliando sua quest... 👀');
  var btn = cardEl.querySelector('button');
  btn.disabled = true;

  setTimeout(function () {
    var estrelas = sortearEstrelas();
    var pontos = quest.pontos * estrelas;
    var moedas = estrelas * MOEDA_POR_ESTRELA;
    var fala = falaPara(estrelas);

    estado.pontos += pontos;
    estado.moedas += moedas;
    estado.avaliacoes.push(estrelas);
    estado.historico.push({
      quest: quest.nome, estrelas: estrelas, pontos: pontos,
      moedas: moedas, fala: fala, data: new Date().toISOString()
    });
    salvar();
    falar(fala + '  ' + estrelasTexto(estrelas) + '  (+' + pontos + ' pts, +' + fmt(moedas) + ')');
    renderTudo();
  }, 900);
}

function acaoLoja(item) {
  var comprado = estado.inventario.indexOf(item.id) !== -1;

  if (!comprado) {
    if (estado.moedas < item.preco) {
      falar('Ops! Faltam moedas para isso. Complete quests para ganhar mais! 🪙');
      return;
    }
    estado.moedas -= item.preco;
    estado.inventario.push(item.id);
    salvar();
    falar('Compra feita! ' + item.nome + ' agora é seu! 🎉');
    if (item.tipo === 'skin') { estado.skin = item.season; salvar(); }
    else { estado.equipados[item.slot] = item.id; salvar(); }
    renderTudo();
    return;
  }

  // já comprado: equipar / desequipar / usar
  if (item.tipo === 'skin') {
    estado.skin = item.season;
    salvar();
    falar('Skin ' + item.nome + ' aplicada! Olha o palco! ✨');
  } else {
    if (estado.equipados[item.slot] === item.id) {
      estado.equipados[item.slot] = null;
      salvar();
      falar('Você guardou: ' + item.nome + '.');
    } else {
      estado.equipados[item.slot] = item.id;
      salvar();
      falar('Você equipou: ' + item.nome + '! Ficou lindo no boneco! 💖');
    }
  }
  renderTudo();
}

function comprarPlano(plano) {
  if (plano === 'gratis') {
    estado.plano = 'gratis';
    salvar();
    falar('De volta ao plano Grátis. Os anúncios voltaram... 📢');
    renderTudo();
    return;
  }
  var preco = plano === 'ingresso' ? PRECO_INGRESSO : PRECO_PREMIUM;
  if (estado.moedas < preco) {
    falar('Faltam moedas para esse plano. Complete quests para juntar! 🪙');
    return;
  }
  estado.moedas -= preco;
  estado.plano = plano;
  salvar();
  falar(plano === 'premium'
    ? 'Você virou Premium! Sem anúncios, amor! 👑'
    : 'Ingresso comprado! Bem-vindo ao app pago! 🎟️');
  renderTudo();
}

/* ---------------- Navegação e eventos ---------------- */

document.querySelectorAll('.nav-inferior button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var aba = btn.getAttribute('data-aba');
    document.querySelectorAll('.nav-inferior button').forEach(function (b) {
      b.classList.toggle('ativo', b === btn);
    });
    document.querySelectorAll('main .aba').forEach(function (sec) {
      sec.classList.toggle('ativa', sec.id === 'tab-' + aba);
    });
    window.scrollTo({ top: 0 });
  });
});

document.querySelectorAll('.aba-ranking').forEach(function (btn) {
  btn.addEventListener('click', function () {
    estado.regiaoRanking = btn.getAttribute('data-regiao');
    salvar();
    renderRanking();
  });
});

document.querySelectorAll('[data-plano]').forEach(function (btn) {
  btn.addEventListener('click', function () { comprarPlano(btn.getAttribute('data-plano')); });
});

['sim-usuarios', 'sim-assinantes', 'sim-vendas', 'sim-comissao'].forEach(function (id) {
  $(id).addEventListener('input', renderSimulador);
});

$('nome-npc').addEventListener('change', function () {
  var nome = $('nome-npc').value.trim() || 'Luna';
  estado.npcNome = nome;
  $('nome-npc').value = nome;
  salvar();
  falar('Oi! Agora me chamo ' + nome + '! 💕');
  renderTudo();
});

$('form-quest').addEventListener('submit', function (e) {
  e.preventDefault();
  var nome = $('nova-quest-nome').value.trim();
  var pontos = parseInt($('nova-quest-pontos').value, 10);
  if (!nome || isNaN(pontos) || pontos < 5) return;
  estado.questsCriadas.push({ id: 'custom-' + Date.now(), nome: nome, pontos: pontos });
  salvar();
  $('nova-quest-nome').value = '';
  $('nova-quest-pontos').value = 20;
  falar('Nova quest criada: "' + nome + '"! Mal posso esperar! 😍');
  renderTudo();
});

$('limpar-historico').addEventListener('click', function () {
  if (!estado.historico.length) return;
  if (confirm('Apagar todo o histórico de quests concluídas?')) {
    estado.historico = [];
    salvar();
    renderHistorico();
  }
});

/* ---------------- Fotos e privacidade ---------------- */

/* Lê a foto, reduz para no máximo 320px e salva (cabe no armazenamento do navegador) */
function lerFoto(arquivo, chave, quem) {
  if (!arquivo || !arquivo.type || arquivo.type.indexOf('image/') !== 0) return;
  var leitor = new FileReader();
  leitor.onload = function (e) {
    var img = new Image();
    img.onload = function () {
      var max = 320;
      var escala = Math.min(1, max / Math.max(img.width, img.height));
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * escala);
      canvas.height = Math.round(img.height * escala);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      estado[chave] = canvas.toDataURL('image/jpeg', 0.8);
      salvar();
      falar('Foto de ' + quem + ' colocada! 📸');
      renderTudo();
    };
    img.src = e.target.result;
  };
  leitor.readAsDataURL(arquivo);
}

$('input-foto-npc').addEventListener('change', function () {
  lerFoto(this.files[0], 'fotoNPC', nomeNPC());
  this.value = '';
});
$('input-foto-eu').addEventListener('change', function () {
  lerFoto(this.files[0], 'fotoEu', 'você');
  this.value = '';
});
document.querySelectorAll('input[name="priv-npc"]').forEach(function (r) {
  r.addEventListener('change', function () {
    estado.privNPC = r.value;
    salvar();
    renderPalco();
  });
});
document.querySelectorAll('input[name="priv-eu"]').forEach(function (r) {
  r.addEventListener('change', function () {
    estado.privEu = r.value;
    salvar();
    renderPalco();
    renderRanking();
  });
});
$('voltar-boneco').addEventListener('click', function () {
  estado.fotoNPC = null;
  salvar();
  falar('De volta ao boneco! 🎭');
  renderTudo();
});

/* ---------------- Bijuterias reais (afiliados) ---------------- */

$('form-afiliado').addEventListener('submit', function (e) {
  e.preventDefault();
  var nome = $('af-nome').value.trim();
  var loja = $('af-loja').value.trim();
  var preco = Math.round(parseFloat($('af-preco').value.replace(',', '.')) * 100);
  var link = $('af-link').value.trim();
  if (!nome || !loja || isNaN(preco) || preco < 0 || !link) return;
  estado.afiliados.push({ nome: nome, loja: loja, preco: preco, link: link, afiliado: true, meu: true });
  salvar();
  $('af-nome').value = '';
  $('af-loja').value = '';
  $('af-preco').value = '';
  $('af-link').value = '';
  falar('Produto adicionado à loja de bijuterias reais! 💍');
  renderAfiliados();
});

/* ---------------- Início ---------------- */

/* Registra o service worker para instalar como app e funcionar offline */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () { /* sem SW: app segue normal */ });
  });
}

carregar();
renderTudo();
