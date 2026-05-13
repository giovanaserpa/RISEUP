let nomeConfirmado = "";

/* -------------------- NAVEGAÇÃO ----------------------------- */

function mostrarTela(idTela) {
  document.querySelectorAll(".tela").forEach((tela) => {
    tela.classList.remove("ativa");
  });

  const telaDestino = document.getElementById(idTela);
  if (!telaDestino) return;

  telaDestino.classList.add("ativa");

  if (idTela === "tela-carregamento") {
    iniciarCarregamento();
  }

  if (idTela === "tela-inicial") {
    atualizarNomeDisplay();
  }

  if (idTela === "tela-cadastro") {
    const input = document.getElementById("nome-jogador");
    if (input && nomeConfirmado) {
      input.value = nomeConfirmado;
    }
    const erroCadastro = document.getElementById("erro-cadastro");
    if (erroCadastro) erroCadastro.style.display = "none";
  }
}

/* --------------------- CADASTRO ------------------------- */

function confirmarCadastro() {
  const input = document.getElementById("nome-jogador");
  const erroCadastro = document.getElementById("erro-cadastro");
  const valor = input ? input.value.trim() : "";

  if (!valor) {
    if (erroCadastro) {
      erroCadastro.textContent = "⚠ Digite seu nome antes de continuar!";
      erroCadastro.style.display = "block";
    }
    input?.focus();
    return;
  }

  nomeConfirmado = valor;
  if (erroCadastro) erroCadastro.style.display = "none";
  mostrarTela("tela-inicial");
}

/* --------------------- JOGO----------------------------- */

function iniciarJogo() {
  if (!nomeConfirmado) {
    mostrarTela("tela-cadastro");
    const erroCadastro = document.getElementById("erro-cadastro");
    if (erroCadastro) {
      erroCadastro.textContent = "⚠ Digite seu nome antes de iniciar o jogo!";
      erroCadastro.style.display = "block";
    }
    document.getElementById("nome-jogador")?.focus();
    return;
  }
  mostrarTela("tela-carregamento");
}

function abortar() {
  mostrarTela("tela-inicial");
}

/* ------------------- CARREGAMENTO ----------------- */

function iniciarCarregamento() {
  const barra = document.getElementById("barra-progresso");
  const status = document.getElementById("loading-status");
  const progressEl = document.querySelector(".barra-container");

  const mensagens = [
    "Inicializando protocolos...",
    "Carregando banco de dados LGPD...",
    "Gerando instância do inimigo...",
    "Compilando cartas de governança...",
    "Pronto para combate!",
  ];

  if (barra) {
    barra.style.animation = "none";
    barra.offsetHeight;
    barra.style.animation = "";
    progressEl?.setAttribute("aria-valuenow", "0");
  }

  let idx = 0;
  const intervalo = setInterval(() => {
    if (status && idx < mensagens.length) {
      status.textContent = mensagens[idx];
      const progresso = Math.round((idx / (mensagens.length - 1)) * 100);
      progressEl?.setAttribute("aria-valuenow", progresso);
      idx++;
    }
  }, 600);

  setTimeout(() => {
    clearInterval(intervalo);
    mostrarTela("tela-jogo");
  }, 3200);
}

/* -------------DISPLAY DO NOME-------------------  */

function atualizarNomeDisplay() {
  const display = document.getElementById("nome-display");
  if (display) {
    display.textContent = nomeConfirmado
      ? nomeConfirmado.toUpperCase()
      : "ANÔNIMO";
  }
}

/*-----------------CONFIGURAÇÕES-------------------*/
/* --- MÓDULO DE ÁUDIO --- */

const AUDIO_PADRAO = { geral: 80, musica: 60, efeitos: 100 };

// Estado dos volumes e mudos
const audioState = {
  volumes: { ...AUDIO_PADRAO },
  mudo: { geral: false, musica: false, efeitos: false },
};

// Carrega do localStorage se existir
function carregarAudio() {
  const salvo = localStorage.getItem("dataplanet-audio");
  if (salvo) {
    try {
      const parsed = JSON.parse(salvo);
      Object.assign(audioState.volumes, parsed.volumes ?? {});
      Object.assign(audioState.mudo, parsed.mudo ?? {});
    } catch (_) {}
  }
}

function salvarAudio() {
  localStorage.setItem("dataplanet-audio", JSON.stringify(audioState));
}

// Aplica o estado atual na UI
function aplicarEstadoAudio() {
  ["geral", "musica", "efeitos"].forEach((canal) => {
    const slider = document.getElementById(`volume-${canal}`);
    const fill = document.getElementById(`fill-volume-${canal}`);
    const valor = document.getElementById(`valor-volume-${canal}`);
    const mudo = document.getElementById(`mudo-${canal}`);
    const vol = audioState.volumes[canal];
    const isMudo = audioState.mudo[canal];

    if (!slider) return;

    slider.value = vol;
    slider.setAttribute("aria-valuenow", vol);
    slider.classList.toggle("mutado", isMudo);

    if (fill) fill.style.width = isMudo ? "0%" : `${vol}%`;
    if (valor) {
      valor.textContent = isMudo ? "MUDO" : `${vol}%`;
      valor.classList.toggle("mutado", isMudo);
    }
    if (mudo) {
      mudo.setAttribute("aria-pressed", String(isMudo));
    }
  });

  // Atualiza status no rodapé
  const qualquerMudo = Object.values(audioState.mudo).some(Boolean);
  const statusEl = document.getElementById("audio-status");
  const statusDot = statusEl?.querySelector(".status-dot");
  if (statusEl) {
    statusEl.innerHTML = qualquerMudo
      ? '<span class="status-dot status-mutado" aria-hidden="true"></span> Áudio parcialmente silenciado'
      : '<span class="status-dot status-ativo" aria-hidden="true"></span> Sistema de áudio ativo';
  }
}

// Listener de cada slider
function bindSlider(canal) {
  const slider = document.getElementById(`volume-${canal}`);
  if (!slider) return;

  slider.addEventListener("input", () => {
    const vol = parseInt(slider.value);
    audioState.volumes[canal] = vol;
    // Desmuta automaticamente ao mover o slider
    if (vol > 0 && audioState.mudo[canal]) {
      audioState.mudo[canal] = false;
    }
    aplicarEstadoAudio();
    salvarAudio();
  });
}

// Listener de cada botão mudo
function bindMudo(canal) {
  const btn = document.getElementById(`mudo-${canal}`);
  if (!btn) return;

  btn.addEventListener("click", () => {
    audioState.mudo[canal] = !audioState.mudo[canal];
    aplicarEstadoAudio();
    salvarAudio();
  });
}

// Toggle do painel expansível
function togglePainelAudio() {
  const painel = document.getElementById("painel-audio");
  const btnAudio = document.getElementById("btn-audio");
  if (!painel || !btnAudio) return;

  const aberto = painel.classList.toggle("aberto");
  painel.setAttribute("aria-hidden", String(!aberto));
  btnAudio.setAttribute("aria-expanded", String(aberto));
}

function inicializarAudio() {
  carregarAudio();
  aplicarEstadoAudio();

  ["geral", "musica", "efeitos"].forEach((c) => {
    bindSlider(c);
    bindMudo(c);
  });

  document
    .getElementById("btn-audio")
    ?.addEventListener("click", togglePainelAudio);

  document.getElementById("btn-reset-audio")?.addEventListener("click", () => {
    audioState.volumes = { ...AUDIO_PADRAO };
    audioState.mudo = { geral: false, musica: false, efeitos: false };
    aplicarEstadoAudio();
    salvarAudio();
  });
}

// Inicia o módulo
inicializarAudio();

/* --------------- EVENTOS ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nome-jogador");
  const erroCadastro = document.getElementById("erro-cadastro");

  /* --- Cadastro --- */
  if (input) {
    // Esconde o erro enquanto o usuário digita
    input.addEventListener("input", () => {
      if (input.value.trim() !== "" && erroCadastro) {
        erroCadastro.style.display = "none";
      }
    });

    // Confirma ao pressionar Enter
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") confirmarCadastro();
    });
  }

  // Botões da tela de cadastro
  document
    .getElementById("btn-confirmar-cadastro")
    ?.addEventListener("click", confirmarCadastro);

  document
    .getElementById("btn-voltar-cadastro")
    ?.addEventListener("click", () => mostrarTela("tela-inicial"));

  /* --- Menu inicial --- */
  document
    .getElementById("btn-novo-jogo")
    ?.addEventListener("click", iniciarJogo);

  document
    .getElementById("btn-ranking")
    ?.addEventListener("click", () => mostrarTela("tela-ranking"));

  document
    .getElementById("btn-configuracoes")
    ?.addEventListener("click", () => mostrarTela("tela-configuracoes"));

  document
    .getElementById("btn-voltar-inicial")
    ?.addEventListener("click", () => mostrarTela("tela-cadastro"));

  /* --- Ranking --- */
  document
    .getElementById("btn-voltar-ranking")
    ?.addEventListener("click", () => mostrarTela("tela-inicial"));

  /* --- Configurações(temp) --- */
  document
    .getElementById("btn-controles")
    ?.addEventListener("click", () =>
      alert("Sem configuração disponível no momento."),
    );

  document
    .getElementById("btn-creditos")
    ?.addEventListener("click", () =>
      alert("Sem configuração disponível no momento."),
    );

  document
    .getElementById("btn-voltar-config")
    ?.addEventListener("click", () => mostrarTela("tela-inicial"));

  /* --- Tela de erro --- */
  document
    .getElementById("btn-erro-relatorio")
    ?.addEventListener("click", () => mostrarTela("tela-inicial"));

  /* --- Tela de jogo --- */
  document.getElementById("btn-abortar")?.addEventListener("click", abortar);
});
