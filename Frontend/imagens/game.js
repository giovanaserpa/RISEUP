/* =====================================================
   DATA PLANET — GAME.JS
   Todas as funções são globais (chamadas via onclick no HTML)
   ===================================================== */

/* ── ESTADO DO JOGO ── */
var nomeJogador = "ANÔNIMO";
var hpJogador = 100;
var hpInimigo = 100;
var perguntaIdx = 0;
var respondido = false;
var perguntasRodada = [];

// NOVAS VARIÁVEIS DE PONTUAÇÃO
var scoreAtual = 0;
var tempoInicioPergunta = 0;
var tentativasPergunta = 0;

/* ── SISTEMA DE NÍVEIS ── */
var nivelAtual = 1;
var totalNiveis = 5;

var niveis = [
  {
    numero: 1,
    nome: "Tech Dump",
    mapa: "mapa1.png",
    boss: "boss1.gif",
    bossNome: "Fragmento 404",

    dialogos: [
      {
        quem: "boss",
        texto:
          "SISTEMA INICIADO. INTRUSO DETECTADO NO SETOR 'TECH DUMP'. VOCÊ NÃO POSSUI CREDENCIAIS PARA NAVEGAR NESTES ARQUIVOS.",
      },
      {
        quem: "player",
        texto:
          "Opa, calma aí, grandão! Eu só tô dando uma olhada. Tem muita coisa jogada fora por aqui... O que é tudo isso?",
      },
      {
        quem: "boss",
        texto:
          "LIXO DESCARTADO. DADOS SEM GOVERNANÇA. SE VOCÊ PRETENDE SOBREVIVER A ESTE AMBIENTE, DEVERÁ PROVAR SEU VALOR LÓGICO. INICIANDO PROTOCOLO DE TESTE.",
      },
      {
        quem: "player",
        texto: "Um teste? Legal! Manda a ver, tô pronto para aprender.",
      },
    ],

    perguntas: [
      {
        texto:
          "Qual alternativa apresenta corretamente o foco da Governança de Dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Saudações, sucata obsoleta. Meus sensores detectam que seus circuitos estão cobertos de poeira e redundância. Para um robô tão... antigo... a Governança de Dados deve parecer uma magia incompreensível, mas em meu império de ordem absoluta, a clareza é a lei.",
          },
          {
            quem: "boss",
            texto:
              "Vejamos se sua unidade de processamento central ainda consegue executar uma tarefa simples de lógica antes que eu decida enviar seus componentes para a fundição.",
          },
          {
            quem: "boss",
            texto:
              "Responda, resto de fundição! Qual alternativa apresenta corretamente o foco da Governança de Dados, a única lei que mantém meus bits em ordem?",
          },
        ],
        opcoes: [
          "Foco no uso da tecnologia pelo poder público para aprimorar os serviços oferecidos ao cidadão",
          "Foco estratégico no negócio, garantindo que as informações apoiem tomadas de decisão",
          "Foco na tecnologia, operações, metadados, qualidade, segurança e gerenciamento dos dados dentro da organização",
          "Foco na definição de regras administrativas e relacionamento entre gestores e acionistas",
        ],
        correta: 2,
      },
      {
        texto:
          "Qual é a diferença estrutural entre governar dados e gerir dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda logo, antes que meu cooler entre em colapso: qual é a diferença estrutural entre governar dados e gerir dados neste meu domínio de ferro?",
          },
        ],
        opcoes: [
          "Governar é definir o hardware, gerir é programar o software",
          "Gerir é garantir que fazemos as coisas certas, governar é garantir que fazemos certo as coisas",
          "A gestão é executar bem as tarefas. Governança é garantir que as tarefas certas estão sendo executadas",
          "Não há diferença, ambos são termos idênticos",
        ],
        correta: 2,
      },
      {
        texto:
          "Qual é a prática MAIS eficiente para proteger informações sensíveis?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Qual é a prática MAIS eficiente para proteger informações sensíveis contra os ataques que devoram sistemas inteiros em nanossegundos?",
          },
        ],
        opcoes: [
          "Compartilhar a mesma senha em todos os sistemas",
          "Utilizar autenticação em dois fatores e senhas fortes",
          "Desativar o antivírus para melhorar o desempenho do computador",
          "Confiar apenas que os hackers não encontrarão o sistema",
        ],
        correta: 1,
      },
    ],
  },

  {
    numero: 2,
    nome: "Server Graveyard",
    mapa: "mapa2.png",
    boss: "boss2.gif",
    bossNome: "I.N.S.P.E.T.O.R.",

    dialogos: [
      {
        quem: "boss",
        texto:
          "ALERTA! ALERTA! Níveis de entropia inaceitáveis! Olhe para este desastre! Servidores destruídos, cabos expostos, dados vazando pelos canos enferrujados... a Governança abandonou este setor há eras!",
      },
      {
        quem: "player",
        texto:
          "Caramba, que bagunça! Parece que alguém esqueceu de fazer a manutenção nessa parte da nave. Você é o zelador?",
      },
      {
        quem: "boss",
        texto:
          "Zelador?! Eu sou o I.N.S.P.E.T.O.R.! O ápice da organização lógica! Fui reativado para restaurar a Governança de Dados nesta ruína. Se quiser passar por esta zona de quarentena, terá que me provar que compreende as regras, ou será arquivado como sucata. Auditoria iniciada!",
      },
    ],

    perguntas: [
      {
        texto:
          "Para cumprir a LGPD, como deve funcionar a minimização da coleta e o descarte dos dados após a finalidade?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Ótimo. Mais um erro de fabricação rastejando pelo meu chão. Meus sensores detectaram um pico de mediocridade vindo dessa sua direção, e pelo cheiro de curto-circuito e graxa barata, eu já deveria saber que era você.",
          },
          {
            quem: "boss",
            texto:
              "Olhe para esse lixão de discos e responda antes que meus circuitos entrem em colapso: para cumprir a LGPD, como você vai implementar a minimização da coleta e o descarte obrigatório desses dados após a finalidade?",
          },
        ],
        opcoes: [
          "A coleta deve pegar tudo o que for possível e guardar para uso futuro",
          "A coleta deve obedecer ao princípio da necessidade e finalidade, e os dados devem ser eliminados após o término de seu tratamento",
          "Todo dado nesses discos velhos pode ser reutilizado sem pedir um novo consentimento",
          "É proibido armazenar qualquer dado na nave; jogue tudo naquele buraco no chão",
        ],
        correta: 1,
      },
      {
        texto:
          "Quando há disputas táticas e estratégicas entre TI e negócios, qual grupo de papéis faz a intermediação?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Este setor virou um ferro-velho digital porque nenhum de vocês teve competência para assumir o controle quando os conflitos começaram!",
          },
          {
            quem: "boss",
            texto:
              "Em uma governança funcional, quando há disputas táticas e estratégicas entre a equipe de TI e a área de negócios, qual grupo de papéis é responsável por fazer essa intermediação?",
          },
        ],
        opcoes: [
          "Dos papéis técnicos",
          "Dos papéis de governança e gestão",
          "Apenas dos programadores",
          "Apenas dos usuários finais",
        ],
        correta: 1,
      },
      {
        texto:
          "Qual é a diferença fundamental entre gerenciamento de dados e gerenciamento de tecnologia?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Olhe para estes cabos apodrecidos e servidores explodindo faísca, sua sucata ambulante! A antiga tripulação destruiu este setor porque achava que cuidar das máquinas era a mesma coisa que cuidar da informação.",
          },
          {
            quem: "boss",
            texto:
              "Agora responda sem fritar esse processador velho: qual é a diferença fundamental entre gerenciamento de dados e gerenciamento de tecnologia?",
          },
        ],
        opcoes: [
          "O gerenciamento de dados foca em garantir que os dados sejam utilizáveis e confiáveis, enquanto o de tecnologia foca na infraestrutura, sistemas e aplicações",
          "Não há diferença, pois a área de TI sempre se concentrou estrategicamente nos dados",
          "O gerenciamento de dados é apenas outro nome para o Ciclo de Vida de Desenvolvimento de Sistemas",
          "O gerenciamento de tecnologia é responsável pelo significado da informação, enquanto dados apenas compram servidores",
        ],
        correta: 0,
      },
    ],
  },

  {
    numero: 3,
    nome: "Biblioteca Sombria",
    mapa: "mapa3.png",
    boss: "boss3.gif",
    bossNome: "Guardião do Caos",

    dialogos: [
      {
        quem: "boss",
        texto: "DATA_PHANTOM! Este acervo de dados pertence a mim!",
      },
      {
        quem: "player",
        texto: "Os dados dos cidadãos têm dono: seus próprios titulares!",
      },
      {
        quem: "boss",
        texto: "Filosofia bonita para alguém prestes a ser deletado!",
      },
      {
        quem: "player",
        texto: "Agente {{NOME}} não desiste! Pela LGPD — vou te destruir!",
      },
    ],

    perguntas: [
      {
        texto: "Qual é a principal função de um Catálogo de Dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda imediatamente antes que eu formate seu HD emocional e transforme seus arquivos em poeira binária: QUAL é a principal função de um Catálogo de Dados neste império digital?!",
          },
        ],
        opcoes: [
          "É um sistema usado apenas para armazenar backups de arquivos antigos",
          "Serve para organizar, localizar e documentar os dados da organização",
          "É um antivírus especializado em proteger bancos de dados",
          "Sua única função é excluir dados duplicados automaticamente",
        ],
        correta: 1,
      },
      {
        texto: "Qual benefício um catálogo de dados traz para uma organização?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda logo antes que meu processador derreta de vergonha: qual benefício um catálogo de dados traz para uma organização?",
          },
        ],
        opcoes: [
          "Dificulta o acesso às informações para aumentar o mistério corporativo",
          "Ajuda usuários a encontrar, entender e confiar nos dados disponíveis",
          "Serve apenas para deixar relatórios mais bonitos visualmente",
          "Substitui completamente os bancos de dados da empresa",
        ],
        correta: 1,
      },
      {
        texto: "O que normalmente encontramos dentro de um catálogo de dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Fale rápido antes que eu reinicie este universo corporativo: o que normalmente encontramos dentro de um catálogo de dados?",
          },
        ],
        opcoes: [
          "Apenas senhas e códigos secretos da empresa",
          "Metadados como origem, descrição, responsáveis e uso dos dados",
          "Somente imagens e vídeos armazenados na rede",
          "Jogos instalados nos computadores da empresa",
        ],
        correta: 1,
      },
    ],
  },

  {
    numero: 4,
    nome: "Memory Void",
    mapa: "mapa4.png",
    boss: "boss4.gif",
    bossNome: "Governance Breakdown",

    dialogos: [
      {
        quem: "player",
        texto: "O Memory Void... um lugar onde dados desaparecem para sempre.",
      },
      {
        quem: "boss",
        texto:
          "Governance Breakdown iniciado. Sem regras, sem qualidade, sem responsáveis. Apenas falhas administrativas.",
      },
      {
        quem: "player",
        texto: "Agente {{NOME}}! A governança não vai cair aqui.",
      },
      {
        quem: "boss",
        texto:
          "Veremos se você entende quem controla os dados antes que este setor reinicie em força bruta.",
      },
    ],

    perguntas: [
      {
        texto: "Qual é o principal objetivo da governança de dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda imediatamente antes que meu sistema entre em superaquecimento administrativo: qual é o principal objetivo da governança de dados?",
          },
        ],
        opcoes: [
          "Garantir apenas que os computadores da empresa tenham RGB bonito",
          "Definir regras, responsabilidades e controle sobre os dados da organização",
          "Substituir todos os funcionários por robôs e impressoras",
          "Criar memes corporativos para melhorar o clima da empresa",
        ],
        correta: 1,
      },
      {
        texto:
          "Por que a qualidade dos dados é importante na governança de dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda rápido antes que eu delete sua existência do servidor central: por que a qualidade dos dados é importante na governança de dados?",
          },
        ],
        opcoes: [
          "Porque dados errados ajudam a empresa a viver perigosamente",
          "Porque dados confiáveis ajudam na tomada de decisões corretas",
          "Porque deixam as planilhas mais coloridas e bonitas",
          "Porque reduzem o peso físico do computador",
        ],
        correta: 1,
      },
      {
        texto:
          "Quem normalmente participa da governança de dados em uma organização?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda antes que eu reinicie este setor na força bruta: quem normalmente participa da governança de dados em uma organização?",
          },
        ],
        opcoes: [
          "Somente o estagiário que sabe mexer no Excel",
          "Gestores, equipes de TI, analistas e responsáveis pelos dados",
          "Apenas os técnicos que consertam impressoras",
          "Ninguém. Os dados se organizam sozinhos automaticamente",
        ],
        correta: 1,
      },
    ],
  },

  {
    numero: 5,
    nome: "Reactor Core",
    mapa: "mapa5.png",
    boss: "boss5.gif",
    bossNome: "Null Prime",

    dialogos: [
      {
        quem: "boss",
        texto:
          "Null Prime desperta no núcleo do reator. Todos os dados convergem para mim.",
      },
      {
        quem: "player",
        texto: "Esta é a batalha final, Agente {{NOME}}!",
      },
      {
        quem: "boss",
        texto: "Nenhum agente jamais chegou tão longe. Hoje você termina!",
      },
      {
        quem: "player",
        texto: "Pela proteção de dados de todos — vou te destruir, Null Prime!",
      },
    ],

    perguntas: [
      {
        texto: "O que significa integração de dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda rapidamente antes que meus circuitos explodam de frustração: o que significa integração de dados?",
          },
        ],
        opcoes: [
          "É desligar todos os sistemas ao mesmo tempo para economizar energia",
          "É unir dados de diferentes sistemas para que trabalhem de forma conectada",
          "É instalar internet mais rápida nos computadores",
          "É transformar todos os arquivos em PDF automaticamente",
        ],
        correta: 1,
      },
      {
        texto: "Qual é o principal objetivo da Integração de Dados?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Responda imediatamente antes que eu conecte seu cérebro defeituoso direto em um servidor sem refrigeração: qual é o principal objetivo da Integração de Dados?!",
          },
        ],
        opcoes: [
          "Desligar todos os sistemas da empresa ao mesmo tempo",
          "Conectar dados de diferentes sistemas para que trabalhem de forma unificada",
          "Transformar qualquer arquivo automaticamente em planilha",
          "Instalar antivírus em todos os computadores corporativos",
        ],
        correta: 1,
      },
      {
        texto:
          "Qual é a vantagem de possuir uma Fonte Única de Dados dentro da organização?",
        dialogosAntes: [
          {
            quem: "boss",
            texto:
              "Fale agora antes que eu delete suas permissões administrativas da existência: qual é a vantagem de possuir uma Fonte Única de Dados dentro da organização?!",
          },
        ],
        opcoes: [
          "Criar várias versões diferentes do mesmo relatório",
          "Garantir informações consistentes e confiáveis para todos os setores",
          "Impedir funcionários de acessar qualquer informação",
          "Salvar todos os dados da empresa em um único pendrive gigante",
        ],
        correta: 1,
      },
    ],
  },
];

/* ── ROTEAMENTO ── */
function irPara(idTela) {
  document.querySelectorAll(".tela").forEach(function (t) {
    t.classList.remove("ativa");
  });

  var alvo = document.getElementById(idTela);

  if (alvo) {
    alvo.classList.add("ativa");
  }
}

/* ── CADASTRO ── */
function confirmarCadastro() {
  var input = document.getElementById("nome-jogador");
  var erro = document.getElementById("erro-cadastro");
  var nome = input ? input.value.trim() : "";

  if (!nome || nome.length < 2) {
    if (erro) {
      erro.textContent = nome
        ? "O nome deve ter pelo menos 2 caracteres."
        : "Por favor, insira seu nome de agente.";
      erro.style.display = "block";
    }

    if (input) {
      input.focus();
    }

    return;
  }

  if (erro) {
    erro.textContent = "";
    erro.style.display = "none";
  }

  nomeJogador = nome.toUpperCase();

  var display = document.getElementById("nome-display");

  if (display) {
    display.textContent = nomeJogador;
  }

  irPara("tela-inicial");
}

/* ── NOVO JOGO / LOADING ── */
function iniciarNovoJogo() {
  nivelAtual = 1;

  irPara("tela-carregamento");

  var barra = document.getElementById("barra-progresso");
  var container = document.getElementById("barra-container");
  var status = document.getElementById("loading-status");

  var msgs = [
    "Inicializando protocolos...",
    "Carregando banco de dados...",
    "Sincronizando agente...",
    "Pronto para batalha!",
  ];

  var prog = 0;

  if (barra) {
    barra.style.width = "0%";
  }

  var iv = setInterval(function () {
    prog += Math.random() * 22 + 8;

    if (prog > 100) {
      prog = 100;
    }

    if (barra) {
      barra.style.width = prog + "%";
    }

    if (container) {
      container.setAttribute("aria-valuenow", Math.round(prog));
    }

    if (status) {
      status.textContent =
        msgs[Math.min(Math.floor((prog / 100) * msgs.length), msgs.length - 1)];
    }

    if (prog >= 100) {
      clearInterval(iv);

      setTimeout(function () {
        iniciarDialogoNivel(nivelAtual);
      }, 300);
    }
  }, 120);
}

/* ── DIÁLOGOS ── */
var dialogoIndex = 0;
var dialogoNivelDados = null;
var dialogoModo = "nivel";

function iniciarDialogoNivel(num) {
  var nivel = niveis[num - 1];

  if (!nivel) {
    iniciarBatalha();
    return;
  }

  dialogoModo = "nivel";
  dialogoNivelDados = nivel;
  dialogoIndex = 0;

  configurarTelaDialogo(nivel);
  mostrarDialogoAtual();

  irPara("tela-dialogo");
}

function iniciarDialogoPergunta(dialogos) {
  var nivel = niveis[nivelAtual - 1];

  if (!dialogos || dialogos.length === 0) {
    renderizarPerguntaAtual();
    return;
  }

  dialogoModo = "pergunta";

  dialogoNivelDados = {
    numero: nivel.numero,
    nome: nivel.nome,
    mapa: nivel.mapa,
    boss: nivel.boss,
    bossNome: nivel.bossNome,
    dialogos: dialogos,
  };

  dialogoIndex = 0;

  configurarTelaDialogo(dialogoNivelDados);
  mostrarDialogoAtual();

  irPara("tela-dialogo");
}

function configurarTelaDialogo(nivel) {
  var nivelNumEl = document.getElementById("dialogo-nivel-num");
  var nivelNomeEl = document.getElementById("dialogo-nivel-nome");

  if (nivelNumEl) {
    nivelNumEl.textContent = "NÍVEL " + nivel.numero + " / " + totalNiveis;
  }

  if (nivelNomeEl) {
    nivelNomeEl.textContent = nivel.nome.toUpperCase();
  }

  var mapaEl = document.getElementById("dialogo-mapa");

  if (mapaEl) {
    mapaEl.src = nivel.mapa;
  }

  var bossEl = document.getElementById("dialogo-sprite-boss");

  if (bossEl) {
    bossEl.src = nivel.boss;
  }
}

function mostrarDialogoAtual() {
  var nivel = dialogoNivelDados;

  if (!nivel || dialogoIndex >= nivel.dialogos.length) {
    if (dialogoModo === "pergunta") {
      irPara("tela-jogo");
      renderizarPerguntaAtual();
    } else {
      iniciarBatalha();
    }

    return;
  }

  var dialogo = nivel.dialogos[dialogoIndex];
  var texto = dialogo.texto.replace("{{NOME}}", nomeJogador);
  var quem = dialogo.quem;

  var balaoEl = document.getElementById("dialogo-balao");
  var nomeBalaoEl = document.getElementById("dialogo-nome-balao");
  var textoBalaoEl = document.getElementById("dialogo-texto-balao");
  var bossSprite = document.getElementById("dialogo-sprite-boss-wrapper");
  var playerSprite = document.getElementById("dialogo-sprite-player-wrapper");

  if (balaoEl) {
    balaoEl.classList.remove("balao-boss", "balao-player");
    balaoEl.classList.add(quem === "boss" ? "balao-boss" : "balao-player");
  }

  if (bossSprite) {
    bossSprite.classList.toggle("sprite-falando", quem === "boss");
  }

  if (playerSprite) {
    playerSprite.classList.toggle("sprite-falando", quem === "player");
  }

  if (nomeBalaoEl) {
    nomeBalaoEl.textContent =
      quem === "boss" ? nivel.bossNome : "AGENTE " + nomeJogador;
    nomeBalaoEl.className =
      "dialogo-nome-balao " + (quem === "boss" ? "nome-boss" : "nome-player");
  }

  if (textoBalaoEl) {
    textoBalaoEl.textContent = "";
    digitarTexto(textoBalaoEl, texto, 4);
  }

  var progEl = document.getElementById("dialogo-progresso");

  if (progEl) {
    progEl.textContent = dialogoIndex + 1 + " / " + nivel.dialogos.length;
  }
}

function digitarTexto(el, texto, velocidade) {
  if (!el) {
    return;
  }

  var i = 0;

  el.textContent = "";

  var iv = setInterval(function () {
    el.textContent += texto[i];
    i++;

    if (i >= texto.length) {
      clearInterval(iv);
    }
  }, velocidade);
}

function avancarDialogo() {
  dialogoIndex++;

  if (!dialogoNivelDados || dialogoIndex >= dialogoNivelDados.dialogos.length) {
    if (dialogoModo === "pergunta") {
      irPara("tela-jogo");
      renderizarPerguntaAtual();
    } else {
      iniciarBatalha();
    }
  } else {
    mostrarDialogoAtual();
  }
}

function pularDialogo() {
  if (dialogoModo === "pergunta") {
    irPara("tela-jogo");
    renderizarPerguntaAtual();
  } else {
    iniciarBatalha();
  }
}

/* ── BATALHA ── */
function iniciarBatalha() {
  hpJogador = 100;
  hpInimigo = 100;
  perguntaIdx = 0;
  respondido = false;
  scoreAtual = 0;
  atualizarScoreHUD();

  var nivel = niveis[nivelAtual - 1];

  if (!nivel) {
    finalizarBatalha(true);
    return;
  }

  perguntasRodada = nivel.perguntas.slice();

  perguntasRodada.forEach(function (p) {
    p.dialogoMostrado = false;
  });

  var nomeEl = document.getElementById("batalha-nome-jogador");

  if (nomeEl) {
    nomeEl.textContent = nomeJogador;
  }

  var nomeInimigoEl = document.getElementById("batalha-nome-inimigo");

  if (nomeInimigoEl) {
    nomeInimigoEl.textContent = nivel.bossNome;
  }

  var mapaFundoEl = document.getElementById("batalha-mapa-fundo");

  if (mapaFundoEl) {
    mapaFundoEl.src = nivel.mapa;
  }

  var bossImg = document.getElementById("batalha-sprite-inimigo-img");

  if (bossImg) {
    bossImg.src = nivel.boss;
  }

  var nivelHudEl = document.getElementById("batalha-nivel-hud");

  if (nivelHudEl) {
    nivelHudEl.textContent =
      "NÍVEL " + nivel.numero + ": " + nivel.nome.toUpperCase();
  }

  atualizarHUD();

  irPara("tela-jogo");

  carregarPergunta();
}

function atualizarHUD() {
  var hpJEl = document.getElementById("batalha-hp-jogador");
  var hpIEl = document.getElementById("batalha-hp-inimigo");

  if (hpJEl) {
    hpJEl.textContent = Math.max(0, hpJogador);
  }

  if (hpIEl) {
    hpIEl.textContent = Math.max(0, hpInimigo);
  }

  atualizarBarra("batalha-bar-jogador", hpJogador, false);
  atualizarBarra("batalha-bar-inimigo", hpInimigo, true);
}

function atualizarBarra(id, hp, ehInimigo) {
  var barra = document.getElementById(id);

  if (!barra) {
    return;
  }

  var p = ehInimigo ? "inimigo" : "hp";

  barra.className = "batalha-hp-barra";

  if (hp <= 0) {
    barra.classList.add(p + "-zero");
  } else if (hp <= 15) {
    barra.classList.add(p + "-critico");
  } else if (hp <= 30) {
    barra.classList.add(p + "-baixo");
  } else if (hp <= 60) {
    barra.classList.add(p + "-medio");
  } else {
    barra.classList.add(p + "-alto");
  }
}

function carregarPergunta() {
  if (perguntaIdx >= perguntasRodada.length) {
    if (hpInimigo <= 0) {
      concluirNivel();
    } else {
      finalizarBatalha(false);
    }

    return;
  }

  var dados = perguntasRodada[perguntaIdx];

  respondido = false;

  var feedback = document.getElementById("batalha-feedback");

  if (feedback) {
    feedback.textContent = "";
    feedback.className = "batalha-feedback";
  }

  if (
    dados.dialogosAntes &&
    dados.dialogosAntes.length > 0 &&
    !dados.dialogoMostrado
  ) {
    dados.dialogoMostrado = true;
    iniciarDialogoPergunta(dados.dialogosAntes);
    return;
  }

  renderizarPerguntaAtual();
}

function renderizarPerguntaAtual() {
  if (perguntaIdx >= perguntasRodada.length) {
    if (hpInimigo <= 0) {
      concluirNivel();
    } else {
      finalizarBatalha(false);
    }

    return;
  }

  var dados = perguntasRodada[perguntaIdx];

  tempoInicioPergunta = Date.now(); // Inicia o relógio da pergunta
  tentativasPergunta = 0; // Reseta as tentativas falhas para esta pergunta

  var textoEl = document.getElementById("batalha-pergunta-texto");

  if (textoEl) {
    textoEl.textContent = dados.texto;
  }

  var feedback = document.getElementById("batalha-feedback");

  if (feedback) {
    feedback.textContent = "";
    feedback.className = "batalha-feedback";
  }

  var container = document.getElementById("batalha-opcoes");

  if (!container) {
    return;
  }

  var letras = ["A", "B", "C", "D"];

  var indices = [0, 1, 2, 3].sort(function () {
    return Math.random() - 0.5;
  });

  var novaCorreta = indices.indexOf(dados.correta);

  container.innerHTML = "";

  indices.forEach(function (idxOriginal, posicao) {
    var btn = document.createElement("button");

    btn.className = "batalha-opcao";

    btn.innerHTML =
      '<span class="opcao-letra">' +
      letras[posicao] +
      "</span>" +
      dados.opcoes[idxOriginal];

    btn.onclick = function () {
      responder(btn, posicao, novaCorreta, container);
    };
    btn.onmouseenter = tocarHover;

    container.appendChild(btn);
  });
}

function responder(btnClicado, posicao, correta, container) {
  if (respondido) {
    return;
  }

  respondido = true;

  var botoes = container.querySelectorAll(".batalha-opcao");

  botoes.forEach(function (b) {
    b.disabled = true;
  });

  var acertou = posicao === correta;
  var feedback = document.getElementById("batalha-feedback");

  var tempoResposta = (Date.now() - tempoInicioPergunta) / 1000;
  var pontosRecebidos = 0;

  if (acertou) {
    btnClicado.classList.add("correta");

    // Penaliza 5 pontos por segundo passado e 40 por cada tentativa errada antes de acertar
    let penalidadeTempo = Math.floor(tempoResposta) * 5;
    let penalidadeErro = tentativasPergunta * 40;

    // O mínimo que ele ganha por acertar é 20 pontos
    pontosRecebidos = Math.max(20, 100 - penalidadeTempo - penalidadeErro);
    scoreAtual += pontosRecebidos;
    mostrarFloatingScore("+" + pontosRecebidos, true, btnClicado);

    if (feedback) {
      feedback.textContent = "✓ CORRETO! DANO CAUSADO AO INIMIGO!";
      feedback.className = "batalha-feedback feedback-acerto";
    }

    hpInimigo -= 34;
    tocarEfeito("sfx-ataque-player");

    animarHit("batalha-sprite-inimigo");
  } else {
    btnClicado.classList.add("errada");

    if (botoes[correta]) {
      botoes[correta].classList.add("correta");
    }

    if (feedback) {
      feedback.textContent = "✗ ERRADO! VOCÊ SOFREU DANO!";
      feedback.className = "batalha-feedback feedback-erro";
    }

    pontosRecebidos = -20;
    scoreAtual += pontosRecebidos;
    if (scoreAtual < 0) scoreAtual = 0; // Impede score negativo

    tentativasPergunta++; // Registra a falha para a penalidade máxima na próxima tentativa
    mostrarFloatingScore(pontosRecebidos, false, btnClicado);

    hpJogador -= 34;
    tocarEfeito("sfx-dano-player");

    animarHit("batalha-sprite-jogador");
  }

  atualizarHUD();

  atualizarScoreHUD();

  setTimeout(function () {
    if (hpJogador <= 0) {
      finalizarBatalha(false);
      return;
    }

    if (hpInimigo <= 0) {
      concluirNivel();
      return;
    }

    // Se errar, o índice continua o mesmo e a pergunta se repete.
    if (acertou) {
      perguntaIdx++;
    }

    carregarPergunta();
  }, 500);
}

function concluirNivel() {
  if (hpInimigo > 0) {
    finalizarBatalha(false);
    return;
  }

  if (nivelAtual < totalNiveis) {
    mostrarVitoriaIntermediaria();
  } else {
    finalizarBatalha(true);
  }
}

function mostrarVitoriaIntermediaria() {
  var nivel = niveis[nivelAtual - 1];

  var icone = document.getElementById("fim-icone");
  var titulo = document.getElementById("erro-titulo");
  var desc = document.getElementById("erro-desc");
  var botoes = document.getElementById("erro-botoes");

  if (icone) {
    icone.textContent = "⚡";
  }

  if (titulo) {
    titulo.textContent = "NÍVEL " + nivelAtual + " VENCIDO!";
    titulo.style.color = "var(--cor-hp)";
    titulo.style.textShadow = "0 0 12px var(--cor-hp)";
  }

  if (desc) {
    desc.innerHTML =
      "<strong>" +
      nomeJogador +
      '</strong> derrotou <span style="color:var(--cor-perigo)">' +
      (nivel ? nivel.bossNome : "INIMIGO") +
      "</span>!<br>Próximo nível: <strong>" +
      (nivelAtual + 1) +
      " / " +
      totalNiveis +
      "</strong>";
  }

  if (botoes) {
    botoes.innerHTML =
      '<button class="btn btn-primario" onclick="proximoNivel()" aria-label="Próximo nível"><span aria-hidden="true">▶</span> PRÓXIMO NÍVEL</button>' +
      '<button class="btn btn-secundario" onclick="irPara(\'tela-inicial\')" aria-label="Voltar ao menu">◀ MENU</button>';
  }
  tocarEfeito("sfx-vitoria");
  irPara("tela-erro");
}

function proximoNivel() {
  nivelAtual++;

  irPara("tela-carregamento");

  var barra = document.getElementById("barra-progresso");
  var container = document.getElementById("barra-container");
  var status = document.getElementById("loading-status");
  var nivel = niveis[nivelAtual - 1];

  var msgs = [
    "Inicializando nível " + nivelAtual + "...",
    "Carregando " + (nivel ? nivel.nome : "área") + "...",
    "Detectando inimigo...",
    "Batalha iniciando!",
  ];

  var prog = 0;

  if (barra) {
    barra.style.width = "0%";
  }

  var iv = setInterval(function () {
    prog += Math.random() * 25 + 10;

    if (prog > 100) {
      prog = 100;
    }

    if (barra) {
      barra.style.width = prog + "%";
    }

    if (container) {
      container.setAttribute("aria-valuenow", Math.round(prog));
    }

    if (status) {
      status.textContent =
        msgs[Math.min(Math.floor((prog / 100) * msgs.length), msgs.length - 1)];
    }

    if (prog >= 100) {
      clearInterval(iv);

      setTimeout(function () {
        iniciarDialogoNivel(nivelAtual);
      }, 300);
    }
  }, 120);
}

function animarHit(spriteId) {
  var el = document.getElementById(spriteId);

  if (!el) {
    return;
  }

  el.classList.remove("sprite-hit");

  void el.offsetWidth;

  el.classList.add("sprite-hit");

  el.addEventListener(
    "animationend",
    function () {
      el.classList.remove("sprite-hit");
    },
    { once: true },
  );
}

function finalizarBatalha(vitoria) {
  salvarPontuacaoLocal();
  var icone = document.getElementById("fim-icone");
  var titulo = document.getElementById("erro-titulo");
  var desc = document.getElementById("erro-desc");
  var botoes = document.getElementById("erro-botoes");

  if (vitoria) {
    if (icone) {
      icone.textContent = "🏆";
    }

    if (titulo) {
      titulo.textContent = "MISSÃO CUMPRIDA!";
      titulo.style.color = "var(--cor-hp)";
      titulo.style.textShadow = "0 0 12px var(--cor-hp)";
    }

    if (desc) {
      desc.innerHTML =
        "Parabéns, <strong>" +
        nomeJogador +
        "</strong>!<br>Você derrotou todos os 5 bosses e protegeu os dados!";
    }
    tocarEfeito("sfx-vitoria");
  } else {
    if (icone) {
      icone.textContent = "⚠";
    }

    if (titulo) {
      titulo.textContent = "FALHA NO SISTEMA";
      titulo.style.color = "var(--cor-perigo)";
      titulo.style.textShadow = "0 0 12px var(--cor-perigo)";
    }

    if (desc) {
      desc.innerHTML =
        "Seus dados foram comprometidos.<br>Tente novamente, <strong>" +
        nomeJogador +
        "</strong>!";
    }
    tocarEfeito("sfx-gameover");
  }

  if (botoes) {
    botoes.innerHTML =
      '<button class="btn btn-danger" onclick="irPara(\'tela-inicial\')" aria-label="Voltar para tela inicial">Voltar para tela inicial <span aria-hidden="true">▶</span></button>';
  }

  irPara("tela-erro");
}

function abortarMissao() {
  if (confirm("Abortar missão? Você perderá o progresso atual.")) {
    irPara("tela-inicial");
  }
}

/* ── ÁUDIO ── */
function atualizarSlider(slider, fillId, valorId) {
  var fill = document.getElementById(fillId);
  var valor = document.getElementById(valorId);

  if (fill) {
    fill.style.width = slider.value + "%";
  }

  if (valor) {
    valor.textContent = slider.value + "%";
  }
}

function toggleMudo(btn, sliderId, valorId) {
  var pressionado = btn.getAttribute("aria-pressed") === "true";

  btn.setAttribute("aria-pressed", String(!pressionado));

  var slider = document.getElementById(sliderId);
  var valor = document.getElementById(valorId);
  var fillId = sliderId.replace("volume-", "fill-volume-");
  var fill = document.getElementById(fillId);

  if (!pressionado) {
    btn.style.opacity = "0.4";

    if (slider) {
      slider.dataset.valorAntes = slider.value;
      slider.value = 0;
    }

    if (valor) {
      valor.textContent = "0%";
    }

    if (fill) {
      fill.style.width = "0%";
    }
  } else {
    btn.style.opacity = "1";

    var antes =
      slider && slider.dataset.valorAntes ? slider.dataset.valorAntes : "50";

    if (slider) {
      slider.value = antes;
    }

    if (valor) {
      valor.textContent = antes + "%";
    }

    if (fill) {
      fill.style.width = antes + "%";
    }
  }
}

function resetarAudio() {
  var defaults = [
    {
      s: "volume-geral",
      f: "fill-volume-geral",
      v: "valor-volume-geral",
      val: 80,
    },
    {
      s: "volume-musica",
      f: "fill-volume-musica",
      v: "valor-volume-musica",
      val: 60,
    },
    {
      s: "volume-efeitos",
      f: "fill-volume-efeitos",
      v: "valor-volume-efeitos",
      val: 100,
    },
  ];

  defaults.forEach(function (d) {
    var sl = document.getElementById(d.s);
    var fi = document.getElementById(d.f);
    var va = document.getElementById(d.v);

    if (sl) {
      sl.value = d.val;
    }

    if (fi) {
      fi.style.width = d.val + "%";
    }

    if (va) {
      va.textContent = d.val + "%";
    }
  });

  ["mudo-geral", "mudo-musica", "mudo-efeitos"].forEach(function (id) {
    var btn = document.getElementById(id);

    if (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.style.opacity = "1";
    }
  });

  var st = document.getElementById("audio-status");

  if (st) {
    st.innerHTML =
      '<span class="status-dot status-ativo" aria-hidden="true"></span> Configurações restauradas';

    setTimeout(function () {
      if (st) {
        st.innerHTML =
          '<span class="status-dot status-ativo" aria-hidden="true"></span> Sistema de áudio ativo';
      }
    }, 2000);
  }
}

/* ---------------- SEÇÃO DO ÁUDIO ----------------- */
// Função que calcula o volume baseado nos sliders de configuração
function obterVolumeEfeitos() {
  var btnMudoGeral = document.getElementById("mudo-geral");
  var btnMudoEfeitos = document.getElementById("mudo-efeitos");

  var mudoGeral =
    btnMudoGeral && btnMudoGeral.getAttribute("aria-pressed") === "true";
  var mudoEfeitos =
    btnMudoEfeitos && btnMudoEfeitos.getAttribute("aria-pressed") === "true";

  // Se o botão de mudo geral ou de efeitos estiver ativo, volume é 0
  if (mudoGeral || mudoEfeitos) return 0;

  var sliderGeral = document.getElementById("volume-geral");
  var sliderEfeitos = document.getElementById("volume-efeitos");

  var volGeral = sliderGeral ? sliderGeral.value / 100 : 0.8;
  var volEfeitos = sliderEfeitos ? sliderEfeitos.value / 100 : 1.0;

  // O volume final do efeito é a multiplicação do Geral pelo Específico
  return volGeral * volEfeitos;
}

// Variáveis para evitar o spam de audio do hover
var ultimoToqueHover = 0;
var cooldownHover = 100;

// ||Função para tocar o hover||
function tocarHover() {
  var agora = Date.now();
  if (agora - ultimoToqueHover < cooldownHover) {
    return;
  }

  var somOriginal = document.getElementById("sfx-hover");
  if (!somOriginal) return;

  var volumeFinal = obterVolumeEfeitos();

  if (volumeFinal > 0) {
    ultimoToqueHover = agora;
    var somClone = somOriginal.cloneNode();
    somClone.volume = volumeFinal;
    somClone.play().catch(function (e) {});
    somClone.onended = function () {
      somClone = null;
    };
  }
}

// Atribui o som de hover aos botões quando o jogo carrega
document.addEventListener("DOMContentLoaded", function () {
  var botoes = document.querySelectorAll(".btn, .batalha-opcao");
  botoes.forEach(function (btn) {
    btn.addEventListener("mouseenter", tocarHover);
  });
});

// ||Função genérica para tocar qualquer efeito sonoro com sobreposição fluida||
function tocarEfeito(idElemento) {
  var somOriginal = document.getElementById(idElemento);
  if (!somOriginal) return;

  var volumeFinal = obterVolumeEfeitos();

  if (volumeFinal > 0) {
    var somClone = somOriginal.cloneNode();
    somClone.volume = volumeFinal;
    somClone.play().catch(function (e) {});
    somClone.onended = function () {
      somClone = null;
    };
  }
}

/* ================ LÓGICA DE PONTUAÇÃO E RANKING ================ */

function atualizarScoreHUD() {
  var display = document.getElementById("batalha-score-display");
  if (display) display.textContent = scoreAtual;
}

function mostrarFloatingScore(texto, positivo, botaoReferencia) {
  var container = document.getElementById("floating-score-container");
  if (!container || !botaoReferencia) return;

  var rect = botaoReferencia.getBoundingClientRect();
  var containerRect = container.getBoundingClientRect();

  var span = document.createElement("span");
  span.className =
    "floating-score " + (positivo ? "floating-positivo" : "floating-negativo");
  span.textContent = texto;

  span.style.left = rect.left - containerRect.left + rect.width / 2 - 20 + "px";
  span.style.top = rect.top - containerRect.top + "px";

  container.appendChild(span);

  setTimeout(function () {
    span.remove();
  }, 1000);
}

function salvarPontuacaoLocal() {
  if (scoreAtual === 0) return;

  var ranking = JSON.parse(localStorage.getItem("dataPlanetRanking")) || [];

  var bonusFinal = hpJogador * 5;
  var scoreFinalTotal = scoreAtual + bonusFinal;

  ranking.push({ nome: nomeJogador, score: scoreFinalTotal });

  // Ordena do maior para o menor e mantém o TOP 5
  ranking.sort(function (a, b) {
    return b.score - a.score;
  });
  ranking = ranking.slice(0, 5);

  localStorage.setItem("dataPlanetRanking", JSON.stringify(ranking));
}

// Injeta os dados na tela antes de ir para ela
function abrirRanking() {
  var ranking = JSON.parse(localStorage.getItem("dataPlanetRanking")) || [];
  var listaEl = document.getElementById("lista-ranking");

  if (listaEl) {
    listaEl.innerHTML = "";
    if (ranking.length === 0) {
      listaEl.innerHTML =
        '<li class="ranking-item"><span class="rank-nome" style="text-align:center; width:100%;">BANCO DE DADOS VAZIO</span></li>';
    } else {
      ranking.forEach(function (jog, i) {
        var posClass = "";
        if (i === 0) posClass = "ranking-1";
        else if (i === 1) posClass = "ranking-2";
        else if (i === 2) posClass = "ranking-3";

        var numFormatado = (i + 1).toString().padStart(2, "0");

        listaEl.innerHTML +=
          '<li class="ranking-item ' +
          posClass +
          '" aria-label="' +
          (i + 1) +
          'º lugar">' +
          '<span class="rank-pos" aria-hidden="true">' +
          numFormatado +
          "</span>" +
          '<span class="rank-nome">' +
          jog.nome +
          "</span>" +
          '<span class="rank-score">' +
          jog.score +
          "</span>" +
          "</li>";
      });
    }
  }
  irPara("tela-ranking");
}
