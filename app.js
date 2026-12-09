/* ============================================================================
   ESTADO DA APLICAÇÃO E PERSISTÊNCIA LOCAL (LOCALSTORAGE)
   ============================================================================ */
const STORAGE_MASTERED_KEY = "caderno_enem_mastered_v1";
const STORAGE_STATS_KEY = "caderno_enem_stats_v1";
const STORAGE_CARDS_KEY = "caderno_enem_cards_perf_v1";
const STORAGE_MM_STYLE_KEY = "caderno_enem_mm_style_v1";

let masteredTopics = new Set();
let userStats = { answered: 0, right: 0, wrong: 0 };
let cardPerf = {};
let currentMindmapStyle = "classic"; // "classic" | "organic" | "editorial"
let isMindmapExpanded = false;

try {
  const savedM = JSON.parse(localStorage.getItem(STORAGE_MASTERED_KEY) || "[]");
  if (Array.isArray(savedM)) masteredTopics = new Set(savedM);
} catch (e) {
  masteredTopics = new Set();
}

try {
  const savedS = JSON.parse(localStorage.getItem(STORAGE_STATS_KEY) || "null");
  if (savedS && typeof savedS.answered === "number") {
    userStats = {
      answered: savedS.answered || 0,
      right: savedS.right || 0,
      wrong: savedS.wrong || 0
    };
  }
} catch (e) {
  userStats = { answered: 0, right: 0, wrong: 0 };
}

try {
  const savedC = JSON.parse(localStorage.getItem(STORAGE_CARDS_KEY) || "{}");
  if (savedC && typeof savedC === "object") cardPerf = savedC;
} catch (e) {
  cardPerf = {};
}

try {
  const savedStyle = localStorage.getItem(STORAGE_MM_STYLE_KEY);
  if (savedStyle === "classic" || savedStyle === "organic" || savedStyle === "editorial") {
    currentMindmapStyle = savedStyle;
  }
} catch (e) {
  currentMindmapStyle = "classic";
}

function saveMindmapStyle(style) {
  currentMindmapStyle = style;
  try {
    localStorage.setItem(STORAGE_MM_STYLE_KEY, style);
  } catch (e) {}
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify([...masteredTopics]));
    localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(userStats));
    localStorage.setItem(STORAGE_CARDS_KEY, JSON.stringify(cardPerf));
  } catch (e) {}
  updateGlobalStats();
  renderHomeStats();
}

let currentView = "home"; // "home" | "topic"
let currentSubjectId = STUDY_DATA[0].id;
let currentTopicId = STUDY_DATA[0].topics[0].id;
let currentMode = "mindmap"; // "mindmap" | "flashcards" | "fillblank"

// Estado dos flashcards
let activeDeck = [];
let cardIndex = 0;
let isFlipped = false;
let correctCount = 0;
let missedCards = [];
let isTransitioning = false;

// Estado do joguinho Completar
let fbDeck = [];
let fbIndex = 0;
let fbSlots = [];
let fbChips = [];
let fbFirstTryCorrect = 0;
let fbAttemptedCurrent = false;
let fbLocked = false;

/* ============================================================================
   REFERÊNCIAS DO DOM
   ============================================================================ */
const topbarInnerEl = document.querySelector(".topbar-inner");
const appLayoutEl = document.querySelector(".app-layout");
const homeSideLeftEl = document.getElementById("home-side-left");
const homeSideRightEl = document.getElementById("home-side-right");
const brandHomeBtn = document.getElementById("brand-home-btn");
const sidebarHomeBtn = document.getElementById("sidebar-home-btn");
const sidebarCurrentSubjectEl = document.getElementById("sidebar-current-subject");
const toggleSubjectsBtn = document.getElementById("toggle-subjects-btn");
const subjectTabsEl = document.getElementById("subject-tabs");
const topicListEl = document.getElementById("topic-list");
const topicsHeadingEl = document.getElementById("topics-heading");
const globalProgressPillEl = document.getElementById("global-progress-pill");

const viewHomeEl = document.getElementById("view-home");
const viewEmptySubjectEl = document.getElementById("view-empty-subject");
const emptySubjectIconEl = document.getElementById("empty-subject-icon");
const emptySubjectCrumbEl = document.getElementById("empty-subject-crumb");
const emptySubjectTitleEl = document.getElementById("empty-subject-title");
const emptyBackHomeBtn = document.getElementById("empty-back-home-btn");
const viewTopicContainerEl = document.getElementById("view-topic-container");
const workspaceCrumbEl = document.getElementById("workspace-crumb");
const workspaceTitleEl = document.getElementById("workspace-title");

// Home elements
const statAnsweredEl = document.getElementById("stat-answered");
const statRightEl = document.getElementById("stat-right");
const statWrongEl = document.getElementById("stat-wrong");
const statMasteredEl = document.getElementById("stat-mastered");
const ratioRightLabelEl = document.getElementById("ratio-right-label");
const ratioWrongLabelEl = document.getElementById("ratio-wrong-label");
const ratioFillRightEl = document.getElementById("ratio-fill-right");
const ratioFillWrongEl = document.getElementById("ratio-fill-wrong");
const resetProgressBtn = document.getElementById("reset-progress-btn");
const resetConfirmBox = document.getElementById("reset-confirm-box");
const resetConfirmYes = document.getElementById("reset-confirm-yes");
const resetConfirmNo = document.getElementById("reset-confirm-no");

const quickSubjectSelect = document.getElementById("quick-subject-select");
const quickTopicSelect = document.getElementById("quick-topic-select");
const quickGoMindmapBtn = document.getElementById("quick-go-mindmap");
const quickGoFlashcardsBtn = document.getElementById("quick-go-flashcards");
const quickGoFillblankBtn = document.getElementById("quick-go-fillblank");

// Topic / Flashcards / Completar elements
const modeSwitcherEl = document.querySelector(".mode-switcher");
const tabMindmapBtn = document.getElementById("tab-mindmap");
const tabFlashcardsBtn = document.getElementById("tab-flashcards");
const tabFillblankBtn = document.getElementById("tab-fillblank");
const viewMindmapEl = document.getElementById("view-mindmap");
const viewFlashcardsEl = document.getElementById("view-flashcards");
const viewFillblankEl = document.getElementById("view-fillblank");

// Elementos do jogo Completar
const fbStudyScreen = document.getElementById("fb-study-screen");
const fbSummaryScreen = document.getElementById("fb-summary-screen");
const fbSegmentsEl = document.getElementById("fb-segments");
const fbCounterEl = document.getElementById("fb-counter");
const fbCardWrapperEl = document.getElementById("fb-card-wrapper");
const fbTypeBadgeEl = document.getElementById("fb-type-badge");
const fbSentenceEl = document.getElementById("fb-sentence");
const fbBankEl = document.getElementById("fb-bank");
const fbFeedbackEl = document.getElementById("fb-feedback");
const fbActionsInitialEl = document.getElementById("fb-actions-initial");
const fbActionsWrongEl = document.getElementById("fb-actions-wrong");
const fbActionsNextEl = document.getElementById("fb-actions-next");
const fbClearBtn = document.getElementById("fb-clear-btn");
const fbCheckBtn = document.getElementById("fb-check-btn");
const fbRetryBtn = document.getElementById("fb-retry-btn");
const fbRevealBtn = document.getElementById("fb-reveal-btn");
const fbNextBtn = document.getElementById("fb-next-btn");
const fbScorePercentEl = document.getElementById("fb-score-percent");
const fbScoreHeadlineEl = document.getElementById("fb-score-headline");
const fbScoreFeedbackEl = document.getElementById("fb-score-feedback");
const fbRestartBtn = document.getElementById("fb-restart-btn");
const fbGotoFcBtn = document.getElementById("fb-goto-fc-btn");

// Elementos dos Flashcards
const fcWelcomeScreen = document.getElementById("fc-welcome-screen");
const fcStudyScreen = document.getElementById("fc-study-screen");
const fcSummaryScreen = document.getElementById("fc-summary-screen");
const fcWelcomeTitle = document.getElementById("fc-welcome-title");
const fcWelcomeTopic = document.getElementById("fc-welcome-topic");
const fcDeckCount = document.getElementById("fc-deck-count");
const fcPriorityNotice = document.getElementById("fc-priority-notice");
const fcStartBtn = document.getElementById("fc-start-btn");
const fcSegmentsEl = document.getElementById("fc-segments");
const fcCounterEl = document.getElementById("fc-counter");
const cardWrapperEl = document.getElementById("card-wrapper");
const cardContainerEl = document.getElementById("card-container");
const cardInnerEl = document.getElementById("card-inner");
const cardFocusBadgeEl = document.getElementById("card-focus-badge");
const cardFrontTextEl = document.getElementById("card-front-text");
const cardBackHighlightEl = document.getElementById("card-back-highlight");
const cardBackExplanationEl = document.getElementById("card-back-explanation");
const fcWrongBtn = document.getElementById("fc-wrong-btn");
const fcRightBtn = document.getElementById("fc-right-btn");
const fcScorePercentEl = document.getElementById("fc-score-percent");
const fcScoreHeadlineEl = document.getElementById("fc-score-headline");
const fcScoreFeedbackEl = document.getElementById("fc-score-feedback");
const fcMissedBoxEl = document.getElementById("fc-missed-box");
const fcMissedCountEl = document.getElementById("fc-missed-count");
const fcMissedListEl = document.getElementById("fc-missed-list");
const fcRetryMissedBtn = document.getElementById("fc-retry-missed-btn");
const fcRestartAllBtn = document.getElementById("fc-restart-all-btn");

const redMistOverlay = document.getElementById("red-mist-overlay");
const glitterCanvas = document.getElementById("glitter-canvas");
const ctx = glitterCanvas.getContext("2d");

/* ============================================================================
   FUNÇÕES AUXILIARES DE DADOS E TEMA POR MATÉRIA
   ============================================================================ */
function getCurrentSubject() {
  return STUDY_DATA.find((s) => s.id === currentSubjectId) || STUDY_DATA[0];
}

function getCurrentTopic() {
  const subj = getCurrentSubject();
  if (!subj.topics || subj.topics.length === 0) return null;
  return subj.topics.find((t) => t.id === currentTopicId) || subj.topics[0];
}

function applySubjectAccent() {
  const subj = getCurrentSubject();
  document.documentElement.style.setProperty("--subj-accent", subj.accent);
  document.documentElement.style.setProperty("--subj-bg", subj.accentBg);
  document.documentElement.style.setProperty("--subj-border", subj.accentBorder || subj.accent);
}

function getTotalTopicsCount() {
  return STUDY_DATA.reduce((acc, s) => acc + s.topics.length, 0);
}

function updateGlobalStats() {
  const totalTopics = getTotalTopicsCount();
  globalProgressPillEl.textContent = `✦ ${masteredTopics.size}/${totalTopics} tópicos dominados`;
}

function updateLayoutForMode() {
  const inMindmap = currentView === "topic" && currentMode === "mindmap";
  const inHome = currentView === "home";
  const needsWide = inMindmap && (currentMindmapStyle === "organic" || currentMindmapStyle === "editorial");

  if (!inMindmap) isMindmapExpanded = false;

  if (homeSideLeftEl) homeSideLeftEl.classList.toggle("hidden", !inHome);
  if (homeSideRightEl) homeSideRightEl.classList.toggle("hidden", !inHome);

  if (appLayoutEl) {
    appLayoutEl.classList.toggle("is-home", inHome);
    appLayoutEl.classList.toggle("mm-wide", !inHome && needsWide && !isMindmapExpanded);
    appLayoutEl.classList.toggle("mm-fullscreen", inMindmap && isMindmapExpanded);
  }
  if (topbarInnerEl) {
    topbarInnerEl.classList.toggle("mm-wide", inHome || needsWide || (inMindmap && isMindmapExpanded));
  }
}

/* Desenha linhas em L arredondadas e linhas retas conectando cada cartão ao centro no modo Conectado */
function drawEditorialConnectors() {
  const grid = viewMindmapEl.querySelector(".mm-editorial-grid");
  const svg = viewMindmapEl.querySelector(".mm-editorial-grid > .mm-connectors-svg");
  const centerEl = viewMindmapEl.querySelector(".mm-editorial-center");
  if (!grid || !svg || !centerEl) return;

  if (window.innerWidth <= 960) {
    svg.innerHTML = "";
    return;
  }

  const gRect = grid.getBoundingClientRect();
  const cRect = centerEl.getBoundingClientRect();
  if (gRect.width === 0 || gRect.height === 0) return;

  const W = Math.round(gRect.width);
  const H = Math.round(gRect.height);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const cLeft = cRect.left - gRect.left;
  const cRight = cRect.right - gRect.left;
  const cTop = cRect.top - gRect.top;
  const cBottom = cRect.bottom - gRect.top;
  const cWidth = cRect.width;

  const strokeColor = "#8B6BB8";
  let pathsHtml = "";

  function connectColumn(selector, side) {
    const nodes = Array.from(grid.querySelectorAll(selector));
    const topNodes = [];
    const midNodes = [];
    const botNodes = [];

    nodes.forEach((node) => {
      const nRect = node.getBoundingClientRect();
      const midY = nRect.top + nRect.height / 2 - gRect.top;
      if (midY < cTop - 2) topNodes.push({ nRect, midY });
      else if (midY > cBottom + 2) botNodes.push({ nRect, midY });
      else midNodes.push({ nRect, midY });
    });

    const drawAnchorSquare = (x, y) =>
      `<rect x="${(x - 3.5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="7" height="7" rx="1.5" fill="#FAF5EC" stroke="${strokeColor}" stroke-width="1.8" />`;

    // Cartões acima do centro -> cotovelo arredondado entrando no topo do bloco central
    topNodes.forEach(({ nRect, midY }, idx) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4;
      const sy = midY;
      const spread = topNodes.length > 1 ? 0.18 + (idx / (topNodes.length - 1)) * 0.22 : 0.28;
      const elbowX = side === "left" ? cLeft + cWidth * spread : cRight - cWidth * spread;
      const ey = cTop - 6;
      const r = Math.max(4, Math.min(13, Math.abs(ey - sy) * 0.45, Math.abs(elbowX - sx) * 0.45));
      const dir = side === "left" ? 1 : -1;

      pathsHtml += `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${(elbowX - dir * r).toFixed(1)} ${sy.toFixed(1)} Q ${elbowX.toFixed(1)} ${sy.toFixed(1)} ${elbowX.toFixed(1)} ${(sy + r).toFixed(1)} L ${elbowX.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`;
      pathsHtml += drawAnchorSquare(sx, sy);
      pathsHtml += `<line x1="${(elbowX - 4.5).toFixed(1)}" y1="${ey.toFixed(1)}" x2="${(elbowX + 4.5).toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" />`;
    });

    // Cartões alinhados ao lado do centro -> linha reta horizontal direta
    midNodes.forEach(({ nRect, midY }) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4;
      const sy = midY;
      const ex = side === "left" ? cLeft - 6 : cRight + 6;

      pathsHtml += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" />`;
      pathsHtml += drawAnchorSquare(sx, sy);
      pathsHtml += `<line x1="${ex.toFixed(1)}" y1="${(sy - 4.5).toFixed(1)}" x2="${ex.toFixed(1)}" y2="${(sy + 4.5).toFixed(1)}" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" />`;
    });

    // Cartões abaixo do centro -> cotovelo arredondado entrando na base do bloco central
    botNodes.forEach(({ nRect, midY }, idx) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4;
      const sy = midY;
      const spread = botNodes.length > 1 ? 0.18 + (idx / (botNodes.length - 1)) * 0.22 : 0.28;
      const elbowX = side === "left" ? cLeft + cWidth * spread : cRight - cWidth * spread;
      const ey = cBottom + 6;
      const r = Math.max(4, Math.min(13, Math.abs(sy - ey) * 0.45, Math.abs(elbowX - sx) * 0.45));
      const dir = side === "left" ? 1 : -1;

      pathsHtml += `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${(elbowX - dir * r).toFixed(1)} ${sy.toFixed(1)} Q ${elbowX.toFixed(1)} ${sy.toFixed(1)} ${elbowX.toFixed(1)} ${(sy - r).toFixed(1)} L ${elbowX.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`;
      pathsHtml += drawAnchorSquare(sx, sy);
      pathsHtml += `<line x1="${(elbowX - 4.5).toFixed(1)}" y1="${ey.toFixed(1)}" x2="${(elbowX + 4.5).toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" />`;
    });
  }

  connectColumn(".mm-editorial-col.left .mm-editorial-node", "left");
  connectColumn(".mm-editorial-col.right .mm-editorial-node", "right");

  svg.innerHTML = pathsHtml;
}

/* Desenha setas curvas pastel conectando o título central exatamente a cada cartão no modo Orgânico */
function drawOrganicConnectors() {
  const wrap = viewMindmapEl.querySelector(".mm-organic-wrap");
  const svg = viewMindmapEl.querySelector(".mm-organic-wrap > .mm-connectors-svg");
  const centerEl = viewMindmapEl.querySelector(".mm-organic-center");
  if (!wrap || !svg || !centerEl) return;

  if (window.innerWidth < 780) {
    svg.innerHTML = "";
    return;
  }

  const wRect = wrap.getBoundingClientRect();
  const cRect = centerEl.getBoundingClientRect();
  if (wRect.width === 0 || wRect.height === 0) return;

  const W = Math.round(wRect.width);
  const H = Math.round(wRect.height);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const cLeft = cRect.left - wRect.left;
  const cTop = cRect.top - wRect.top;
  const cBottom = cRect.bottom - wRect.top;
  const cWidth = cRect.width;

  const toneColors = {
    "tone-lilac": "#A990CC",
    "tone-pink": "#E38AB9",
    "tone-indigo": "#8C9EF5",
    "tone-amber": "#DFB24C",
    "tone-emerald": "#6CC59F"
  };

  let pathsHtml = "";

  function getNodeColor(el) {
    for (const cls of Object.keys(toneColors)) {
      if (el.classList.contains(cls)) return toneColors[cls];
    }
    return "#A990CC";
  }

  function drawCurvedArrow(sx, sy, cx, cy, tx, ty, color) {
    const dx = tx - cx;
    const dy = ty - cy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const headLen = 9.5;
    const headW = 6;

    const b1x = tx - ux * headLen - uy * headW;
    const b1y = ty - uy * headLen + ux * headW;
    const b2x = tx - ux * headLen + uy * headW;
    const b2y = ty - uy * headLen - ux * headW;

    return `
      <path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}"
            fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" />
      <path d="M ${b1x.toFixed(1)} ${b1y.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)} L ${b2x.toFixed(1)} ${b2y.toFixed(1)}"
            fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    `;
  }

  // Setas para os cartões de cima
  const topCards = Array.from(wrap.querySelectorAll(".mm-organic-top .mm-node"));
  topCards.forEach((card, i) => {
    const r = card.getBoundingClientRect();
    const tx = r.left + r.width / 2 - wRect.left;
    const ty = r.bottom - wRect.top + 6;
    const sx = cLeft + cWidth * ((i + 1) / (topCards.length + 1));
    const sy = cTop - 4;
    const cx = sx + (tx - sx) * 0.35;
    const cy = sy - Math.abs(sy - ty) * 0.55;
    pathsHtml += drawCurvedArrow(sx, sy, cx, cy, tx, ty, getNodeColor(card));
  });

  // Setas para os cartões de baixo
  const bottomCards = Array.from(wrap.querySelectorAll(".mm-organic-bottom .mm-node"));
  bottomCards.forEach((card, i) => {
    const r = card.getBoundingClientRect();
    const tx = r.left + r.width / 2 - wRect.left;
    const ty = r.top - wRect.top - 6;
    const sx = cLeft + cWidth * ((i + 1) / (bottomCards.length + 1));
    const sy = cBottom + 4;
    const cx = sx + (tx - sx) * 0.35;
    const cy = sy + Math.abs(ty - sy) * 0.55;
    pathsHtml += drawCurvedArrow(sx, sy, cx, cy, tx, ty, getNodeColor(card));
  });

  svg.innerHTML = pathsHtml;
}

function syncActiveMindmapConnectors() {
  if (currentView !== "topic" || currentMode !== "mindmap") return;
  if (currentMindmapStyle === "editorial") drawEditorialConnectors();
  else if (currentMindmapStyle === "organic") drawOrganicConnectors();
}

/* ============================================================================
   RENDERIZAÇÃO DA PÁGINA INICIAL (HOME)
   ============================================================================ */
function renderHomeStats() {
  const totalTopics = getTotalTopicsCount();
  const totalAns = userStats.answered;
  const rightPct = totalAns > 0 ? Math.round((userStats.right / totalAns) * 100) : 0;
  const wrongPct = totalAns > 0 ? 100 - rightPct : 0;

  statAnsweredEl.textContent = totalAns;
  statRightEl.textContent = `${userStats.right} (${rightPct}%)`;
  statWrongEl.textContent = userStats.wrong;
  statMasteredEl.textContent = `${masteredTopics.size}/${totalTopics}`;

  ratioRightLabelEl.textContent = `Acertos: ${rightPct}%`;
  ratioWrongLabelEl.textContent = `Erros: ${wrongPct}%`;
  ratioFillRightEl.style.width = `${rightPct}%`;
  ratioFillWrongEl.style.width = `${wrongPct}%`;
}

function renderHomeQuickSelector() {
  quickSubjectSelect.innerHTML = STUDY_DATA.map((s) => {
    const suffix = s.topics.length === 0 ? " (em breve)" : "";
    return `<option value="${s.id}" ${s.id === currentSubjectId ? "selected" : ""}>${s.icon} ${s.name}${suffix}</option>`;
  }).join("");

  populateQuickTopics(quickSubjectSelect.value);
}

function populateQuickTopics(subjId) {
  const subj = STUDY_DATA.find((s) => s.id === subjId) || STUDY_DATA[0];
  if (!subj.topics || subj.topics.length === 0) {
    quickTopicSelect.innerHTML = `<option value="">Em breve (espaço reservado)</option>`;
    return;
  }
  quickTopicSelect.innerHTML = subj.topics
    .map((t) => `<option value="${t.id}">${t.title} (${t.flashcards.length} cards)</option>`)
    .join("");
}

function setSubjectsDrawerOpen(isOpen) {
  if (!subjectTabsEl || !toggleSubjectsBtn) return;
  subjectTabsEl.classList.toggle("hidden", !isOpen);
  toggleSubjectsBtn.classList.toggle("open", isOpen);
  toggleSubjectsBtn.setAttribute("aria-expanded", String(isOpen));
  toggleSubjectsBtn.textContent = isOpen ? "✕ Fechar" : "⇄ Trocar";
}

function showHome() {
  currentView = "home";
  setSubjectsDrawerOpen(false);
  viewHomeEl.classList.remove("hidden");
  viewEmptySubjectEl.classList.add("hidden");
  viewTopicContainerEl.classList.add("hidden");
  sidebarHomeBtn.classList.add("active");
  if (quickSubjectSelect) {
    quickSubjectSelect.value = currentSubjectId;
    populateQuickTopics(currentSubjectId);
  }
  updateLayoutForMode();
  renderHomeStats();
  renderSidebar();
}

function showEmptySubject(subjectId) {
  currentView = "empty";
  currentSubjectId = subjectId;
  currentTopicId = null;
  applySubjectAccent();

  const subj = getCurrentSubject();
  emptySubjectIconEl.textContent = subj.icon;
  emptySubjectCrumbEl.textContent = `${subj.icon} ${subj.name.toUpperCase()} • ESPAÇO RESERVADO`;
  emptySubjectTitleEl.textContent = `${subj.name} (em breve)`;

  viewHomeEl.classList.add("hidden");
  viewTopicContainerEl.classList.add("hidden");
  viewEmptySubjectEl.classList.remove("hidden");
  sidebarHomeBtn.classList.remove("active");

  updateLayoutForMode();
  renderSidebar();
}

function showTopic(subjectId, topicId, mode = "mindmap") {
  const subj = STUDY_DATA.find((s) => s.id === subjectId) || STUDY_DATA[0];
  if (!subj.topics || subj.topics.length === 0) {
    showEmptySubject(subj.id);
    return;
  }

  currentView = "topic";
  currentSubjectId = subj.id;
  currentTopicId = topicId || subj.topics[0].id;
  applySubjectAccent();

  viewHomeEl.classList.add("hidden");
  viewEmptySubjectEl.classList.add("hidden");
  viewTopicContainerEl.classList.remove("hidden");
  sidebarHomeBtn.classList.remove("active");

  renderSidebar();
  renderMindmap();
  setMode(mode);
}

/* ============================================================================
   RENDERIZAÇÃO DA BARRA LATERAL (MATÉRIAS E TÓPICOS)
   ============================================================================ */
function renderSidebar() {
  applySubjectAccent();

  subjectTabsEl.innerHTML = STUDY_DATA.map((subj) => {
    const isActive = subj.id === currentSubjectId;
    const isEmpty = !subj.topics || subj.topics.length === 0;
    return `
      <button
        type="button"
        class="subject-btn ${isActive ? "active" : ""} ${isEmpty ? "is-empty" : ""}"
        style="--btn-accent: ${subj.accent}; --btn-bg: ${subj.accentBg};"
        data-subject="${subj.id}"
        role="tab"
        aria-selected="${isActive}"
      >
        <span>${subj.icon}</span>
        <span>${subj.name}</span>
      </button>
    `;
  }).join("");

  const activeSubject = getCurrentSubject();
  if (sidebarCurrentSubjectEl) {
    sidebarCurrentSubjectEl.textContent = `${activeSubject.icon} ${activeSubject.name}`;
  }
  topicsHeadingEl.textContent = `Tópicos de ${activeSubject.name}`;

  if (!activeSubject.topics || activeSubject.topics.length === 0) {
    topicListEl.innerHTML = `<div class="topic-empty-hint">Espaço reservado — conteúdos em breve ✨</div>`;
    return;
  }

  topicListEl.innerHTML = activeSubject.topics
    .map((topic) => {
      const isDone = masteredTopics.has(topic.id);
      const isSelected = currentView === "topic" && topic.id === currentTopicId;
      return `
        <button
          type="button"
          class="topic-btn ${isSelected ? "active" : ""}"
          data-topic="${topic.id}"
        >
          <span class="topic-btn-title">${topic.title}</span>
          <span class="topic-badge ${isDone ? "done" : ""}">
            ${isDone ? "✓ 100%" : `${topic.flashcards.length} cards`}
          </span>
        </button>
      `;
    })
    .join("");
}

/* ============================================================================
   SVG DOS 4 GRÁFICOS DO MOVIMENTO UNIFORME (MU)
   ============================================================================ */
function buildMuGraphsHtml() {
  return `
    <div class="mu-graphs-grid">
      <!-- 1. S x t Progressivo -->
      <div class="mu-graph-card">
        <svg viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <text x="110" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#684B93">S × t • Progressivo (v &gt; 0)</text>
          <line x1="32" y1="122" x2="200" y2="122" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="200,122 194,119 194,125" fill="#35234A"/>
          <line x1="32" y1="122" x2="32" y2="28" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="32,28 29,34 35,34" fill="#35234A"/>
          <text x="20" y="34" font-size="11" font-weight="700" fill="#35234A">S</text>
          <text x="196" y="136" font-size="11" font-weight="700" fill="#35234A">t</text>
          <text x="16" y="102" font-size="10" font-weight="700" fill="#7B5EA7">S₀</text>
          <line x1="32" y1="98" x2="182" y2="42" stroke="#7B5EA7" stroke-width="2.6" stroke-linecap="round"/>
          <text x="118" y="92" font-size="10" font-weight="600" fill="#4B3963">Reta crescente</text>
        </svg>
      </div>

      <!-- 2. S x t Retrógrado -->
      <div class="mu-graph-card">
        <svg viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <text x="110" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#AD2163">S × t • Retrógrado (v &lt; 0)</text>
          <line x1="32" y1="106" x2="200" y2="106" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="200,106 194,103 194,109" fill="#35234A"/>
          <line x1="32" y1="132" x2="32" y2="28" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="32,28 29,34 35,34" fill="#35234A"/>
          <text x="20" y="34" font-size="11" font-weight="700" fill="#35234A">S</text>
          <text x="196" y="120" font-size="11" font-weight="700" fill="#35234A">t</text>
          <text x="16" y="48" font-size="10" font-weight="700" fill="#DB2777">S₀</text>
          <line x1="32" y1="44" x2="184" y2="124" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round"/>
          <text x="115" y="64" font-size="10" font-weight="600" fill="#AD2163">Reta decrescente</text>
        </svg>
      </div>

      <!-- 3. v x t Progressivo -->
      <div class="mu-graph-card">
        <svg viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <text x="110" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#684B93">v × t • Progressivo (v &gt; 0)</text>
          <rect x="32" y="54" width="136" height="68" fill="#C3B3D4" opacity="0.55"/>
          <line x1="32" y1="122" x2="200" y2="122" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="200,122 194,119 194,125" fill="#35234A"/>
          <line x1="32" y1="122" x2="32" y2="28" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="32,28 29,34 35,34" fill="#35234A"/>
          <text x="20" y="34" font-size="11" font-weight="700" fill="#35234A">v</text>
          <text x="196" y="136" font-size="11" font-weight="700" fill="#35234A">t</text>
          <text x="12" y="58" font-size="10" font-weight="700" fill="#7B5EA7">+v</text>
          <line x1="32" y1="54" x2="184" y2="54" stroke="#7B5EA7" stroke-width="2.6"/>
          <line x1="168" y1="54" x2="168" y2="122" stroke="#7B5EA7" stroke-width="1.2" stroke-dasharray="3,3"/>
          <text x="100" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#35234A">Área = ΔS</text>
        </svg>
      </div>

      <!-- 4. v x t Retrógrado -->
      <div class="mu-graph-card">
        <svg viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <text x="110" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#AD2163">v × t • Retrógrado (v &lt; 0)</text>
          <rect x="32" y="52" width="136" height="62" fill="#FCE7F3" opacity="0.85"/>
          <line x1="32" y1="52" x2="200" y2="52" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="200,52 194,49 194,55" fill="#35234A"/>
          <line x1="32" y1="132" x2="32" y2="28" stroke="#35234A" stroke-width="1.6"/>
          <polygon points="32,28 29,34 35,34" fill="#35234A"/>
          <text x="20" y="34" font-size="11" font-weight="700" fill="#35234A">v</text>
          <text x="196" y="45" font-size="11" font-weight="700" fill="#35234A">t</text>
          <text x="14" y="118" font-size="10" font-weight="700" fill="#DB2777">-v</text>
          <line x1="32" y1="114" x2="184" y2="114" stroke="#DB2777" stroke-width="2.6"/>
          <line x1="168" y1="52" x2="168" y2="114" stroke="#DB2777" stroke-width="1.2" stroke-dasharray="3,3"/>
          <text x="100" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#AD2163">Área = |ΔS|</text>
        </svg>
      </div>
    </div>
  `;
}

/* ============================================================================
   ILUSTRAÇÕES DIDÁTICAS EM SVG (100% OFF-LINE) PARA OS MAPAS MENTAIS
   ============================================================================ */
function buildDiagramHtml(key) {
  if (key === "geo-fusos-visual") {
    return `
      <div class="mm-diagram-duo">
        <!-- SVG 1: Meridianos, Greenwich (0°), +Leste / -Oeste e Linha de Data (180°) -->
        <div class="mm-diagram-card">
          <svg viewBox="0 0 320 205" xmlns="http://www.w3.org/2000/svg">
            <text x="160" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#35234A">Meridianos &amp; Sentido das Horas (15° = 1h)</text>
            <!-- Globo -->
            <circle cx="160" cy="108" r="68" fill="#EFE8F6" stroke="#7B5EA7" stroke-width="2" />
            <!-- Meridianos elípticos -->
            <ellipse cx="160" cy="108" rx="46" ry="68" fill="none" stroke="#C3B3D4" stroke-width="1.3" stroke-dasharray="3,2"/>
            <ellipse cx="160" cy="108" rx="22" ry="68" fill="none" stroke="#C3B3D4" stroke-width="1.3" stroke-dasharray="3,2"/>
            <!-- Equador suave -->
            <line x1="92" y1="108" x2="228" y2="108" stroke="#DACADD" stroke-width="1.2" />
            <!-- Meridiano de Greenwich (0°) -->
            <line x1="160" y1="36" x2="160" y2="180" stroke="#7B5EA7" stroke-width="2.6" />
            <rect x="114" y="96" width="92" height="22" rx="11" fill="#7B5EA7" />
            <text x="160" y="111" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">Greenwich (0°)</text>
            <!-- Seta Oeste (-) -->
            <path d="M138 56 L58 56" stroke="#AD2163" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="54,56 64,51 64,61" fill="#AD2163"/>
            <rect x="14" y="65" width="94" height="36" rx="8" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.1"/>
            <text x="61" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#AD2163">OESTE (–)</text>
            <text x="61" y="94" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">Horas diminuem</text>
            <!-- Seta Leste (+) -->
            <path d="M182 56 L262 56" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="266,56 256,51 256,61" fill="#059669"/>
            <rect x="212" y="65" width="94" height="36" rx="8" fill="#E3F7EF" stroke="#059669" stroke-width="1.1"/>
            <text x="259" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">LESTE (+)</text>
            <text x="259" y="94" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">Horas aumentam</text>
            <!-- Nota Linha de Data -->
            <rect x="40" y="182" width="240" height="20" rx="10" fill="#FAEECD" stroke="#D97706" stroke-width="1"/>
            <text x="160" y="195" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8A5A0A">Lado oposto (Pacífico): Linha de Data = 180°</text>
          </svg>
        </div>

        <!-- SVG 2: Os 4 Fusos Horários do Brasil -->
        <div class="mm-diagram-card">
          <svg viewBox="0 0 320 205" xmlns="http://www.w3.org/2000/svg">
            <text x="160" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#35234A">Os 4 Fusos Horários do Brasil (Todos a Oeste)</text>
            <!-- 4 Faixas verticais de fusos -->
            <rect x="22" y="34" width="64" height="128" rx="10" fill="#FCEBF3" stroke="#DB2777" stroke-width="1.4"/>
            <rect x="92" y="34" width="68" height="128" rx="10" fill="#E9ECFD" stroke="#4F46E5" stroke-width="1.4"/>
            <rect x="166" y="34" width="76" height="128" rx="10" fill="#FAEECD" stroke="#D97706" stroke-width="1.8"/>
            <rect x="248" y="34" width="52" height="128" rx="10" fill="#E3F7EF" stroke="#059669" stroke-width="1.4"/>

            <!-- Títulos das faixas -->
            <text x="54" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#AD2163">UTC -5</text>
            <text x="54" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">75° O</text>
            <text x="54" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">AC e</text>
            <text x="54" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">extremo</text>
            <text x="54" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">oeste AM</text>
            <text x="54" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#AD2163">ex: 10h</text>

            <text x="126" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#3D47A8">UTC -4</text>
            <text x="126" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">60° O</text>
            <text x="126" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">MT, MS,</text>
            <text x="126" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">RO, RR e</text>
            <text x="126" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">maior AM</text>
            <text x="126" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#3D47A8">ex: 11h</text>

            <text x="204" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#8A5A0A">UTC -3 ★</text>
            <text x="204" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">45° O (Oficial)</text>
            <text x="204" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">Brasília,</text>
            <text x="204" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">Sul, SE, NE,</text>
            <text x="204" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#35234A">GO, TO, PA, AP</text>
            <text x="204" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#8A5A0A">ex: 12h</text>

            <text x="274" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">UTC -2</text>
            <text x="274" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="#4B3963">30° O</text>
            <text x="274" y="100" text-anchor="middle" font-size="8.8" font-weight="700" fill="#35234A">Ilhas</text>
            <text x="274" y="113" text-anchor="middle" font-size="8.8" font-weight="700" fill="#35234A">(Noronha)</text>
            <text x="274" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">ex: 13h</text>

            <!-- Seta sentido Leste -->
            <path d="M36 180 L282 180" stroke="#7B5EA7" stroke-width="2" stroke-linecap="round"/>
            <polygon points="286,180 277,176 277,184" fill="#7B5EA7"/>
            <text x="160" y="196" text-anchor="middle" font-size="9.5" font-weight="800" fill="#684B93">Oeste → Leste: soma +1 hora a cada faixa</text>
          </svg>
        </div>
      </div>
    `;
  }

  if (key === "geo-sol-visual") {
    return `
      <div class="mm-diagram-duo">
        <!-- SVG 1: Rosa dos Ventos Completa -->
        <div class="mm-diagram-card">
          <svg viewBox="0 0 300 215" xmlns="http://www.w3.org/2000/svg">
            <text x="150" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#35234A">Rosa dos Ventos (Cardeais e Colaterais)</text>
            <!-- Círculo guia -->
            <circle cx="150" cy="116" r="56" fill="#EFE8F6" stroke="#C3B3D4" stroke-width="1.5" stroke-dasharray="4,3"/>
            <!-- Pontos Colaterais (estrela menor) -->
            <polygon points="150,116 184,82 162,116" fill="#DACADD" stroke="#7B5EA7" stroke-width="1"/>
            <polygon points="150,116 116,82 138,116" fill="#DACADD" stroke="#7B5EA7" stroke-width="1"/>
            <polygon points="150,116 184,150 162,116" fill="#DACADD" stroke="#7B5EA7" stroke-width="1"/>
            <polygon points="150,116 116,150 138,116" fill="#DACADD" stroke="#7B5EA7" stroke-width="1"/>
            <!-- Pontos Cardeais (estrela principal) -->
            <polygon points="150,52 161,105 150,116 139,105" fill="#7B5EA7" />
            <polygon points="150,180 161,127 150,116 139,127" fill="#C3B3D4" stroke="#7B5EA7" stroke-width="1.2"/>
            <polygon points="214,116 161,105 150,116 161,127" fill="#FAEECD" stroke="#D97706" stroke-width="1.3"/>
            <polygon points="86,116 139,105 150,116 139,127" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.3"/>
            <circle cx="150" cy="116" r="5" fill="#FFFFFF" stroke="#35234A" stroke-width="1.8"/>

            <!-- Rótulos Cardeais -->
            <text x="150" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#684B93">N (Norte)</text>
            <text x="150" y="48" text-anchor="middle" font-size="8.5" font-weight="700" fill="#705B8A">Setentrional / Boreal</text>

            <text x="150" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#684B93">S (Sul)</text>
            <text x="150" y="208" text-anchor="middle" font-size="8.5" font-weight="700" fill="#705B8A">Meridional / Austral</text>

            <text x="256" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#8A5A0A">L (Leste)</text>
            <text x="256" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8A5A0A">Oriental / Sol ☀</text>

            <text x="44" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#AD2163">O (Oeste)</text>
            <text x="44" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#AD2163">Ocidental / Poente</text>

            <!-- Rótulos Colaterais -->
            <text x="103" y="75" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4B3963">NO</text>
            <text x="197" y="75" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4B3963">NE</text>
            <text x="103" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4B3963">SO</text>
            <text x="197" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4B3963">SE</text>
          </svg>
        </div>

        <!-- SVG 2: Globo com Trópicos, Equador e Incidência Solar -->
        <div class="mm-diagram-card">
          <svg viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg">
            <text x="160" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#35234A">Trópicos, Equador &amp; Posição do Sol</text>
            <!-- Globo -->
            <circle cx="118" cy="116" r="72" fill="#EFE8F6" stroke="#7B5EA7" stroke-width="2" />
            <!-- Faixa Intertropical -->
            <rect x="48" y="88" width="140" height="56" rx="14" fill="#FAEECD" opacity="0.72" />
            <!-- Trópico de Câncer -->
            <line x1="54" y1="88" x2="182" y2="88" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,2"/>
            <!-- Linha do Equador -->
            <line x1="46" y1="116" x2="190" y2="116" stroke="#7B5EA7" stroke-width="2.2" />
            <!-- Trópico de Capricórnio -->
            <line x1="54" y1="144" x2="182" y2="144" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,2"/>

            <!-- Sol indicando zona intertropical -->
            <circle cx="24" cy="116" r="11" fill="#FBBF24" stroke="#D97706" stroke-width="1.5"/>
            <path d="M38 116 L50 116" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>

            <!-- Rótulos das linhas -->
            <text x="118" y="83" text-anchor="middle" font-size="8.6" font-weight="800" fill="#8A5A0A">Trópico de Câncer (23°27' N)</text>
            <text x="118" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#35234A">Linha do Equador (0°)</text>
            <text x="118" y="156" text-anchor="middle" font-size="8.6" font-weight="800" fill="#8A5A0A">Trópico de Capricórnio (23°27' S)</text>

            <!-- Chamada Norte (Acima de Câncer) -->
            <rect x="198" y="42" width="114" height="44" rx="8" fill="#E9ECFD" stroke="#4F46E5" stroke-width="1.2"/>
            <text x="255" y="59" text-anchor="middle" font-size="9" font-weight="800" fill="#3D47A8">Acima de 23°27' N</text>
            <text x="255" y="73" text-anchor="middle" font-size="8.8" font-weight="700" fill="#35234A">Sol sempre ao SUL ↓</text>

            <!-- Chamada Zona Intertropical -->
            <rect x="198" y="96" width="114" height="38" rx="8" fill="#FAEECD" stroke="#D97706" stroke-width="1.2"/>
            <text x="255" y="112" text-anchor="middle" font-size="8.8" font-weight="800" fill="#8A5A0A">Zona Intertropical</text>
            <text x="255" y="125" text-anchor="middle" font-size="8.4" font-weight="700" fill="#4B3963">Sol passa a pino (90°)</text>

            <!-- Chamada Sul (Abaixo de Capricórnio) -->
            <rect x="198" y="146" width="114" height="46" rx="8" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.2"/>
            <text x="255" y="162" text-anchor="middle" font-size="9" font-weight="800" fill="#AD2163">Abaixo de 23°27' S</text>
            <text x="255" y="175" text-anchor="middle" font-size="8.5" font-weight="700" fill="#35234A">Ex: Curitiba (25° S)</text>
            <text x="255" y="186" text-anchor="middle" font-size="8.8" font-weight="800" fill="#AD2163">Sol sempre ao NORTE ↑</text>
          </svg>
        </div>
      </div>
    `;
  }

  if (key === "glicidios-ligacao") {
    return `
      <div class="mm-diagram-inline">
        <svg viewBox="0 0 320 96" xmlns="http://www.w3.org/2000/svg">
          <text x="160" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#684B93">Síntese por Desidratação (Ligação Glicosídica)</text>
          <!-- Hexágono 1 -->
          <polygon points="34,34 54,34 64,52 54,70 34,70 24,52" fill="#EFE8F6" stroke="#7B5EA7" stroke-width="1.8"/>
          <text x="44" y="55" text-anchor="middle" font-size="8.5" font-weight="800" fill="#35234A">Mono</text>
          <text x="79" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#7B5EA7">+</text>
          <!-- Hexágono 2 -->
          <polygon points="104,34 124,34 134,52 124,70 104,70 94,52" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.8"/>
          <text x="114" y="55" text-anchor="middle" font-size="8.5" font-weight="800" fill="#35234A">Mono</text>
          <!-- Seta -->
          <path d="M144 52 L176 52" stroke="#7B5EA7" stroke-width="2" stroke-linecap="round"/>
          <polygon points="180,52 172,48 172,56" fill="#7B5EA7"/>
          <!-- Dissacarídeo -->
          <polygon points="196,34 214,34 222,52 214,70 196,70 188,52" fill="#EFE8F6" stroke="#7B5EA7" stroke-width="1.6"/>
          <line x1="222" y1="52" x2="234" y2="52" stroke="#D97706" stroke-width="2.6"/>
          <polygon points="242,34 260,34 268,52 260,70 242,70 234,52" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.6"/>
          <text x="228" y="85" text-anchor="middle" font-size="8.5" font-weight="800" fill="#684B93">Dissacarídeo</text>
          <!-- + H2O -->
          <rect x="275" y="40" width="40" height="24" rx="8" fill="#E3F7EF" stroke="#059669" stroke-width="1.3"/>
          <text x="295" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">+ H₂O</text>
        </svg>
      </div>
    `;
  }

  if (key === "lipidios-bicamada") {
    return `
      <div class="mm-diagram-inline">
        <svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg">
          <text x="160" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3D47A8">Bicamada Fosfolipídica (Molécula Anfipática)</text>
          <!-- Fileira superior -->
          <g stroke="#7B5EA7" stroke-width="1.6" fill="none">
            <circle cx="52" cy="34" r="7" fill="#C3B3D4"/><path d="M49,41 Q47,49 49,56 M55,41 Q57,49 55,56"/>
            <circle cx="76" cy="34" r="7" fill="#C3B3D4"/><path d="M73,41 Q71,49 73,56 M79,41 Q81,49 79,56"/>
            <circle cx="100" cy="34" r="7" fill="#C3B3D4"/><path d="M97,41 Q95,49 97,56 M103,41 Q105,49 103,56"/>
            <circle cx="124" cy="34" r="7" fill="#C3B3D4"/><path d="M121,41 Q119,49 121,56 M127,41 Q129,49 127,56"/>
            <circle cx="148" cy="34" r="7" fill="#C3B3D4"/><path d="M145,41 Q143,49 145,56 M151,41 Q153,49 151,56"/>
          </g>
          <!-- Fileira inferior -->
          <g stroke="#7B5EA7" stroke-width="1.6" fill="none">
            <circle cx="52" cy="84" r="7" fill="#C3B3D4"/><path d="M49,77 Q47,69 49,62 M55,77 Q57,69 55,62"/>
            <circle cx="76" cy="84" r="7" fill="#C3B3D4"/><path d="M73,77 Q71,69 73,62 M79,77 Q81,69 79,62"/>
            <circle cx="100" cy="84" r="7" fill="#C3B3D4"/><path d="M97,77 Q95,69 97,62 M103,77 Q105,69 103,62"/>
            <circle cx="124" cy="84" r="7" fill="#C3B3D4"/><path d="M121,77 Q119,69 121,62 M127,77 Q129,69 127,62"/>
            <circle cx="148" cy="84" r="7" fill="#C3B3D4"/><path d="M145,77 Q143,69 145,62 M151,77 Q153,69 151,62"/>
          </g>
          <!-- Legendas laterais -->
          <rect x="174" y="25" width="136" height="24" rx="7" fill="#E9ECFD" stroke="#4F46E5" stroke-width="1"/>
          <text x="242" y="40" text-anchor="middle" font-size="8.8" font-weight="800" fill="#3D47A8">Cabeça Polar (Hidrofílica)</text>

          <rect x="174" y="54" width="136" height="24" rx="7" fill="#FAEECD" stroke="#D97706" stroke-width="1"/>
          <text x="242" y="69" text-anchor="middle" font-size="8.8" font-weight="800" fill="#8A5A0A">Caudas Apolares (Hidrofóbicas)</text>

          <text x="100" y="105" text-anchor="middle" font-size="8.5" font-weight="700" fill="#705B8A">Meio Aquoso (externo e interno)</text>
        </svg>
      </div>
    `;
  }

  if (key === "fis-conversao") {
    return `
      <div class="mm-diagram-inline">
        <svg viewBox="0 0 300 94" xmlns="http://www.w3.org/2000/svg">
          <!-- Caixas km/h e m/s -->
          <rect x="24" y="34" width="76" height="32" rx="10" fill="#FAEECD" stroke="#D97706" stroke-width="1.8"/>
          <text x="62" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#8A5A0A">km/h</text>

          <rect x="200" y="34" width="76" height="32" rx="10" fill="#EFE8F6" stroke="#7B5EA7" stroke-width="1.8"/>
          <text x="238" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#684B93">m/s</text>

          <!-- Seta superior (÷ 3,6) -->
          <path d="M104 38 Q150 10 194 36" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="198,38 189,37 193,30" fill="#059669"/>
          <rect x="126" y="6" width="48" height="20" rx="10" fill="#E3F7EF" stroke="#059669" stroke-width="1.2"/>
          <text x="150" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">÷ 3,6</text>

          <!-- Seta inferior (× 3,6) -->
          <path d="M196 62 Q150 88 106 64" fill="none" stroke="#AD2163" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="102,62 111,63 107,70" fill="#AD2163"/>
          <rect x="126" y="68" width="48" height="20" rx="10" fill="#FCEBF3" stroke="#AD2163" stroke-width="1.2"/>
          <text x="150" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="#AD2163">× 3,6</text>
        </svg>
      </div>
    `;
  }

  return "";
}

/* ============================================================================
   RENDERIZAÇÃO DO MAPA MENTAL (3 ESTILOS VISUAIS SELECIONÁVEIS)
   ============================================================================ */
function buildNodeInnerHtml(node) {
  const listHtml = node.items
    ? `<ul class="mm-list">${node.items.map((item) => `<li>${item}</li>`).join("")}</ul>`
    : "";

  const formulaHtml = node.formula ? `<div class="mm-formula">${node.formula}</div>` : "";

  const tableHtml = node.table
    ? `<div class="mm-table-wrap"><table class="mm-table">
        <thead><tr>${node.table[0].map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>
          ${node.table
            .slice(1)
            .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
            .join("")}
        </tbody>
      </table></div>`
    : "";

  const graphsHtml = node.hasMuGraphs ? buildMuGraphsHtml() : "";
  const diagramHtml = node.diagramKey ? buildDiagramHtml(node.diagramKey) : "";

  return `${listHtml}${formulaHtml}${tableHtml}${graphsHtml}${diagramHtml}`;
}

function buildMindmapStyleBarHtml() {
  return `
    <div class="mm-style-bar">
      <span class="mm-style-label">Visual do Mapa:</span>
      <div class="mm-style-group" role="tablist" aria-label="Escolha o estilo visual do mapa mental">
        <button type="button" class="mm-style-btn ${currentMindmapStyle === "classic" ? "active" : ""}" data-mm-style="classic">▤ Clássico</button>
        <button type="button" class="mm-style-btn ${currentMindmapStyle === "organic" ? "active" : ""}" data-mm-style="organic">☁️ Orgânico</button>
        <button type="button" class="mm-style-btn ${currentMindmapStyle === "editorial" ? "active" : ""}" data-mm-style="editorial">☍ Conectado</button>
      </div>
      <button type="button" class="mm-expand-btn ${isMindmapExpanded ? "active" : ""}" id="mm-expand-btn" title="Expandir ou recolher o mapa mental">
        <span>${isMindmapExpanded ? "✕ Recolher" : "⛶ Expandir mapa"}</span>
      </button>
    </div>
  `;
}

function buildPracticeSectionHtml(topic) {
  if (!topic.practice || topic.practice.length === 0) return "";
  const cardsHtml = topic.practice
    .map(
      (item, idx) => `
      <article class="practice-card">
        <div class="practice-q-tag">Exemplo ${idx + 1}</div>
        <p class="practice-q-text">${item.question}</p>
        <button type="button" class="practice-toggle-btn" data-practice-idx="${idx}">
          👁️ Ver resolução passo a passo
        </button>
        <div class="practice-solution hidden" id="practice-sol-${idx}">
          <div class="practice-answer">Resposta: ${item.answer}</div>
          <div>${item.steps}</div>
        </div>
      </article>
    `
    )
    .join("");

  return `
    <section class="mm-practice">
      <h3 class="mm-practice-heading">
        <span>📝</span>
        <span>Na prática: Questões Resolvidas</span>
      </h3>
      <div class="mm-practice-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}

function renderMindmap() {
  const subj = getCurrentSubject();
  const topic = getCurrentTopic();
  if (!topic) return;
  const topicIdx = subj.topics.findIndex((t) => t.id === topic.id) + 1;

  workspaceCrumbEl.textContent = `${subj.icon} ${subj.name.toUpperCase()} • TÓPICO ${topicIdx}`;
  workspaceTitleEl.textContent = topic.title;

  const mm = topic.mindmap;
  const styleBarHtml = buildMindmapStyleBarHtml();
  let mapBodyHtml = "";

  if (currentMindmapStyle === "classic") {
    // ESTILO 1: CLÁSSICO (original com nuvem no topo + grid de cartões)
    const nodesHtml = mm.nodes
      .map((node) => {
        const isFull = node.hasMuGraphs || node.fullWidth;
        return `
          <article class="mm-node ${node.tone}" ${isFull ? 'style="grid-column: 1 / -1;"' : ""}>
            <div class="mm-node-header">✦ ${node.title}</div>
            ${buildNodeInnerHtml(node)}
          </article>
        `;
      })
      .join("");

    mapBodyHtml = `
      <div class="mm-root-cloud-wrap">
        <svg class="mm-cloud-svg" viewBox="0 0 560 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M58,98 C24,98 10,78 16,58 C20,42 36,34 52,35 C62,14 96,6 130,14 C156,5 204,4 236,12 C272,4 328,5 362,14 C398,6 446,12 468,30 C494,28 526,38 538,56 C550,74 536,98 502,98 C478,108 426,108 394,102 C356,110 298,110 264,103 C224,110 164,109 132,102 C98,108 72,106 58,98 Z"
                fill="#FAEECD" stroke="#7B5EA7" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M28,22 L31,30 L39,33 L31,36 L28,44 L25,36 L17,33 L25,30 Z" fill="#7B5EA7" />
          <path d="M532,18 L534.5,24.5 L541,27 L534.5,29.5 L532,36 L529.5,29.5 L523,27 L529.5,24.5 Z" fill="#C3B3D4" stroke="#7B5EA7" stroke-width="1" />
        </svg>
        <div class="mm-root-content">
          <h3>${mm.rootTitle}</h3>
          <p>${mm.rootSub}</p>
        </div>
      </div>

      <svg class="mm-doodle-arrow" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 3 C15 11, 17 18, 16 26" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
        <path d="M10 21 C13 24, 15 26, 16 28 C17 26, 19 24, 22 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <div class="mm-grid">
        ${nodesHtml}
      </div>
    `;
  } else if (currentMindmapStyle === "organic") {
    // ESTILO 2: ORGÂNICO / CRIATIVO (bloco central radial + cartões orgânicos com sombra pastel)
    const regularNodes = mm.nodes.filter((n) => !n.hasMuGraphs && !n.fullWidth);
    const fullNodes = mm.nodes.filter((n) => n.hasMuGraphs || n.fullWidth);
    const splitIdx = Math.ceil(regularNodes.length / 2);
    const topNodes = regularNodes.slice(0, splitIdx);
    const bottomNodes = regularNodes.slice(splitIdx);

    const renderOrganicCard = (node, full = false) => `
      <article class="mm-node ${node.tone}" ${full ? 'style="grid-column: 1 / -1;"' : ""}>
        <div class="mm-node-header">${node.title}</div>
        ${buildNodeInnerHtml(node)}
      </article>
    `;

    mapBodyHtml = `
      <div class="mm-organic-wrap">
        <svg class="mm-connectors-svg" aria-hidden="true"></svg>

        <div class="mm-organic-row mm-organic-top" data-count="${topNodes.length}">
          ${topNodes.map((n) => renderOrganicCard(n)).join("")}
        </div>

        <div class="mm-organic-center">
          <h3>${mm.rootTitle}</h3>
          <p>${mm.rootSub}</p>
        </div>

        ${
          bottomNodes.length > 0
            ? `<div class="mm-organic-row mm-organic-bottom" data-count="${bottomNodes.length}">${bottomNodes.map((n) => renderOrganicCard(n)).join("")}</div>`
            : ""
        }
        ${
          fullNodes.length > 0
            ? `<div class="mm-organic-row" data-count="1">${fullNodes.map((n) => renderOrganicCard(n, true)).join("")}</div>`
            : ""
        }
      </div>
    `;
  } else {
    // ESTILO 3: EDITORIAL / CONECTADO (colunas laterais conectadas ao núcleo central)
    const regularNodes = mm.nodes.filter((n) => !n.hasMuGraphs && !n.fullWidth);
    const fullNodes = mm.nodes.filter((n) => n.hasMuGraphs || n.fullWidth);
    const leftNodes = [];
    const rightNodes = [];
    regularNodes.forEach((node, idx) => {
      if (idx % 2 === 0) leftNodes.push(node);
      else rightNodes.push(node);
    });

    const renderEditorialNode = (node) => `
      <article class="mm-editorial-node ${node.tone}">
        <div class="mm-editorial-node-title">
          <span class="mm-editorial-dot" aria-hidden="true"></span>
          <span>${node.title}</span>
        </div>
        ${buildNodeInnerHtml(node)}
      </article>
    `;

    const waveSvg = `
      <svg viewBox="0 0 26 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 L16,0 Q26,50 12,100 T14,200 T12,300 T16,400 L0,400 Z" fill="#DACADD" />
      </svg>
    `;

    mapBodyHtml = `
      <div class="mm-editorial-board">
        <div class="mm-editorial-wave left">${waveSvg}</div>
        <div class="mm-editorial-wave right">${waveSvg}</div>

        <div class="mm-editorial-grid">
          <svg class="mm-connectors-svg" aria-hidden="true"></svg>

          <div class="mm-editorial-col left">
            ${leftNodes.map(renderEditorialNode).join("")}
          </div>

          <div class="mm-editorial-center">
            <div class="mm-editorial-kicker">MAPA MENTAL</div>
            <h3>${mm.rootTitle}</h3>
            <p>${mm.rootSub}</p>
          </div>

          <div class="mm-editorial-col right">
            ${rightNodes.map(renderEditorialNode).join("")}
          </div>
        </div>

        ${
          fullNodes.length > 0
            ? `<div class="mm-editorial-full">${fullNodes.map(renderEditorialNode).join("")}</div>`
            : ""
        }
      </div>
    `;
  }

  const practiceHtml = buildPracticeSectionHtml(topic);
  viewMindmapEl.innerHTML = `${styleBarHtml}${mapBodyHtml}${practiceHtml}`;
  updateLayoutForMode();

  requestAnimationFrame(syncActiveMindmapConnectors);
  setTimeout(syncActiveMindmapConnectors, 260);

  // Liga os botões de abrir/fechar resolução das questões práticas
  viewMindmapEl.querySelectorAll(".practice-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sol = document.getElementById(`practice-sol-${btn.dataset.practiceIdx}`);
      if (!sol) return;
      const isHidden = sol.classList.toggle("hidden");
      btn.textContent = isHidden ? "👁️ Ver resolução passo a passo" : "🙈 Ocultar resolução";
    });
  });

  // Liga os botões de troca de estilo do Mapa Mental
  viewMindmapEl.querySelectorAll(".mm-style-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextStyle = btn.dataset.mmStyle;
      if (nextStyle && nextStyle !== currentMindmapStyle) {
        saveMindmapStyle(nextStyle);
        renderMindmap();
      }
    });
  });

  // Botão para expandir/recolher o mapa em tela larga
  const expandBtn = document.getElementById("mm-expand-btn");
  if (expandBtn) {
    expandBtn.addEventListener("click", () => {
      isMindmapExpanded = !isMindmapExpanded;
      updateLayoutForMode();
      expandBtn.classList.toggle("active", isMindmapExpanded);
      expandBtn.innerHTML = `<span>${isMindmapExpanded ? "✕ Recolher" : "⛶ Expandir mapa"}</span>`;
      setTimeout(syncActiveMindmapConnectors, 270);
    });
  }
}

/* ============================================================================
   CONTROLE DE ABAS (MAPA MENTAL VS FLASHCARDS VS COMPLETAR)
   ============================================================================ */
function setMode(mode) {
  const topic = getCurrentTopic();
  currentMode = topic ? mode : "mindmap";

  tabMindmapBtn.classList.toggle("active", currentMode === "mindmap");
  tabMindmapBtn.setAttribute("aria-selected", String(currentMode === "mindmap"));
  tabFlashcardsBtn.classList.toggle("active", currentMode === "flashcards");
  tabFlashcardsBtn.setAttribute("aria-selected", String(currentMode === "flashcards"));
  tabFillblankBtn.classList.toggle("active", currentMode === "fillblank");
  tabFillblankBtn.setAttribute("aria-selected", String(currentMode === "fillblank"));

  viewMindmapEl.classList.toggle("hidden", currentMode !== "mindmap");
  viewFlashcardsEl.classList.toggle("hidden", currentMode !== "flashcards");
  viewFillblankEl.classList.toggle("hidden", currentMode !== "fillblank");

  updateLayoutForMode();

  if (!topic) return;

  if (currentMode === "mindmap") {
    requestAnimationFrame(syncActiveMindmapConnectors);
    setTimeout(syncActiveMindmapConnectors, 260);
  } else if (currentMode === "flashcards") {
    resetFlashcardsToWelcome();
  } else if (currentMode === "fillblank") {
    startFillBlankSession();
  }
}

function resetFlashcardsToWelcome() {
  const topic = getCurrentTopic();
  fcWelcomeTitle.textContent = "FLASHCARDS";
  fcWelcomeTopic.textContent = topic.title;
  fcDeckCount.textContent = `${topic.flashcards.length} cartões`;

  const hasPriorityCards = topic.flashcards.some((_, idx) => {
    const perf = cardPerf[`${topic.id}_${idx}`];
    return perf && (perf.lastWrong || perf.wrongs > perf.rights);
  });
  fcPriorityNotice.classList.toggle("hidden", !hasPriorityCards);

  fcWelcomeScreen.classList.remove("hidden");
  fcStudyScreen.classList.add("hidden");
  fcSummaryScreen.classList.add("hidden");
}

/* ============================================================================
   SISTEMA DE GLITTERS (CANVAS) E NÉVOA VERMELHA
   ============================================================================ */
let particles = [];
let animId = null;

function resizeGlitterCanvas() {
  glitterCanvas.width = window.innerWidth;
  glitterCanvas.height = window.innerHeight;
}
window.addEventListener("resize", () => {
  resizeGlitterCanvas();
  syncActiveMindmapConnectors();
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(syncActiveMindmapConnectors);
}
resizeGlitterCanvas();

function spawnGlitters(targetEl = cardContainerEl) {
  const rect = (targetEl || cardContainerEl).getBoundingClientRect();
  const colors = ["#7B5EA7", "#C3B3D4", "#DACADD", "#FAEECD", "#FACC15", "#FFFFFF"];

  for (let i = 0; i < 55; i++) {
    const side = Math.floor(Math.random() * 4);
    let x, y;
    if (side === 0) {
      x = rect.left + Math.random() * rect.width;
      y = rect.top + (Math.random() - 0.5) * 20;
    } else if (side === 1) {
      x = rect.right + (Math.random() - 0.5) * 20;
      y = rect.top + Math.random() * rect.height;
    } else if (side === 2) {
      x = rect.left + Math.random() * rect.width;
      y = rect.bottom + (Math.random() - 0.5) * 20;
    } else {
      x = rect.left + (Math.random() - 0.5) * 20;
      y = rect.top + Math.random() * rect.height;
    }

    const angle =
      Math.atan2(y - (rect.top + rect.height / 2), x - (rect.left + rect.width / 2)) +
      (Math.random() - 0.5) * 0.8;
    const speed = 1.8 + Math.random() * 4.2;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: 0.018 + Math.random() * 0.015,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.15,
      isStar: Math.random() > 0.35
    });
  }

  if (!animId) animateGlitters();
}

function animateGlitters() {
  ctx.clearRect(0, 0, glitterCanvas.width, glitterCanvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.alpha -= p.decay;
    p.rotation += p.vRot;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;

    if (p.isStar) {
      ctx.beginPath();
      const inner = p.size * 0.32;
      for (let j = 0; j < 8; j++) {
        const r = j % 2 === 0 ? p.size : inner;
        const a = (j * Math.PI) / 4;
        if (j === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (particles.length > 0) animId = requestAnimationFrame(animateGlitters);
  else animId = null;
}

function triggerRedMist(targetWrapper = cardWrapperEl) {
  redMistOverlay.classList.remove("active");
  if (targetWrapper) targetWrapper.classList.remove("card-error-aura");
  void redMistOverlay.offsetWidth;
  redMistOverlay.classList.add("active");
  if (targetWrapper) targetWrapper.classList.add("card-error-aura");

  setTimeout(() => {
    redMistOverlay.classList.remove("active");
    if (targetWrapper) targetWrapper.classList.remove("card-error-aura");
  }, 650);
}

function triggerSuccessGlitter(targetWrapper = cardWrapperEl, glitterTarget = cardContainerEl) {
  if (targetWrapper) targetWrapper.classList.add("card-success-aura");
  spawnGlitters(glitterTarget);
  setTimeout(() => {
    if (targetWrapper) targetWrapper.classList.remove("card-success-aura");
  }, 650);
}

/* ============================================================================
   MOTOR DO JOGUINHO "COMPLETAR" (DRAG & DROP + CLIQUE RÁPIDO)
   ============================================================================ */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startFillBlankSession() {
  const topic = getCurrentTopic();
  fbDeck = topic.fillblanks || [];
  fbIndex = 0;
  fbFirstTryCorrect = 0;

  fbSummaryScreen.classList.add("hidden");
  fbStudyScreen.classList.remove("hidden");
  loadFillBlankChallenge();
}

function loadFillBlankChallenge() {
  const item = fbDeck[fbIndex];
  if (!item) return;

  fbAttemptedCurrent = false;
  fbLocked = false;
  fbSlots = item.answers.map(() => null);

  const allOptions = shuffleArray([...item.answers, ...item.distractors]);
  fbChips = allOptions.map((text, idx) => ({
    id: `chip_${fbIndex}_${idx}`,
    text,
    used: false
  }));

  fbFeedbackEl.classList.add("hidden");
  fbActionsInitialEl.classList.remove("hidden");
  fbActionsWrongEl.classList.add("hidden");
  fbActionsNextEl.classList.add("hidden");

  renderFillBlankUI();
}

function renderFillBlankUI(validationStates = null) {
  const total = fbDeck.length;
  const item = fbDeck[fbIndex];

  fbCounterEl.textContent = `${fbIndex + 1}/${total}`;
  fbTypeBadgeEl.textContent = `✦ ${item.type}`;

  fbSegmentsEl.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const seg = document.createElement("div");
    seg.className = `fc-segment ${i <= fbIndex ? "filled" : ""}`;
    fbSegmentsEl.appendChild(seg);
  }

  // Renderiza frase com lacunas interativas
  const parts = item.template.split("___");
  fbSentenceEl.innerHTML = "";

  parts.forEach((part, idx) => {
    fbSentenceEl.appendChild(document.createTextNode(part));
    if (idx < item.answers.length) {
      const slotData = fbSlots[idx];
      const blankEl = document.createElement("span");
      blankEl.className = "fb-blank";
      blankEl.dataset.blankIndex = String(idx);

      if (slotData) {
        blankEl.textContent = slotData.text;
        blankEl.classList.add("filled");
        if (!fbLocked) blankEl.title = "Clique para devolver ao banco";
      } else {
        blankEl.textContent = "___";
      }

      if (validationStates && validationStates[idx]) {
        blankEl.classList.add(validationStates[idx] === "correct" ? "is-correct" : "is-wrong");
      }

      // Clique na lacuna devolve a ficha ao banco
      blankEl.addEventListener("click", () => {
        if (fbLocked) return;
        removeChipFromBlank(idx);
      });

      // Drag & Drop sobre a lacuna
      blankEl.addEventListener("dragover", (e) => {
        if (fbLocked) return;
        e.preventDefault();
        blankEl.classList.add("drag-over");
      });

      blankEl.addEventListener("dragleave", () => {
        blankEl.classList.remove("drag-over");
      });

      blankEl.addEventListener("drop", (e) => {
        if (fbLocked) return;
        e.preventDefault();
        blankEl.classList.remove("drag-over");
        const chipId = e.dataTransfer.getData("text/plain");
        if (chipId) placeChipInBlank(chipId, idx);
      });

      fbSentenceEl.appendChild(blankEl);
    }
  });

  // Renderiza Banco de Opções
  fbBankEl.innerHTML = "";
  fbChips.forEach((chip) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `fb-chip ${chip.used ? "used" : ""}`;
    btn.textContent = chip.text;
    btn.draggable = !chip.used && !fbLocked;

    btn.addEventListener("dragstart", (e) => {
      if (chip.used || fbLocked) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.setData("text/plain", chip.id);
    });

    // Clique rápido preenche a próxima lacuna vazia
    btn.addEventListener("click", () => {
      if (chip.used || fbLocked) return;
      const emptyIdx = fbSlots.findIndex((s) => s === null);
      if (emptyIdx !== -1) {
        placeChipInBlank(chip.id, emptyIdx);
      }
    });

    fbBankEl.appendChild(btn);
  });
}

function placeChipInBlank(chipId, blankIdx) {
  const chip = fbChips.find((c) => c.id === chipId);
  if (!chip || chip.used) return;

  // Se a lacuna já tinha outra ficha, devolve a anterior ao banco
  if (fbSlots[blankIdx]) {
    const prevChip = fbChips.find((c) => c.id === fbSlots[blankIdx].chipId);
    if (prevChip) prevChip.used = false;
  }

  chip.used = true;
  fbSlots[blankIdx] = { chipId: chip.id, text: chip.text };
  fbFeedbackEl.classList.add("hidden");
  renderFillBlankUI();
}

function removeChipFromBlank(blankIdx) {
  const slot = fbSlots[blankIdx];
  if (!slot) return;
  const chip = fbChips.find((c) => c.id === slot.chipId);
  if (chip) chip.used = false;
  fbSlots[blankIdx] = null;
  fbFeedbackEl.classList.add("hidden");
  renderFillBlankUI();
}

function clearFillBlanks() {
  if (fbLocked) return;
  fbSlots = fbSlots.map(() => null);
  fbChips.forEach((c) => (c.used = false));
  fbFeedbackEl.classList.add("hidden");
  renderFillBlankUI();
}

function checkFillBlank() {
  const item = fbDeck[fbIndex];
  if (fbSlots.some((s) => s === null)) {
    fbFeedbackEl.className = "fb-feedback info";
    fbFeedbackEl.textContent = "Preencha todas as lacunas antes de verificar sua resposta!";
    fbFeedbackEl.classList.remove("hidden");
    return;
  }

  const states = fbSlots.map((slot, idx) => (slot.text === item.answers[idx] ? "correct" : "wrong"));
  const allCorrect = states.every((st) => st === "correct");

  userStats.answered++;

  if (allCorrect) {
    if (!fbAttemptedCurrent) fbFirstTryCorrect++;
    userStats.right++;
    saveProgress();

    fbLocked = true;
    renderFillBlankUI(states);
    triggerSuccessGlitter(fbCardWrapperEl, fbCardWrapperEl);

    fbFeedbackEl.className = "fb-feedback success";
    fbFeedbackEl.textContent = `✓ Perfeito! ${item.explanation}`;
    fbFeedbackEl.classList.remove("hidden");

    fbActionsInitialEl.classList.add("hidden");
    fbActionsWrongEl.classList.add("hidden");
    fbActionsNextEl.classList.remove("hidden");
    fbNextBtn.textContent = fbIndex + 1 < fbDeck.length ? "Próximo desafio →" : "Ver resultado";
  } else {
    fbAttemptedCurrent = true;
    userStats.wrong++;
    saveProgress();

    renderFillBlankUI(states);
    triggerRedMist(fbCardWrapperEl);

    fbFeedbackEl.className = "fb-feedback error";
    fbFeedbackEl.textContent = "Quase lá! As lacunas em vermelho precisam ser ajustadas — clique nelas para devolver e tentar de novo.";
    fbFeedbackEl.classList.remove("hidden");

    fbActionsInitialEl.classList.add("hidden");
    fbActionsWrongEl.classList.remove("hidden");
  }
}

function retryFillBlankWrongOnly() {
  const item = fbDeck[fbIndex];
  fbSlots.forEach((slot, idx) => {
    if (slot && slot.text !== item.answers[idx]) {
      const chip = fbChips.find((c) => c.id === slot.chipId);
      if (chip) chip.used = false;
      fbSlots[idx] = null;
    }
  });
  fbFeedbackEl.classList.add("hidden");
  fbActionsWrongEl.classList.add("hidden");
  fbActionsInitialEl.classList.remove("hidden");
  renderFillBlankUI();
}

function revealFillBlankAnswer() {
  const item = fbDeck[fbIndex];
  fbLocked = true;
  fbSlots = item.answers.map((ans, idx) => ({ chipId: `ans_${idx}`, text: ans }));
  fbChips.forEach((c) => (c.used = item.answers.includes(c.text)));

  renderFillBlankUI(item.answers.map(() => "correct"));

  fbFeedbackEl.className = "fb-feedback info";
  fbFeedbackEl.textContent = `Gabarito: ${item.explanation}`;
  fbFeedbackEl.classList.remove("hidden");

  fbActionsWrongEl.classList.add("hidden");
  fbActionsNextEl.classList.remove("hidden");
  fbNextBtn.textContent = fbIndex + 1 < fbDeck.length ? "Próximo desafio →" : "Ver resultado";
}

function nextFillBlank() {
  if (fbIndex + 1 < fbDeck.length) {
    fbIndex++;
    loadFillBlankChallenge();
  } else {
    finishFillBlankSession();
  }
}

function finishFillBlankSession() {
  fbStudyScreen.classList.add("hidden");
  fbSummaryScreen.classList.remove("hidden");

  const total = fbDeck.length;
  const percent = total > 0 ? Math.round((fbFirstTryCorrect / total) * 100) : 0;

  fbScorePercentEl.textContent = `${percent}%`;
  fbScoreHeadlineEl.textContent = `Você acertou ${fbFirstTryCorrect} de ${total} de primeira!`;

  if (percent === 100) {
    fbScoreFeedbackEl.textContent = "Excelente domínio! Você completou todas as lacunas e fórmulas sem errar.";
  } else if (percent >= 60) {
    fbScoreFeedbackEl.textContent = "Ótimo treino! Que tal praticar os Flashcards agora para fixar de vez?";
  } else {
    fbScoreFeedbackEl.textContent = "Bom aquecimento! Jogue novamente para consolidar os detalhes e evitar as pegadinhas.";
  }
}

/* ============================================================================
   MOTOR DOS FLASHCARDS (COM REPETIÇÃO INTELIGENTE POR DIFICULDADE)
   ============================================================================ */
function getCardPerfKey(topicId, origIndex) {
  return `${topicId}_${origIndex}`;
}

function buildPrioritizedDeck(topic) {
  const indexed = topic.flashcards.map((card, origIndex) => {
    const key = getCardPerfKey(topic.id, origIndex);
    const perf = cardPerf[key];
    const needsFocus = Boolean(perf && (perf.lastWrong || perf.wrongs > perf.rights));
    const priorityScore = perf ? (perf.lastWrong ? 100 : 0) + (perf.wrongs - perf.rights) * 10 : 0;
    return {
      ...card,
      origIndex,
      needsFocus,
      priorityScore
    };
  });

  indexed.sort((a, b) => {
    if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
    return a.origIndex - b.origIndex;
  });

  return indexed;
}

function startFlashcardSession(deck) {
  activeDeck = [...deck];
  cardIndex = 0;
  correctCount = 0;
  missedCards = [];
  isFlipped = false;
  isTransitioning = false;

  fcWelcomeScreen.classList.add("hidden");
  fcSummaryScreen.classList.add("hidden");
  fcStudyScreen.classList.remove("hidden");

  renderCard();
}

function renderCard() {
  const total = activeDeck.length;
  const card = activeDeck[cardIndex];
  isFlipped = false;
  cardInnerEl.classList.remove("is-flipped");

  cardFrontTextEl.textContent = card.front;
  cardBackHighlightEl.textContent = card.highlight;
  cardBackExplanationEl.textContent = card.explanation;
  cardFocusBadgeEl.classList.toggle("hidden", !card.needsFocus);

  fcCounterEl.textContent = `${cardIndex + 1}/${total}`;
  fcSegmentsEl.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const seg = document.createElement("div");
    seg.className = `fc-segment ${i <= cardIndex ? "filled" : ""}`;
    fcSegmentsEl.appendChild(seg);
  }
}

function flipCard() {
  if (isTransitioning) return;
  isFlipped = !isFlipped;
  cardInnerEl.classList.toggle("is-flipped", isFlipped);
}

function evaluateCard(isCorrect) {
  if (isTransitioning) return;
  isTransitioning = true;

  const topic = getCurrentTopic();
  const currentCard = activeDeck[cardIndex];
  const key = getCardPerfKey(topic.id, currentCard.origIndex);
  if (!cardPerf[key]) cardPerf[key] = { wrongs: 0, rights: 0, lastWrong: false };

  userStats.answered++;

  if (isCorrect) {
    correctCount++;
    userStats.right++;
    cardPerf[key].rights++;
    cardPerf[key].lastWrong = false;
    triggerSuccessGlitter();
  } else {
    userStats.wrong++;
    cardPerf[key].wrongs++;
    cardPerf[key].lastWrong = true;
    missedCards.push(currentCard);
    triggerRedMist();
  }

  saveProgress();

  setTimeout(() => {
    if (cardIndex + 1 < activeDeck.length) {
      cardIndex++;
      if (isFlipped) {
        cardInnerEl.classList.remove("is-flipped");
        isFlipped = false;
        setTimeout(() => {
          renderCard();
          isTransitioning = false;
        }, 180);
      } else {
        renderCard();
        isTransitioning = false;
      }
    } else {
      isTransitioning = false;
      finishFlashcardSession();
    }
  }, 480);
}

function finishFlashcardSession() {
  fcStudyScreen.classList.add("hidden");
  fcSummaryScreen.classList.remove("hidden");

  const total = activeDeck.length;
  const percent = Math.round((correctCount / total) * 100);
  const topic = getCurrentTopic();

  fcScorePercentEl.textContent = `${percent}%`;
  fcScoreHeadlineEl.textContent = `Você acertou ${correctCount} de ${total} ${total === 1 ? "cartão" : "cartões"}!`;

  if (percent === 100) {
    fcScoreFeedbackEl.textContent = "Desempenho impecável! Este tópico foi marcado como dominado no seu painel.";
    masteredTopics.add(topic.id);
    saveProgress();
    renderSidebar();
  } else if (percent >= 70) {
    fcScoreFeedbackEl.textContent = "Ótimo resultado! Revise os cartões abaixo para fechar 100% neste assunto.";
  } else {
    fcScoreFeedbackEl.textContent = "Bom treino! Releia as explicações abaixo e refaça os cartões que você errou.";
  }

  if (missedCards.length > 0) {
    fcMissedBoxEl.classList.remove("hidden");
    fcRetryMissedBtn.classList.remove("hidden");
    fcMissedCountEl.textContent = missedCards.length;
    fcMissedListEl.innerHTML = missedCards
      .map(
        (c) => `
        <div class="missed-item">
          <div class="missed-q">${c.front}</div>
          <div class="missed-a">${c.highlight}</div>
          <div class="missed-e">${c.explanation}</div>
        </div>
      `
      )
      .join("");
  } else {
    fcMissedBoxEl.classList.add("hidden");
    fcRetryMissedBtn.classList.add("hidden");
  }
}

/* ============================================================================
   CÓPIA E DOWNLOAD DO CÓDIGO HTML COMPLETO (OFF-LINE)
   ============================================================================ */
function getFullHtmlSource() {
  return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
}

const copyHtmlBtn = document.getElementById("copy-html-btn");
const copyHtmlLabel = document.getElementById("copy-html-label");

copyHtmlBtn.addEventListener("click", () => {
  const fullCode = getFullHtmlSource();

  const markCopied = () => {
    copyHtmlBtn.classList.add("copied");
    copyHtmlLabel.textContent = "✓ Código Copiado!";
    setTimeout(() => {
      copyHtmlBtn.classList.remove("copied");
      copyHtmlLabel.textContent = "Copiar Código HTML";
    }, 2400);
  };

  const textArea = document.createElement("textarea");
  textArea.value = fullCode;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand("copy");
    markCopied();
  } catch (err) {}
  document.body.removeChild(textArea);
});

document.getElementById("download-html-btn").addEventListener("click", () => {
  const htmlContent = getFullHtmlSource();
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "caderno_estudos_enem.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

/* ============================================================================
   EVENTOS DE NAVEGAÇÃO E INTERAÇÃO
   ============================================================================ */
brandHomeBtn.addEventListener("click", showHome);
sidebarHomeBtn.addEventListener("click", showHome);
emptyBackHomeBtn.addEventListener("click", showHome);
// Zerar progresso (confirmação inline sem usar confirm())
resetProgressBtn.addEventListener("click", () => {
  resetProgressBtn.classList.add("hidden");
  resetConfirmBox.classList.remove("hidden");
});

resetConfirmNo.addEventListener("click", () => {
  resetConfirmBox.classList.add("hidden");
  resetProgressBtn.classList.remove("hidden");
});

resetConfirmYes.addEventListener("click", () => {
  masteredTopics.clear();
  userStats = { answered: 0, right: 0, wrong: 0 };
  cardPerf = {};
  saveProgress();
  renderSidebar();
  resetConfirmBox.classList.add("hidden");
  resetProgressBtn.classList.remove("hidden");
});

// Seletor rápido na Página Inicial
quickSubjectSelect.addEventListener("change", (e) => {
  populateQuickTopics(e.target.value);
});

quickGoMindmapBtn.addEventListener("click", () => {
  showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "mindmap");
});

quickGoFlashcardsBtn.addEventListener("click", () => {
  showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "flashcards");
});

quickGoFillblankBtn.addEventListener("click", () => {
  showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "fillblank");
});

// Botão discreto para abrir/fechar a lista de matérias na barra lateral
if (toggleSubjectsBtn) {
  toggleSubjectsBtn.addEventListener("click", () => {
    const isCurrentlyHidden = subjectTabsEl.classList.contains("hidden");
    setSubjectsDrawerOpen(isCurrentlyHidden);
  });
}

// Navegação da barra lateral (Matérias e Tópicos)
subjectTabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".subject-btn");
  if (!btn) return;
  const newSubjId = btn.dataset.subject;
  setSubjectsDrawerOpen(false);
  if (newSubjId === currentSubjectId && (currentView === "topic" || currentView === "empty")) return;

  currentSubjectId = newSubjId;
  const subj = getCurrentSubject();
  if (!subj.topics || subj.topics.length === 0) {
    showEmptySubject(subj.id);
  } else {
    currentTopicId = subj.topics[0].id;
    showTopic(currentSubjectId, currentTopicId, "mindmap");
  }
});

topicListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".topic-btn");
  if (!btn) return;
  showTopic(currentSubjectId, btn.dataset.topic, currentView === "topic" ? currentMode : "mindmap");
});

// Abas de modo do tópico
tabMindmapBtn.addEventListener("click", () => setMode("mindmap"));
tabFlashcardsBtn.addEventListener("click", () => setMode("flashcards"));
tabFillblankBtn.addEventListener("click", () => setMode("fillblank"));

// Eventos dos Flashcards
fcStartBtn.addEventListener("click", () => {
  const topic = getCurrentTopic();
  if (topic) startFlashcardSession(buildPrioritizedDeck(topic));
});
cardContainerEl.addEventListener("click", flipCard);
fcWrongBtn.addEventListener("click", () => evaluateCard(false));
fcRightBtn.addEventListener("click", () => evaluateCard(true));
fcRetryMissedBtn.addEventListener("click", () => {
  if (missedCards.length > 0) startFlashcardSession(missedCards);
});
fcRestartAllBtn.addEventListener("click", () => {
  const topic = getCurrentTopic();
  if (topic) startFlashcardSession(buildPrioritizedDeck(topic));
});

// Eventos do joguinho Completar
fbClearBtn.addEventListener("click", clearFillBlanks);
fbCheckBtn.addEventListener("click", checkFillBlank);
fbRetryBtn.addEventListener("click", retryFillBlankWrongOnly);
fbRevealBtn.addEventListener("click", revealFillBlankAnswer);
fbNextBtn.addEventListener("click", nextFillBlank);
fbRestartBtn.addEventListener("click", startFillBlankSession);
fbGotoFcBtn.addEventListener("click", () => setMode("flashcards"));

// Atalhos de teclado durante o estudo com Flashcards
document.addEventListener("keydown", (e) => {
  if (currentView !== "topic" || currentMode !== "flashcards" || fcStudyScreen.classList.contains("hidden")) return;
  if (e.code === "Space") {
    e.preventDefault();
    flipCard();
  } else if (e.code === "ArrowLeft") {
    e.preventDefault();
    evaluateCard(false);
  } else if (e.code === "ArrowRight") {
    e.preventDefault();
    evaluateCard(true);
  }
});


/* ============================================================================
   EXPORTAR / IMPORTAR PROGRESSO (BACKUP EM ARQUIVO .json)
   ============================================================================ */
const exportProgressBtn = document.getElementById("export-progress-btn");
const importProgressBtn = document.getElementById("import-progress-btn");
const importProgressInput = document.getElementById("import-progress-input");
const backupMsgEl = document.getElementById("backup-msg");

function showBackupMsg(text, type) {
  backupMsgEl.textContent = text;
  backupMsgEl.className = `backup-msg ${type}`;
}

function toSafeCount(n) {
  const v = Number(n);
  return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
}

exportProgressBtn.addEventListener("click", () => {
  const payload = {
    app: "caderno-digital-enem",
    version: 1,
    exportedAt: new Date().toISOString(),
    mastered: [...masteredTopics],
    stats: userStats,
    cardPerf: cardPerf,
    mindmapStyle: currentMindmapStyle
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const d = new Date();
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  a.href = url;
  a.download = `progresso_caderno_enem_${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showBackupMsg("✓ Backup exportado! Guarde o arquivo em um lugar seguro.", "success");
});

importProgressBtn.addEventListener("click", () => importProgressInput.click());

importProgressInput.addEventListener("change", () => {
  const file = importProgressInput.files && importProgressInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onerror = () => showBackupMsg("Não consegui ler esse arquivo. Tente novamente.", "error");
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || data.app !== "caderno-digital-enem" || typeof data.stats !== "object" || !Array.isArray(data.mastered)) {
        throw new Error("formato");
      }

      // Só aceita tópicos e cartões que existem neste caderno
      const validTopicIds = new Set(STUDY_DATA.flatMap((s) => s.topics.map((t) => t.id)));
      masteredTopics = new Set(data.mastered.filter((id) => validTopicIds.has(id)));

      userStats = {
        answered: toSafeCount(data.stats.answered),
        right: toSafeCount(data.stats.right),
        wrong: toSafeCount(data.stats.wrong)
      };

      const cleanPerf = {};
      const rawPerf = data.cardPerf && typeof data.cardPerf === "object" ? data.cardPerf : {};
      Object.keys(rawPerf).forEach((key) => {
        const topicId = key.slice(0, key.lastIndexOf("_"));
        const p = rawPerf[key];
        if (validTopicIds.has(topicId) && p && typeof p === "object") {
          cleanPerf[key] = {
            wrongs: toSafeCount(p.wrongs),
            rights: toSafeCount(p.rights),
            lastWrong: Boolean(p.lastWrong)
          };
        }
      });
      cardPerf = cleanPerf;

      if (["classic", "organic", "editorial"].includes(data.mindmapStyle)) {
        saveMindmapStyle(data.mindmapStyle);
      }

      saveProgress();
      renderSidebar();
      showBackupMsg("✓ Progresso importado com sucesso! Os dados anteriores deste navegador foram substituídos.", "success");
    } catch (e) {
      showBackupMsg("Esse arquivo não parece ser um backup válido do Caderno Digital.", "error");
    }
    importProgressInput.value = "";
  };
  reader.readAsText(file);
});

// Inicialização (abre na Página Inicial)
updateGlobalStats();
renderHomeQuickSelector();
showHome();
  
