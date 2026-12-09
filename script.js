"use strict";

// O JSON é partilhado com a página do Diário de Aprendizagem IEFP.
// A página profissional apenas lê o catálogo; não altera o ficheiro remoto.
const TRAINING_DATA_URL =
  "https://raw.githubusercontent.com/gonzasego/gonzalosegovia.github.io/refs/heads/main/datos.json";
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

const byId = (id) => document.getElementById(id);

function initYear() {
  const year = byId("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initMobileMenu() {
  const toggle = byId("menuToggle");
  const nav = byId("navLinks");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.classList.remove("active");
    nav.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  };

  toggle.addEventListener("click", () => {
    const willOpen = !nav.classList.contains("active");
    toggle.classList.toggle("active", willOpen);
    nav.classList.toggle("active", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
    toggle.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
  });
}

function formatPercent(value) {
  return new Intl.NumberFormat("pt-PT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value) + "%";
}

function showProgressError(message) {
  const panel = byId("trainingProgressPanel");
  const percent = byId("formProgressPercent");
  const count = byId("formProgressCount");
  const bar = byId("formProgressBar");
  const track = byId("formProgressTrack");
  const error = byId("formProgressError");

  if (panel) panel.setAttribute("aria-busy", "false");
  if (percent) percent.textContent = "—";
  if (count) count.textContent = "Progresso não disponível";
  if (bar) bar.style.width = "0%";
  if (track) track.setAttribute("aria-valuenow", "0");
  if (error) {
    error.hidden = false;
    error.textContent = message;
  }
}

function isGeneralMaterial(uc) {
  const clean = String(uc || "").trim();
  if (!clean) return false;
  if (/^UC\d+/i.test(clean)) return false;
  const lower = clean.toLowerCase();
  return lower.startsWith("material") || lower === "material de apoio";
}

function extractUnitCode(uc) {
  const match = String(uc || "").trim().match(/^(UC\d+)/i);
  return match ? match[1].toUpperCase() : "";
}

// Replica a regra utilizada pelo Diário de Aprendizagem para obter o estado de cada UC.
function calculateStatesByTrainer(trainer, data) {
  const keyPrefix = `${trainer}||`;
  const storedStates = data.estado_ucs && typeof data.estado_ucs === "object"
    ? data.estado_ucs
    : {};
  const result = {};
  let foundStoredStates = false;

  Object.entries(storedStates).forEach(([key, value]) => {
    if (!key.startsWith(keyPrefix)) return;

    const uc = key.slice(keyPrefix.length);
    if (!isGeneralMaterial(uc)) {
      result[uc] = value;
      foundStoredStates = true;
    }
  });

  // Quando há estados guardados para este formador, estes prevalecem.
  if (foundStoredStates) return result;

  const orderedUnits = [];
  const savedOrder = Array.isArray(data.orden_ucs_formador?.[trainer])
    ? data.orden_ucs_formador[trainer]
    : [];

  savedOrder.forEach((uc) => {
    if (uc && !isGeneralMaterial(uc) && !orderedUnits.includes(uc)) {
      orderedUnits.push(uc);
    }
  });

  (Array.isArray(data.entradas) ? data.entradas : [])
    .filter((entry) => entry.formador === trainer && entry.uc && !isGeneralMaterial(entry.uc))
    .forEach((entry) => {
      if (!orderedUnits.includes(entry.uc)) orderedUnits.push(entry.uc);
    });

  const activeUnit = orderedUnits.length ? orderedUnits[orderedUnits.length - 1] : null;
  orderedUnits.forEach((uc) => {
    result[uc] = uc === activeUnit ? "em_processo" : "concluida";
  });

  return result;
}

function getDiaryCatalog(data) {
  const catalog = Array.isArray(data.catalogo_ucs) ? data.catalogo_ucs : [];
  if (catalog.length === 0) {
    throw new Error("O catálogo catalogo_ucs não existe ou está vazio no JSON.");
  }

  const trainers = Array.isArray(data.formadores) ? data.formadores : [];
  const entries = Array.isArray(data.entradas) ? data.entradas : [];
  const statesByTrainer = new Map();

  trainers.forEach((trainer) => {
    statesByTrainer.set(trainer, calculateStatesByTrainer(trainer, data));
  });

  const repositoryUnits = new Map();
  entries.forEach((entry) => {
    if (!entry.uc || isGeneralMaterial(entry.uc)) return;

    const code = extractUnitCode(entry.uc);
    if (!code) return;

    const trainerStates = statesByTrainer.get(entry.formador) || {};
    const state = trainerStates[entry.uc] || entry.estado_uc || "concluida";

    // Mantém a prioridade do diário: uma UC em curso prevalece sobre a concluída.
    if (!repositoryUnits.has(code) || state === "em_processo") {
      repositoryUnits.set(code, { state });
    }
  });

  return catalog.map((unit) => {
    const code = String(unit.codigo || "").toUpperCase();
    const repositoryUnit = repositoryUnits.get(code);
    return {
      ...unit,
      estado: repositoryUnit ? repositoryUnit.state : (unit.estado || "por_iniciar")
    };
  });
}

function calculateTrainingProgress(data) {
  const finalCatalog = getDiaryCatalog(data);
  const total = finalCatalog.length;
  const completed = finalCatalog.filter((unit) => unit.estado === "concluida").length;

  return {
    completed,
    total,
    percent: total > 0 ? (completed / total) * 100 : 0
  };
}

function renderTrainingProgress(progress) {
  const panel = byId("trainingProgressPanel");
  const percent = byId("formProgressPercent");
  const count = byId("formProgressCount");
  const bar = byId("formProgressBar");
  const track = byId("formProgressTrack");
  const error = byId("formProgressError");
  const message = byId("formProgressMessage");

  if (panel) panel.setAttribute("aria-busy", "false");
  if (error) error.hidden = true;
  if (percent) percent.textContent = formatPercent(progress.percent);
  if (count) {
    count.textContent = `${progress.completed} de ${progress.total} UCs concluídas`;
  }
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, progress.percent))}%`;
  if (track) track.setAttribute("aria-valuenow", progress.percent.toFixed(1));
  if (message) message.innerHTML = '<span class="sync-dot" aria-hidden="true"></span> Sincronizado com o diário de aprendizagem';
}

let lastSuccessfulProgressUpdate = 0;
let progressRequestInFlight = false;

async function updateTrainingProgress() {
  if (progressRequestInFlight) return;
  progressRequestInFlight = true;

  try {
    const separator = TRAINING_DATA_URL.includes("?") ? "&" : "?";
    const url = `${TRAINING_DATA_URL}${separator}v=${Date.now()}`;
    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`O repositório respondeu com o código ${response.status}.`);
    }

    const data = await response.json();
    const progress = calculateTrainingProgress(data);
    renderTrainingProgress(progress);
    lastSuccessfulProgressUpdate = Date.now();
  } catch (error) {
    console.error("Não foi possível atualizar o progresso IEFP:", error);
    showProgressError("Não foi possível obter os dados agora. Consulte o diário de formação e tente novamente mais tarde.");
  } finally {
    progressRequestInFlight = false;
  }
}

function initTrainingProgress() {
  const panel = byId("trainingProgressPanel");
  if (!panel) return;

  updateTrainingProgress();
  window.setInterval(updateTrainingProgress, REFRESH_INTERVAL_MS);

  document.addEventListener("visibilitychange", () => {
    const isVisible = document.visibilityState === "visible";
    const dataIsOld = Date.now() - lastSuccessfulProgressUpdate > 60 * 1000;
    if (isVisible && dataIsOld) updateTrainingProgress();
  });
}

function initContactForm() {
  const form = byId("contactForm");
  const submitButton = byId("submitBtn");
  const status = byId("formStatus");
  if (!form || !submitButton || !status) return;

  const originalButtonHTML = submitButton.innerHTML;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";

    // O honeypot ajuda a filtrar submissões automáticas simples.
    const honeypot = form.querySelector('[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== "") {
      form.reset();
      return;
    }

    if (!form.reportValidity()) return;
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    submitButton.textContent = "A enviar mensagem…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        let errorMessage = "Não foi possível enviar a mensagem. Tente novamente.";
        try {
          const result = await response.json();
          if (Array.isArray(result.errors) && result.errors.length > 0) {
            errorMessage = result.errors.map((item) => item.message).join(" ");
          }
        } catch (_) {
          // Mantém a mensagem genérica quando a resposta não é JSON.
        }
        throw new Error(errorMessage);
      }

      form.reset();
      status.textContent = "Mensagem enviada com sucesso. Obrigado pelo contacto!";
      status.classList.add("success");
    } catch (error) {
      status.textContent = error.message || "Ocorreu um erro. Verifique a ligação e tente novamente.";
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initMobileMenu();
  initTrainingProgress();
  initContactForm();
});
