/* =====================================================
   DATA PLANET — GAME.JS
   Todas as funções são globais (chamadas via onclick no HTML)
   ===================================================== */

/* ── ESTADO DO JOGO ── */
var nomeJogador     = 'ANÔNIMO';
var hpJogador       = 100;
var hpInimigo       = 100;
var perguntaIdx     = 0;
var respondido      = false;
var perguntasRodada = [];

/* ── SISTEMA DE NÍVEIS ── */
var nivelAtual = 1;
var totalNiveis = 5;

var niveis = [
  {
    numero: 1,
    nome: 'Tech Dump',
    mapa: 'mapa1.png',
    boss: 'boss1.gif',
    bossNome: 'GLITCH_BOT',
    dialogos: [
      { quem: 'boss',   texto: 'Hah! Você ousa entrar no Tech Dump? Seus dados serão meus!' },
      { quem: 'player', texto: 'Agente ' + '{{NOME}}' + '! Não recuo diante de sucata digital!' },
      { quem: 'boss',   texto: 'Prepare-se para ter seus dados corrompidos, humano!' },
      { quem: 'player', texto: 'Conheço a LGPD de ponta a ponta. Vou te destruir!' }
    ]
  },
  {
    numero: 2,
    nome: 'Server Graveyard',
    mapa: 'mapa2.png',
    boss: 'boss2.gif',
    bossNome: 'FIREWALL_BREAKER',
    dialogos: [
      { quem: 'player', texto: 'Este cemitério de servidores esconde muitos segredos...' },
      { quem: 'boss',   texto: 'FIREWALL_BREAKER! Nenhum dado sobrevive ao meu ataque!' },
      { quem: 'player', texto: 'Agente ' + '{{NOME}}' + '! A proteção de dados é minha missão!' },
      { quem: 'boss',   texto: 'Veremos isso quando eu varrer seus registros da existência!' }
    ]
  },
  {
    numero: 3,
    nome: 'Biblioteca Sombria',
    mapa: 'mapa3.png',
    boss: 'boss3.gif',
    bossNome: 'DATA_PHANTOM',
    dialogos: [
      { quem: 'boss',   texto: 'DATA_PHANTOM! Este acervo de dados pertence a mim!' },
      { quem: 'player', texto: 'Os dados dos cidadãos têm dono: seus próprios titulares!' },
      { quem: 'boss',   texto: 'Filosofia bonita para alguém prestes a ser deletado!' },
      { quem: 'player', texto: 'Agente ' + '{{NOME}}' + ' não desiste! Pela LGPD — vou te destruir!' }
    ]
  },
  {
    numero: 4,
    nome: 'Memory Void',
    mapa: 'mapa4.png',
    boss: 'boss4.gif',
    bossNome: 'CORRUPT_CORE',
    dialogos: [
      { quem: 'player', texto: 'O Memory Void... um lugar onde dados desaparecem para sempre.' },
      { quem: 'boss',   texto: 'CORRUPT_CORE! Eu sou o erro fatal que nenhum sistema sobrevive!' },
      { quem: 'player', texto: 'Agente ' + '{{NOME}}' + '! A privacidade digital não vai cair!' },
      { quem: 'boss',   texto: 'FATAL EXCEPTION! Seus dados serão meus — para sempre!' }
    ]
  },
  {
    numero: 5,
    nome: 'Reactor Core',
    mapa: 'mapa5.png',
    boss: 'boss5.gif',
    bossNome: 'OVERLORD_X',
    dialogos: [
      { quem: 'boss',   texto: 'OVERLORD_X! O núcleo de todos os dados. Eu controlo tudo!' },
      { quem: 'player', texto: 'Esta é a batalha final, Agente ' + '{{NOME}}' + '!' },
      { quem: 'boss',   texto: 'Nenhum agente jamais chegou tão longe. Hoje você termina!' },
      { quem: 'player', texto: 'Pela proteção de dados de todos — vou te destruir, OVERLORD_X!' }
    ]
  }
];

/* ── PERGUNTAS ── */
var todasPerguntas = [
  {
    texto: 'Qual lei brasileira regula a proteção de dados pessoais?',
    opcoes: ['LGPD', 'CDC', 'Marco Civil', 'GDPR'],
    correta: 0
  },
  {
    texto: 'O que significa o acrônimo LGPD?',
    opcoes: ['Lei Geral de Proteção de Dados', 'Lei Geral de Privacidade Digital', 'Lei Geral de Processamento de Dados', 'Lei Geral de Políticas Digitais'],
    correta: 0
  },
  {
    texto: 'Qual princípio diz que dados devem ser coletados apenas na quantidade necessária?',
    opcoes: ['Minimização', 'Transparência', 'Segurança', 'Necessidade'],
    correta: 0
  },
  {
    texto: 'Quem fiscaliza a LGPD no Brasil?',
    opcoes: ['ANPD', 'ANATEL', 'SERPRO', 'TCU'],
    correta: 0
  },
  {
    texto: 'O que é um dado sensível segundo a LGPD?',
    opcoes: ['Origem racial, saúde, biometria', 'Nome e e-mail', 'Endereço comercial', 'Número de telefone'],
    correta: 0
  },
  {
    texto: 'Qual a principal função do DPO (Data Protection Officer)?',
    opcoes: ['Garantir conformidade com leis de proteção de dados', 'Desenvolver sistemas de segurança', 'Auditar sistemas financeiros', 'Gerenciar equipes de TI'],
    correta: 0
  },
  {
    texto: 'O que é pseudonimização de dados?',
    opcoes: ['Substituir identificadores por pseudônimos reversíveis', 'Apagar dados permanentemente', 'Criptografar com chave pública', 'Anonimizar irreversivelmente'],
    correta: 0
  },
  {
    texto: 'Qual direito garante ao titular solicitar exclusão de seus dados?',
    opcoes: ['Direito à eliminação', 'Direito à portabilidade', 'Direito de acesso', 'Direito de retificação'],
    correta: 0
  },
  {
    texto: 'O que é a base legal do "legítimo interesse" na LGPD?',
    opcoes: ['Uso de dados para fins legítimos sem consentimento explícito', 'Interesse financeiro da empresa', 'Autorização judicial para coleta', 'Compartilhamento entre empresas parceiras'],
    correta: 0
  },
  {
    texto: 'Em quanto tempo uma empresa deve notificar a ANPD após incidente de segurança?',
    opcoes: ['Prazo razoável — recomendado 72 horas', '30 dias corridos', '7 dias úteis', 'Imediatamente, em tempo real'],
    correta: 0
  }
];

/* ── ROTEAMENTO ── */
function irPara(idTela) {
  document.querySelectorAll('.tela').forEach(function(t) {
    t.classList.remove('ativa');
  });
  var alvo = document.getElementById(idTela);
  if (alvo) alvo.classList.add('ativa');
}

/* ── CADASTRO ── */
function confirmarCadastro() {
  var input = document.getElementById('nome-jogador');
  var erro  = document.getElementById('erro-cadastro');
  var nome  = input ? input.value.trim() : '';

  if (!nome || nome.length < 2) {
    if (erro) { erro.textContent = nome ? 'O nome deve ter pelo menos 2 caracteres.' : 'Por favor, insira seu nome de agente.'; erro.style.display = 'block'; }
    if (input) input.focus();
    return;
  }

  if (erro) { erro.textContent = ''; erro.style.display = 'none'; }
  nomeJogador = nome.toUpperCase();

  var display = document.getElementById('nome-display');
  if (display) display.textContent = nomeJogador;

  irPara('tela-inicial');
}

/* ── NOVO JOGO / LOADING ── */
function iniciarNovoJogo() {
  nivelAtual = 1;
  irPara('tela-carregamento');

  var barra     = document.getElementById('barra-progresso');
  var container = document.getElementById('barra-container');
  var status    = document.getElementById('loading-status');
  var msgs      = ['Inicializando protocolos...', 'Carregando banco de dados...', 'Sincronizando agente...', 'Pronto para batalha!'];
  var prog      = 0;

  if (barra) barra.style.width = '0%';

  var iv = setInterval(function() {
    prog += Math.random() * 22 + 8;
    if (prog > 100) prog = 100;
    if (barra)     barra.style.width = prog + '%';
    if (container) container.setAttribute('aria-valuenow', Math.round(prog));
    if (status)    status.textContent = msgs[Math.min(Math.floor((prog / 100) * msgs.length), msgs.length - 1)];
    if (prog >= 100) { clearInterval(iv); setTimeout(function() { iniciarDialogoNivel(nivelAtual); }, 400); }
  }, 180);
}

/* ── DIÁLOGO PRÉ-NÍVEL ── */
var dialogoIndex = 0;
var dialogoNivelDados = null;

function iniciarDialogoNivel(num) {
  var nivel = niveis[num - 1];
  if (!nivel) { iniciarBatalha(); return; }

  dialogoNivelDados = nivel;
  dialogoIndex = 0;

  /* Configura header do diálogo */
  var nivelNumEl = document.getElementById('dialogo-nivel-num');
  var nivelNomeEl = document.getElementById('dialogo-nivel-nome');
  if (nivelNumEl) nivelNumEl.textContent = 'NÍVEL ' + nivel.numero + ' / ' + totalNiveis;
  if (nivelNomeEl) nivelNomeEl.textContent = nivel.nome.toUpperCase();

  /* Configura o mapa de fundo */
  var mapaEl = document.getElementById('dialogo-mapa');
  if (mapaEl) mapaEl.src = nivel.mapa;

  /* Configura os sprites */
  var bossEl = document.getElementById('dialogo-sprite-boss');
  var playerEl = document.getElementById('dialogo-sprite-player');
  if (bossEl) bossEl.src = nivel.boss;

  mostrarDialogoAtual();
  irPara('tela-dialogo');
}

function mostrarDialogoAtual() {
  var nivel = dialogoNivelDados;
  if (!nivel || dialogoIndex >= nivel.dialogos.length) {
    iniciarBatalha();
    return;
  }

  var dialogo = nivel.dialogos[dialogoIndex];
  var texto = dialogo.texto.replace('{{NOME}}', nomeJogador);
  var quem = dialogo.quem;

  var balaoEl = document.getElementById('dialogo-balao');
  var nomeBalaoEl = document.getElementById('dialogo-nome-balao');
  var textoBalaoEl = document.getElementById('dialogo-texto-balao');
  var bossSprite = document.getElementById('dialogo-sprite-boss-wrapper');
  var playerSprite = document.getElementById('dialogo-sprite-player-wrapper');

  /* Remove classes anteriores */
  if (balaoEl) {
    balaoEl.classList.remove('balao-boss', 'balao-player');
    balaoEl.classList.add(quem === 'boss' ? 'balao-boss' : 'balao-player');
  }

  /* Destaca o sprite que está falando */
  if (bossSprite)   bossSprite.classList.toggle('sprite-falando', quem === 'boss');
  if (playerSprite) playerSprite.classList.toggle('sprite-falando', quem === 'player');

  if (nomeBalaoEl) {
    nomeBalaoEl.textContent = quem === 'boss' ? nivel.bossNome : ('AGENTE ' + nomeJogador);
    nomeBalaoEl.className = 'dialogo-nome-balao ' + (quem === 'boss' ? 'nome-boss' : 'nome-player');
  }

  if (textoBalaoEl) {
    textoBalaoEl.textContent = '';
    digitarTexto(textoBalaoEl, texto, 28);
  }

  /* Progresso */
  var progEl = document.getElementById('dialogo-progresso');
  if (progEl) progEl.textContent = (dialogoIndex + 1) + ' / ' + nivel.dialogos.length;
}

function digitarTexto(el, texto, velocidade) {
  var i = 0;
  el.textContent = '';
  var iv = setInterval(function() {
    el.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(iv);
  }, velocidade);
}

function avancarDialogo() {
  dialogoIndex++;
  if (dialogoIndex >= dialogoNivelDados.dialogos.length) {
    iniciarBatalha();
  } else {
    mostrarDialogoAtual();
  }
}

function pularDialogo() {
  iniciarBatalha();
}

/* ── BATALHA ── */
function iniciarBatalha() {
  hpJogador   = 100;
  hpInimigo   = 100;
  perguntaIdx = 0;
  respondido  = false;
  perguntasRodada = todasPerguntas.slice().sort(function() { return Math.random() - 0.5; });

  var nivel = niveis[nivelAtual - 1];

  var nomeEl = document.getElementById('batalha-nome-jogador');
  if (nomeEl) nomeEl.textContent = nomeJogador;

  var nomeInimigoEl = document.getElementById('batalha-nome-inimigo');
  if (nomeInimigoEl) nomeInimigoEl.textContent = nivel ? nivel.bossNome : 'INIMIGO';

  /* Aplica mapa de fundo */
  var mapaFundoEl = document.getElementById('batalha-mapa-fundo');
  if (mapaFundoEl && nivel) mapaFundoEl.src = nivel.mapa;

  /* Aplica sprites */
  var bossImg = document.getElementById('batalha-sprite-inimigo-img');
  if (bossImg && nivel) bossImg.src = nivel.boss;

  /* Nível no HUD */
  var nivelHudEl = document.getElementById('batalha-nivel-hud');
  if (nivelHudEl && nivel) nivelHudEl.textContent = 'NÍVEL ' + nivel.numero + ': ' + nivel.nome.toUpperCase();

  atualizarHUD();
  carregarPergunta();
  irPara('tela-jogo');
}

function atualizarHUD() {
  var hpJEl = document.getElementById('batalha-hp-jogador');
  var hpIEl = document.getElementById('batalha-hp-inimigo');
  if (hpJEl) hpJEl.textContent = Math.max(0, hpJogador);
  if (hpIEl) hpIEl.textContent = Math.max(0, hpInimigo);
  atualizarBarra('batalha-bar-jogador', hpJogador, false);
  atualizarBarra('batalha-bar-inimigo', hpInimigo, true);
}

function atualizarBarra(id, hp, ehInimigo) {
  var barra = document.getElementById(id);
  if (!barra) return;
  var p = ehInimigo ? 'inimigo' : 'hp';
  barra.className = 'batalha-hp-barra';
  if      (hp <= 0)  barra.classList.add(p + '-zero');
  else if (hp <= 15) barra.classList.add(p + '-critico');
  else if (hp <= 30) barra.classList.add(p + '-baixo');
  else if (hp <= 60) barra.classList.add(p + '-medio');
  else               barra.classList.add(p + '-alto');
}

function carregarPergunta() {
  if (perguntaIdx >= perguntasRodada.length) { finalizarBatalha(true); return; }

  var dados    = perguntasRodada[perguntaIdx];
  respondido   = false;

  var textoEl  = document.getElementById('batalha-pergunta-texto');
  if (textoEl) textoEl.textContent = dados.texto;

  var feedback = document.getElementById('batalha-feedback');
  if (feedback) { feedback.textContent = ''; feedback.className = 'batalha-feedback'; }

  var container = document.getElementById('batalha-opcoes');
  if (!container) return;

  var letras   = ['A', 'B', 'C', 'D'];
  var indices  = [0, 1, 2, 3].sort(function() { return Math.random() - 0.5; });
  var novaCorreta = indices.indexOf(dados.correta);

  container.innerHTML = '';
  indices.forEach(function(idxOriginal, posicao) {
    var btn = document.createElement('button');
    btn.className = 'batalha-opcao';
    btn.innerHTML = '<span class="opcao-letra">' + letras[posicao] + '</span>' + dados.opcoes[idxOriginal];
    btn.onclick   = function() { responder(btn, posicao, novaCorreta, container); };
    container.appendChild(btn);
  });
}

function responder(btnClicado, posicao, correta, container) {
  if (respondido) return;
  respondido = true;

  var botoes   = container.querySelectorAll('.batalha-opcao');
  botoes.forEach(function(b) { b.disabled = true; });

  var acertou  = (posicao === correta);
  var feedback = document.getElementById('batalha-feedback');

  if (acertou) {
    btnClicado.classList.add('correta');
    if (feedback) { feedback.textContent = '✓ CORRETO! DANO CAUSADO AO INIMIGO!'; feedback.className = 'batalha-feedback feedback-acerto'; }
    hpInimigo -= 25;
    animarHit('batalha-sprite-inimigo');
  } else {
    btnClicado.classList.add('errada');
    if (botoes[correta]) botoes[correta].classList.add('correta');
    if (feedback) { feedback.textContent = '✗ ERRADO! VOCÊ SOFREU DANO!'; feedback.className = 'batalha-feedback feedback-erro'; }
    hpJogador -= 20;
    animarHit('batalha-sprite-jogador');
  }

  atualizarHUD();

  setTimeout(function() {
    if (hpJogador <= 0) { finalizarBatalha(false); return; }
    if (hpInimigo <= 0) {
      /* Venceu este nível */
      if (nivelAtual < totalNiveis) {
        mostrarVitoriaIntermediaria();
      } else {
        finalizarBatalha(true);
      }
      return;
    }
    perguntaIdx++;
    carregarPergunta();
  }, 1600);
}

function mostrarVitoriaIntermediaria() {
  var nivel = niveis[nivelAtual - 1];
  var icone  = document.getElementById('fim-icone');
  var titulo = document.getElementById('erro-titulo');
  var desc   = document.getElementById('erro-desc');
  var botoes = document.getElementById('erro-botoes');

  if (icone)  icone.textContent = '⚡';
  if (titulo) { titulo.textContent = 'NÍVEL ' + nivelAtual + ' VENCIDO!'; titulo.style.color = 'var(--cor-hp)'; titulo.style.textShadow = '0 0 12px var(--cor-hp)'; }
  if (desc)   desc.innerHTML = '<strong>' + nomeJogador + '</strong> derrotou <span style="color:var(--cor-perigo)">' + (nivel ? nivel.bossNome : 'INIMIGO') + '</span>!<br>Próximo nível: <strong>' + (nivelAtual + 1) + ' / ' + totalNiveis + '</strong>';

  if (botoes) {
    botoes.innerHTML = '<button class="btn btn-primario" onclick="proximoNivel()" aria-label="Próximo nível"><span aria-hidden="true">▶</span> PRÓXIMO NÍVEL</button>' +
      '<button class="btn btn-secundario" onclick="irPara(\'tela-inicial\')" aria-label="Voltar ao menu">◀ MENU</button>';
  }

  irPara('tela-erro');
}

function proximoNivel() {
  nivelAtual++;
  irPara('tela-carregamento');

  var barra     = document.getElementById('barra-progresso');
  var container = document.getElementById('barra-container');
  var status    = document.getElementById('loading-status');
  var nivel     = niveis[nivelAtual - 1];
  var msgs      = ['Inicializando nível ' + nivelAtual + '...', 'Carregando ' + (nivel ? nivel.nome : 'área') + '...', 'Detectando inimigo...', 'Batalha iniciando!'];
  var prog      = 0;

  if (barra) barra.style.width = '0%';

  var iv = setInterval(function() {
    prog += Math.random() * 25 + 10;
    if (prog > 100) prog = 100;
    if (barra)     barra.style.width = prog + '%';
    if (container) container.setAttribute('aria-valuenow', Math.round(prog));
    if (status)    status.textContent = msgs[Math.min(Math.floor((prog / 100) * msgs.length), msgs.length - 1)];
    if (prog >= 100) { clearInterval(iv); setTimeout(function() { iniciarDialogoNivel(nivelAtual); }, 400); }
  }, 150);
}

function animarHit(spriteId) {
  var el = document.getElementById(spriteId);
  if (!el) return;
  el.classList.remove('sprite-hit');
  void el.offsetWidth;
  el.classList.add('sprite-hit');
  el.addEventListener('animationend', function() { el.classList.remove('sprite-hit'); }, { once: true });
}

function finalizarBatalha(vitoria) {
  var icone  = document.getElementById('fim-icone');
  var titulo = document.getElementById('erro-titulo');
  var desc   = document.getElementById('erro-desc');
  var botoes = document.getElementById('erro-botoes');

  if (vitoria) {
    if (icone)  icone.textContent = '🏆';
    if (titulo) { titulo.textContent = 'MISSÃO CUMPRIDA!'; titulo.style.color = 'var(--cor-hp)'; titulo.style.textShadow = '0 0 12px var(--cor-hp)'; }
    if (desc)   desc.innerHTML = 'Parabéns, <strong>' + nomeJogador + '</strong>!<br>Você derrotou todos os 5 bosses e protegeu os dados!';
  } else {
    if (icone)  icone.textContent = '⚠';
    if (titulo) { titulo.textContent = 'FALHA NO SISTEMA'; titulo.style.color = 'var(--cor-perigo)'; titulo.style.textShadow = '0 0 12px var(--cor-perigo)'; }
    if (desc)   desc.innerHTML = 'Seus dados foram comprometidos.<br>Tente novamente, <strong>' + nomeJogador + '</strong>!';
  }

  if (botoes) {
    botoes.innerHTML = '<button class="btn btn-danger" onclick="irPara(\'tela-inicial\')" aria-label="Voltar para tela inicial">Voltar para tela inicial <span aria-hidden="true">▶</span></button>';
  }

  irPara('tela-erro');
}

function abortarMissao() {
  if (confirm('Abortar missão? Você perderá o progresso atual.')) {
    irPara('tela-inicial');
  }
}

/* ── ÁUDIO ── */
function toggleAudio(btn) {
  var painel = document.getElementById('painel-audio');
  var aberto = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!aberto));
  painel.setAttribute('aria-hidden', String(aberto));
  painel.classList.toggle('aberto', !aberto);
}

function atualizarSlider(slider, fillId, valorId) {
  var fill  = document.getElementById(fillId);
  var valor = document.getElementById(valorId);
  if (fill)  fill.style.width    = slider.value + '%';
  if (valor) valor.textContent   = slider.value + '%';
}

function toggleMudo(btn, sliderId, valorId) {
  var pressionado = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!pressionado));
  var slider  = document.getElementById(sliderId);
  var valor   = document.getElementById(valorId);
  var fillId  = sliderId.replace('volume-', 'fill-volume-');
  var fill    = document.getElementById(fillId);

  if (!pressionado) {
    btn.style.opacity = '0.4';
    if (slider) { slider.dataset.valorAntes = slider.value; slider.value = 0; }
    if (valor)  valor.textContent  = '0%';
    if (fill)   fill.style.width   = '0%';
  } else {
    btn.style.opacity = '1';
    var antes = (slider && slider.dataset.valorAntes) ? slider.dataset.valorAntes : '50';
    if (slider) slider.value       = antes;
    if (valor)  valor.textContent  = antes + '%';
    if (fill)   fill.style.width   = antes + '%';
  }
}

function resetarAudio() {
  var defaults = [
    { s: 'volume-geral',   f: 'fill-volume-geral',   v: 'valor-volume-geral',   val: 80  },
    { s: 'volume-musica',  f: 'fill-volume-musica',  v: 'valor-volume-musica',  val: 60  },
    { s: 'volume-efeitos', f: 'fill-volume-efeitos', v: 'valor-volume-efeitos', val: 100 }
  ];
  defaults.forEach(function(d) {
    var sl = document.getElementById(d.s);
    var fi = document.getElementById(d.f);
    var va = document.getElementById(d.v);
    if (sl) sl.value        = d.val;
    if (fi) fi.style.width  = d.val + '%';
    if (va) va.textContent  = d.val + '%';
  });
  ['mudo-geral', 'mudo-musica', 'mudo-efeitos'].forEach(function(id) {
    var btn = document.getElementById(id);
    if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.style.opacity = '1'; }
  });
  var st = document.getElementById('audio-status');
  if (st) {
    st.innerHTML = '<span class="status-dot status-ativo" aria-hidden="true"></span> Configurações restauradas';
    setTimeout(function() {
      if (st) st.innerHTML = '<span class="status-dot status-ativo" aria-hidden="true"></span> Sistema de áudio ativo';
    }, 2000);
  }
}
