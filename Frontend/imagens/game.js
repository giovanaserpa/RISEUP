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

/* ── SISTEMA DE PONTUAÇÃO ── */
var acertosRodada   = 0;       // acertos no nível atual
var acertosTotal    = 0;       // acertos acumulados na run
var tempoInicioQ    = 0;       // timestamp ao exibir cada pergunta
var bonusVelocidade = 0;       // bônus acumulado de velocidade
var RANKING_KEY     = 'dataplanet_ranking';

/* ── SISTEMA DE ÁUDIO ── */
var audioCtx        = null;
var musicaEl        = null;
var musicaIniciada  = false;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function getVolGeral()   { var s = document.getElementById('volume-geral');   return s ? s.value / 100 : 0.8; }
function getVolMusica()  { var s = document.getElementById('volume-musica');  return s ? s.value / 100 : 0.6; }
function getVolEfeitos() { var s = document.getElementById('volume-efeitos'); return s ? s.value / 100 : 1.0; }

/* Música de fundo */
function iniciarMusica() {
  if (musicaIniciada) {
    if (musicaEl && musicaEl.paused) {
      musicaEl.play().catch(function() {});
    }
    return;
  }
  musicaIniciada = true;
  musicaEl = new Audio('musica_jogo.m4a.mp4');
  musicaEl.loop   = true;
  musicaEl.volume = getVolGeral() * getVolMusica();
  var promise = musicaEl.play();
  if (promise !== undefined) {
    promise.catch(function() {
      musicaIniciada = false;
      musicaEl = null;
    });
  }
}

function atualizarVolumeMusica() {
  if (!musicaEl) return;
  var muteGeral  = document.getElementById('mudo-geral');
  var muteMusica = document.getElementById('mudo-musica');
  var silenciado = (muteGeral  && muteGeral.getAttribute('aria-pressed')  === 'true')
                || (muteMusica && muteMusica.getAttribute('aria-pressed') === 'true');
  musicaEl.volume = silenciado ? 0 : Math.min(1, getVolGeral() * getVolMusica());
}

/* Efeitos sonoros via Web Audio API */
function tocarSom(tipo) {
  try {
    var ctx = getAudioCtx();
    var vol = getVolGeral() * getVolEfeitos();
    if (vol <= 0) return;

    var gain = ctx.createGain();
    gain.connect(ctx.destination);

    if (tipo === 'click') {
      var osc = ctx.createOscillator();
      osc.connect(gain);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(vol * 0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.06);

    } else if (tipo === 'acerto') {
      [0, 0.12].forEach(function(delay, i) {
        var o = ctx.createOscillator();
        o.connect(gain);
        o.type = 'square';
        o.frequency.setValueAtTime(i === 0 ? 523 : 784, ctx.currentTime + delay);
        gain.gain.setValueAtTime(vol * 0.25, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.15);
        o.start(ctx.currentTime + delay);
        o.stop(ctx.currentTime + delay + 0.15);
      });

    } else if (tipo === 'erro') {
      var osc2 = ctx.createOscillator();
      osc2.connect(gain);
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(300, ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(vol * 0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc2.start(ctx.currentTime);
      osc2.stop(ctx.currentTime + 0.25);

    } else if (tipo === 'hit') {
      var bufSize = ctx.sampleRate * 0.15;
      var buffer  = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      var data    = buffer.getChannelData(0);
      for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
      var source  = ctx.createBufferSource();
      source.buffer = buffer;
      var filter  = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 200;
      source.connect(filter);
      filter.connect(gain);
      gain.gain.setValueAtTime(vol * 0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      source.start(ctx.currentTime);
      source.stop(ctx.currentTime + 0.15);

    } else if (tipo === 'vitoria') {
      [523, 659, 784, 1047].forEach(function(freq, i) {
        var o = ctx.createOscillator();
        o.connect(gain);
        o.type = 'square';
        o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.13);
        gain.gain.setValueAtTime(vol * 0.2, ctx.currentTime + i * 0.13);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.13 + 0.18);
        o.start(ctx.currentTime + i * 0.13);
        o.stop(ctx.currentTime + i * 0.13 + 0.18);
      });

    } else if (tipo === 'derrota') {
      [392, 311, 262].forEach(function(freq, i) {
        var o = ctx.createOscillator();
        o.connect(gain);
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.22);
        gain.gain.setValueAtTime(vol * 0.25, ctx.currentTime + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.28);
        o.start(ctx.currentTime + i * 0.22);
        o.stop(ctx.currentTime + i * 0.22 + 0.28);
      });
    }
  } catch(e) {}
}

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
/* Organizadas por nível: nivel 1-5. O sorteio usa perguntas do nível atual. */
var todasPerguntas = [

  /* ── NÍVEL 1 ── */
  {
    nivel: 1,
    texto: 'Qual lei brasileira regula a proteção de dados pessoais?',
    opcoes: ['LGPD', 'CDC', 'Marco Civil', 'GDPR'],
    correta: 0
  },
  {
    nivel: 1,
    texto: 'O que significa o acrônimo LGPD?',
    opcoes: ['Lei Geral de Proteção de Dados', 'Lei Geral de Privacidade Digital', 'Lei Geral de Processamento de Dados', 'Lei Geral de Políticas Digitais'],
    correta: 0
  },
  {
    nivel: 1,
    texto: 'Como a LGPD exige que os dados sejam coletados e descartados?',
    opcoes: [
      'Colete tudo e guarde nos racks para uso futuro.',
      'Proibido armazenar qualquer dado; descarte imediatamente.',
      'Colete apenas o necessário e elimine após a finalidade.',
      'Reutilize qualquer dado sem novo consentimento.'
    ],
    correta: 2
  },
  {
    nivel: 1,
    texto: 'Quem intermedia conflitos entre TI e a área de negócios?',
    opcoes: [
      'Os administradores de banco de dados.',
      'A diretoria executiva.',
      'Os donos de cada setor.',
      'O Data Steward e o Chief Data Officer.'
    ],
    correta: 3
  },
  {
    nivel: 1,
    texto: 'Qual a diferença entre gerenciar dados e gerenciar tecnologia?',
    opcoes: [
      'Dados foca em confiabilidade da informação; tecnologia foca na infraestrutura.',
      'Não há diferença; TI sempre gerenciou estrategicamente os dados.',
      'Gerenciar dados é outro nome para o SDLC.',
      'Tecnologia cuida do significado; dados cuida da compra de servidores.'
    ],
    correta: 0
  },

  /* ── NÍVEL 2 ── */
  {
    nivel: 2,
    texto: 'Quem fiscaliza a LGPD no Brasil?',
    opcoes: ['ANPD', 'ANATEL', 'SERPRO', 'TCU'],
    correta: 0
  },
  {
    nivel: 2,
    texto: 'O que é um dado sensível segundo a LGPD?',
    opcoes: ['Origem racial, saúde, biometria', 'Nome e e-mail', 'Endereço comercial', 'Número de telefone'],
    correta: 0
  },
  {
    nivel: 2,
    texto: 'Quem é o principal responsável pela qualidade e uso correto dos dados?',
    opcoes: [
      'O time de TI, que cuida de toda a infraestrutura.',
      'O Data Steward, responsável pela qualidade e conformidade.',
      'O estagiário que organiza as pastas no servidor.',
      'Ninguém. Bons sistemas se gerenciam sozinhos.'
    ],
    correta: 1
  },
  {
    nivel: 2,
    texto: 'Quais etapas compõem o ciclo de vida dos dados?',
    opcoes: [
      'Download, instalação, atualização e reinicialização.',
      'Apenas criação e exclusão.',
      'Coleta, impressão e arquivamento físico.',
      'Criação, armazenamento, uso, compartilhamento, arquivamento e descarte.'
    ],
    correta: 3
  },
  {
    nivel: 2,
    texto: 'Qual princípio da LGPD limita a coleta ao estritamente necessário?',
    opcoes: [
      'Princípio da transparência.',
      'Princípio da segurança.',
      'Princípio da necessidade.',
      'Princípio da responsabilidade.'
    ],
    correta: 2
  },

  /* ── NÍVEL 3 ── */
  {
    nivel: 3,
    texto: 'Qual a principal função do DPO (Data Protection Officer)?',
    opcoes: ['Garantir conformidade com leis de proteção de dados', 'Desenvolver sistemas de segurança', 'Auditar sistemas financeiros', 'Gerenciar equipes de TI'],
    correta: 0
  },
  {
    nivel: 3,
    texto: 'O que é pseudonimização de dados?',
    opcoes: ['Substituir identificadores por pseudônimos reversíveis', 'Apagar dados permanentemente', 'Criptografar com chave pública', 'Anonimizar irreversivelmente'],
    correta: 0
  },
  {
    nivel: 3,
    texto: 'Qual é a principal função de um Catálogo de Dados?',
    opcoes: [
      'Armazenar backups de arquivos antigos.',
      'Organizar, localizar e documentar os dados da organização.',
      'Proteger bancos de dados contra vírus.',
      'Excluir dados duplicados automaticamente.'
    ],
    correta: 1
  },
  {
    nivel: 3,
    texto: 'Qual o principal benefício de um catálogo de dados?',
    opcoes: [
      'Dificultar o acesso para aumentar o mistério corporativo.',
      'Ajudar usuários a encontrar, entender e confiar nos dados.',
      'Deixar relatórios mais bonitos visualmente.',
      'Substituir os bancos de dados da empresa.'
    ],
    correta: 1
  },
  {
    nivel: 3,
    texto: 'O que normalmente encontramos dentro de um catálogo de dados?',
    opcoes: [
      'Senhas e códigos secretos da empresa.',
      'Metadados: origem, descrição, responsáveis e uso dos dados.',
      'Imagens e vídeos armazenados na rede.',
      'Jogos instalados nos computadores.'
    ],
    correta: 1
  },

  /* ── NÍVEL 4 ── */
  {
    nivel: 4,
    texto: 'Qual direito garante ao titular solicitar exclusão de seus dados?',
    opcoes: ['Direito à eliminação', 'Direito à portabilidade', 'Direito de acesso', 'Direito de retificação'],
    correta: 0
  },
  {
    nivel: 4,
    texto: 'O que é a base legal do "legítimo interesse" na LGPD?',
    opcoes: ['Uso de dados para fins legítimos sem consentimento explícito', 'Interesse financeiro da empresa', 'Autorização judicial para coleta', 'Compartilhamento entre empresas parceiras'],
    correta: 0
  },
  {
    nivel: 4,
    texto: 'Qual o principal objetivo da governança de dados?',
    opcoes: [
      'Garantir que os computadores tenham RGB bonito.',
      'Definir regras, responsabilidades e controle sobre os dados.',
      'Substituir funcionários por robôs e impressoras.',
      'Criar memes para melhorar o clima da empresa.'
    ],
    correta: 1
  },
  {
    nivel: 4,
    texto: 'Por que a qualidade dos dados importa na governança?',
    opcoes: [
      'Dados errados ajudam a empresa a viver perigosamente.',
      'Dados confiáveis garantem tomadas de decisão corretas.',
      'Deixam as planilhas mais coloridas.',
      'Reduzem o peso físico do computador.'
    ],
    correta: 1
  },
  {
    nivel: 4,
    texto: 'Quem participa da governança de dados?',
    opcoes: [
      'Só o estagiário que sabe mexer no Excel.',
      'Gestores, TI, analistas e responsáveis pelos dados.',
      'Apenas técnicos que consertam impressoras.',
      'Ninguém. Os dados se organizam sozinhos.'
    ],
    correta: 1
  },

  /* ── NÍVEL 5 ── */
  {
    nivel: 5,
    texto: 'Em quanto tempo uma empresa deve notificar a ANPD após incidente de segurança?',
    opcoes: ['Prazo razoável — recomendado 72 horas', '30 dias corridos', '7 dias úteis', 'Imediatamente, em tempo real'],
    correta: 0
  },
  {
    nivel: 5,
    texto: 'O que é integração de dados?',
    opcoes: [
      'Desligar todos os sistemas para economizar energia.',
      'Unir dados de diferentes sistemas para trabalharem conectados.',
      'Instalar internet mais rápida nos computadores.',
      'Transformar todos os arquivos em PDF.'
    ],
    correta: 1
  },
  {
    nivel: 5,
    texto: 'O que é ETL dentro de um processo de integração?',
    opcoes: [
      'Um protocolo para desligar servidores remotamente.',
      'O processo de extrair, transformar e carregar dados entre sistemas.',
      'Um antivírus para bancos de dados corporativos.',
      'Uma linguagem de programação para criar planilhas.'
    ],
    correta: 1
  },
  {
    nivel: 5,
    texto: 'Qual a vantagem de ter uma Fonte Única de Dados?',
    opcoes: [
      'Criar várias versões diferentes do mesmo relatório.',
      'Garantir informações consistentes e confiáveis a todos os setores.',
      'Impedir funcionários de acessar qualquer informação.',
      'Salvar tudo em um único pendrive gigante.'
    ],
    correta: 1
  }
];

/* ── ROTEAMENTO ── */
function irPara(idTela) {
  iniciarMusica();
  document.querySelectorAll('.tela').forEach(function(t) {
    t.classList.remove('ativa');
  });
  var alvo = document.getElementById(idTela);
  if (alvo) alvo.classList.add('ativa');
  if (idTela === 'tela-ranking') renderizarRanking();
}

function irParaRanking() {
  irPara('tela-ranking');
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
  iniciarMusica();
  tocarSom('click');

  var display = document.getElementById('nome-display');
  if (display) display.textContent = nomeJogador;

  irPara('tela-inicial');
}

/* ── NOVO JOGO / LOADING ── */
function iniciarNovoJogo() {
  tocarSom('click');
  nivelAtual      = 1;
  acertosTotal    = 0;
  bonusVelocidade = 0;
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
  tocarSom('click');
  dialogoIndex++;
  if (dialogoIndex >= dialogoNivelDados.dialogos.length) {
    iniciarBatalha();
  } else {
    mostrarDialogoAtual();
  }
}

function pularDialogo() {
  tocarSom('click');
  iniciarBatalha();
}

/* ── BATALHA ── */
function iniciarBatalha() {
  hpJogador       = 100;
  hpInimigo       = 100;
  perguntaIdx     = 0;
  respondido      = false;
  acertosRodada   = 0;
  perguntasRodada = todasPerguntas
    .filter(function(p) { return p.nivel === nivelAtual; })
    .slice()
    .sort(function() { return Math.random() - 0.5; });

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

  tempoInicioQ = Date.now();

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
    acertosRodada++;
    acertosTotal++;
    /* Bônus de velocidade: até 500pts por resposta rápida (máx 10s) */
    var tempoResposta = (Date.now() - tempoInicioQ) / 1000;
    if (tempoResposta <= 10) {
      bonusVelocidade += Math.round((1 - tempoResposta / 10) * 500);
    }
    animarHit('batalha-sprite-inimigo');
    tocarSom('acerto');
  } else {
    btnClicado.classList.add('errada');
    if (botoes[correta]) botoes[correta].classList.add('correta');
    if (feedback) { feedback.textContent = '✗ ERRADO! VOCÊ SOFREU DANO!'; feedback.className = 'batalha-feedback feedback-erro'; }
    hpJogador -= 20;
    animarHit('batalha-sprite-jogador');
    tocarSom('erro');
    setTimeout(function() { tocarSom('hit'); }, 120);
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
  tocarSom('click');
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

function calcularPontuacao(vitoria) {
  /* Acertos × 200 + HP restante × 10 + nível × 300 + bônus velocidade */
  var pontos = acertosTotal * 200
             + Math.max(0, hpJogador) * 10
             + nivelAtual * 300
             + bonusVelocidade;
  if (vitoria) pontos += 1000; /* bônus conclusão */
  return pontos;
}

function salvarNoRanking(nome, pontos, nivelFinal) {
  var ranking = [];
  try {
    var raw = localStorage.getItem(RANKING_KEY);
    if (raw) ranking = JSON.parse(raw);
  } catch(e) { ranking = []; }

  ranking.push({ nome: nome, pontos: pontos, nivel: nivelFinal });
  ranking.sort(function(a, b) { return b.pontos - a.pontos; });
  ranking = ranking.slice(0, 10); /* guarda top 10 */

  try { localStorage.setItem(RANKING_KEY, JSON.stringify(ranking)); } catch(e) {}
  return ranking;
}

function carregarRanking() {
  try {
    var raw = localStorage.getItem(RANKING_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(e) { return []; }
}

function renderizarRanking() {
  var lista = document.getElementById('lista-ranking');
  if (!lista) return;

  var ranking = carregarRanking();

  if (ranking.length === 0) {
    lista.innerHTML = '<li class="ranking-item" style="justify-content:center;color:var(--cor-texto-dim)">Nenhuma partida registrada ainda.</li>';
    return;
  }

  lista.innerHTML = '';
  ranking.forEach(function(entry, i) {
    var li = document.createElement('li');
    var classe = 'ranking-item' + (i === 0 ? ' ranking-1' : i === 1 ? ' ranking-2' : i === 2 ? ' ranking-3' : '');
    li.className = classe;
    li.setAttribute('aria-label', (i + 1) + 'º lugar');
    li.innerHTML =
      '<span class="rank-pos" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="rank-nome">' + entry.nome + '</span>' +
      '<span class="rank-nivel" style="font-size:0.6em;color:var(--cor-texto-dim);margin-right:8px">NV.' + entry.nivel + '</span>' +
      '<span class="rank-score">' + entry.pontos.toLocaleString('pt-BR') + '</span>';
    lista.appendChild(li);
  });
}

function finalizarBatalha(vitoria) {
  var pontos    = calcularPontuacao(vitoria);
  var ranking   = salvarNoRanking(nomeJogador, pontos, nivelAtual);
  var posicao   = ranking.findIndex(function(e) { return e.nome === nomeJogador && e.pontos === pontos; }) + 1;

  tocarSom(vitoria ? 'vitoria' : 'derrota');

  var icone  = document.getElementById('fim-icone');
  var titulo = document.getElementById('erro-titulo');
  var desc   = document.getElementById('erro-desc');
  var botoes = document.getElementById('erro-botoes');

  if (vitoria) {
    if (icone)  icone.textContent = '🏆';
    if (titulo) { titulo.textContent = 'MISSÃO CUMPRIDA!'; titulo.style.color = 'var(--cor-hp)'; titulo.style.textShadow = '0 0 12px var(--cor-hp)'; }
    if (desc)   desc.innerHTML =
      'Parabéns, <strong>' + nomeJogador + '</strong>!<br>' +
      'Você derrotou todos os 5 bosses e protegeu os dados!<br><br>' +
      '<span style="color:var(--cor-hp);font-size:1.1em">⭐ PONTUAÇÃO: ' + pontos.toLocaleString('pt-BR') + '</span><br>' +
      '<span style="color:var(--cor-texto-dim);font-size:0.75em">Acertos: ' + acertosTotal + ' | HP final: ' + Math.max(0, hpJogador) + ' | Ranking: #' + posicao + '</span>';
  } else {
    if (icone)  icone.textContent = '⚠';
    if (titulo) { titulo.textContent = 'FALHA NO SISTEMA'; titulo.style.color = 'var(--cor-perigo)'; titulo.style.textShadow = '0 0 12px var(--cor-perigo)'; }
    if (desc)   desc.innerHTML =
      'Seus dados foram comprometidos.<br>' +
      'Tente novamente, <strong>' + nomeJogador + '</strong>!<br><br>' +
      '<span style="color:var(--cor-hp);font-size:1.1em">⭐ PONTUAÇÃO: ' + pontos.toLocaleString('pt-BR') + '</span><br>' +
      '<span style="color:var(--cor-texto-dim);font-size:0.75em">Acertos: ' + acertosTotal + ' | Nível: ' + nivelAtual + ' | Ranking: #' + posicao + '</span>';
  }

  if (botoes) {
    botoes.innerHTML =
      '<button class="btn btn-primario" onclick="irParaRanking()" aria-label="Ver ranking">🏆 VER RANKING</button>' +
      '<button class="btn btn-danger" onclick="irPara(\'tela-inicial\')" aria-label="Voltar para tela inicial">Voltar ao Menu <span aria-hidden="true">▶</span></button>';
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
  if (fill)  fill.style.width  = slider.value + '%';
  if (valor) valor.textContent = slider.value + '%';
  atualizarVolumeMusica();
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
  atualizarVolumeMusica();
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
  atualizarVolumeMusica();
}
