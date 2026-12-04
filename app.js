/* ============================================================
   eCourier Trainer — app logic
   ============================================================ */

const STORAGE_KEY = "ecourier-trainer-v1";
const LEVEL_TEXT = { easy: "easy", medium: "medium", hard: "hard" };

function freshState() {
  return {
    theory: {},
    code: {},
    practical: { solved: {}, notes: {} },
    examBest: null,
    examHistory: [],
    filters: { theory: "all", code: "all", practical: "all" }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const base = freshState();
    return {
      ...base,
      ...saved,
      theory: saved.theory || {},
      code: saved.code || {},
      practical: {
        solved: (saved.practical && saved.practical.solved) || {},
        notes: (saved.practical && saved.practical.notes) || {}
      },
      filters: { ...base.filters, ...(saved.filters || {}) },
      examHistory: Array.isArray(saved.examHistory) ? saved.examHistory : []
    };
  } catch (error) {
    return freshState();
  }
}

let state = loadState();
let quizPos = { theory: 0, code: 0 };
let currentTaskId = null;
let notesTimer = null;
let toastTimer = null;
let exam = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function rich(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function plural(number, forms) {
  const value = Math.abs(number) % 100;
  const last = value % 10;
  if (value > 10 && value < 20) return forms[2];
  if (last === 1) return forms[0];
  if (last >= 2 && last <= 4) return forms[1];
  return forms[2];
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* localStorage can be unavailable in private mode; progress simply will not persist */
  }
}

function toast(message) {
  const element = $("#toast");
  if (!element) return;
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 2200);
}

/* ============================================================
   Navigation and filters
   ============================================================ */

function switchTab(tabName) {
  $$(".tab-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });
  $$(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  if (tabName === "overview") renderOverview();
  if (tabName === "theory") renderQuiz("theory");
  if (tabName === "code") renderQuiz("code");
  if (tabName === "practical") renderPractical();
  if (tabName === "exam") renderExam();
  if (tabName === "skeleton") renderSkeleton();

  if (history.replaceState) {
    history.replaceState(null, "", `#${tabName}`);
  }
}

function buildFilters() {
  const theoryCategories = ["all", ...new Set(THEORY.map((item) => item.cat))];
  const codeCategories = ["all", ...new Set(CODE_QUESTIONS.map((item) => item.cat))];

  renderFilterGroup("theoryFilters", "theory", theoryCategories);
  renderFilterGroup("codeFilters", "code", codeCategories);
  renderFilterGroup("practicalFilters", "practical", ["all", "easy", "medium", "hard"]);
}

function renderFilterGroup(elementId, kind, values) {
  const element = document.getElementById(elementId);
  if (!element) return;

  element.innerHTML = values.map((value) => {
    const label = value === "all" ? "Все" : value;
    const active = state.filters[kind] === value ? "active" : "";
    return `<button class="chip ${active}" data-filter="${kind}" data-value="${escapeHtml(value)}">${escapeHtml(label)}</button>`;
  }).join("");
}

/* ============================================================
   Overview
   ============================================================ */

function renderOverview() {
  const theoryAnswered = THEORY.filter((item) => state.theory[item.id]).length;
  const codeAnswered = CODE_QUESTIONS.filter((item) => state.code[item.id]).length;
  const solved = PRACTICAL.filter((item) => state.practical.solved[item.id]).length;

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("statTheory", THEORY.length);
  setText("statCode", CODE_QUESTIONS.length);
  setText("statPractical", PRACTICAL.length);
  setText("statSolved", solved);
  setText("statBest", state.examBest ? `${state.examBest.percent}%` : "—");
  const questionCount = THEORY.length + CODE_QUESTIONS.length;
  setText(
    "heroCounts",
    `${questionCount} ${plural(questionCount, ["вопрос", "вопроса", "вопросов"])} · ` +
    `${PRACTICAL.length} ${plural(PRACTICAL.length, ["практическая задача", "практические задачи", "практических задач"])} · режим экзамена · вопросы на английском`
  );

  setProgress("barTheory", "barTheoryText", theoryAnswered, THEORY.length);
  setProgress("barCode", "barCodeText", codeAnswered, CODE_QUESTIONS.length);
  setProgress("barPractical", "barPracticalText", solved, PRACTICAL.length);
}

function setProgress(barId, textId, current, total) {
  const percent = total === 0 ? 0 : Math.round((current / total) * 100);
  const bar = document.getElementById(barId);
  const text = document.getElementById(textId);
  if (bar) bar.style.width = `${percent}%`;
  if (text) text.textContent = `${percent}%`;
}

/* ============================================================
   Theory and code-reading quiz
   ============================================================ */

function getQuizData(kind) {
  return kind === "theory" ? THEORY : CODE_QUESTIONS;
}

function getFilteredQuestions(kind) {
  const data = getQuizData(kind);
  const filter = state.filters[kind];
  return data.filter((item) => filter === "all" || item.cat === filter);
}

function currentQuestion(kind) {
  const list = getFilteredQuestions(kind);
  return list[quizPos[kind]];
}

function renderQuiz(kind) {
  const list = getFilteredQuestions(kind);
  const meta = document.getElementById(`${kind}Meta`);
  const card = document.getElementById(`${kind}Card`);
  if (!meta || !card) return;

  const answered = list.filter((item) => state[kind][item.id]).length;
  const correct = list.filter((item) => state[kind][item.id] && state[kind][item.id].correct).length;
  const percent = list.length === 0 ? 0 : Math.round((answered / list.length) * 100);

  meta.innerHTML = `
    <div class="meta-line"><i style="width:${percent}%"></i></div>
    <span class="meta-text">${answered}/${list.length} отвечено · ${correct} верно</span>
  `;

  if (quizPos[kind] >= list.length) {
    renderQuizSummary(kind, list, answered, correct);
    return;
  }

  const question = list[quizPos[kind]];
  const record = state[kind][question.id];
  const options = question.options.map((option, index) => {
    let classes = "option";
    if (record) {
      classes += " disabled";
      if (index === question.answer) classes += " correct";
      else if (index === record.choice) classes += " wrong";
    }
    return `
      <button class="${classes}" data-answer="${index}" data-kind="${kind}" ${record ? "disabled" : ""}>
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
        <span>${rich(option)}</span>
      </button>
    `;
  }).join("");

  const feedback = record ? `
    <div class="feedback ${record.correct ? "ok" : "bad"}">
      <strong>${record.correct ? "Верно!" : "Неверно."}</strong>
      <p>${rich(question.exp)}</p>
    </div>
  ` : "";

  const correctLetter = String.fromCharCode(65 + question.answer);
  const status = record
    ? (record.correct ? "Правильный ответ" : `Правильный вариант: ${correctLetter}`)
    : "Выбери один вариант";

  card.innerHTML = `
    <div class="card quiz-card">
      <div class="question-meta">
        <span class="pill">${escapeHtml(question.cat)}</span>
        <span class="pill ${question.level}">${LEVEL_TEXT[question.level] || question.level}</span>
        <span class="pill">Вопрос ${quizPos[kind] + 1} из ${list.length}</span>
      </div>
      <div class="question-text">${rich(question.q)}</div>
      ${question.code ? `<pre class="code-block">${escapeHtml(question.code)}</pre>` : ""}
      <div class="options">${options}</div>
      ${feedback}
      <div class="quiz-footer">
        <span class="status">${status}</span>
        <button class="primary-btn" data-next-quiz="${kind}" ${record ? "" : "disabled"}>Далее →</button>
      </div>
    </div>
  `;
}

function renderQuizSummary(kind, list, answered, correct) {
  const card = document.getElementById(`${kind}Card`);
  if (!card) return;

  const accuracy = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  const title = kind === "theory" ? "Теория" : "Чтение кода";
  const nextTab = kind === "theory" ? "code" : "practical";

  card.innerHTML = `
    <div class="card quiz-card summary-card">
      <span class="eyebrow">Итог раздела</span>
      <h2>${title}</h2>
      <div class="summary-score">${correct}/${list.length}</div>
      <p>Отвечено ${answered} из ${list.length}. Точность: ${accuracy}%.</p>
      <div class="hero-actions" style="justify-content:center">
        <button class="primary-btn" data-restart-quiz="${kind}">Пройти заново</button>
        <button class="secondary-btn" data-goto="${nextTab}">${kind === "theory" ? "Перейти к коду" : "Перейти к практике"}</button>
      </div>
    </div>
  `;
}

function answerQuestion(kind, choice) {
  const question = currentQuestion(kind);
  if (!question || state[kind][question.id]) return;

  state[kind][question.id] = {
    choice,
    correct: choice === question.answer
  };
  saveState();
  renderQuiz(kind);
  renderOverview();
  toast(state[kind][question.id].correct ? "Верно!" : "Разбор появился под вопросом");
}

function resetQuiz(kind) {
  state[kind] = {};
  quizPos[kind] = 0;
  saveState();
  renderQuiz(kind);
  renderOverview();
  toast("Раздел сброшен");
}

/* ============================================================
   Practical tasks
   ============================================================ */

function renderPractical() {
  const grid = document.getElementById("practicalGrid");
  const progress = document.getElementById("practicalProgress");
  if (!grid) return;

  const filter = state.filters.practical;
  const list = PRACTICAL.filter((task) => filter === "all" || task.level === filter);
  const solvedCount = PRACTICAL.filter((task) => state.practical.solved[task.id]).length;

  if (progress) progress.textContent = `${solvedCount} / ${PRACTICAL.length} решено`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted">В этой категории пока нет задач.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((task) => {
    const solved = Boolean(state.practical.solved[task.id]);
    return `
      <article class="practical-card ${solved ? "solved" : ""}">
        <div class="card-top">
          <span class="pill ${task.level}">${LEVEL_TEXT[task.level] || task.level}</span>
          <span class="marks">${task.marks} marks</span>
        </div>
        <h3>${escapeHtml(task.title)}</h3>
        <p>${escapeHtml(task.brief)}</p>
        <div class="tag-row">${task.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="card-footer">
          <span class="solved-mark ${solved ? "done" : ""}">${solved ? "✓ решено" : "не решено"}</span>
          <button class="secondary-btn" data-open-task="${task.id}">Открыть</button>
        </div>
      </article>
    `;
  }).join("");
}

function openTask(taskId) {
  const task = PRACTICAL.find((item) => item.id === taskId);
  if (!task) return;

  currentTaskId = taskId;

  const level = $("#modalLevel");
  level.textContent = LEVEL_TEXT[task.level] || task.level;
  level.className = `pill ${task.level}`;

  $("#modalTitle").textContent = task.title;
  $("#modalBrief").innerHTML = rich(task.brief);
  $("#modalRequirements").innerHTML = task.requirements.map((item) => `<li>${rich(item)}</li>`).join("");
  $("#modalHints").innerHTML = task.hints.map((item) => `<li>${rich(item)}</li>`).join("");
  $("#modalNotes").value = state.practical.notes[taskId] || "";
  $("#modalExplanation").innerHTML = rich(task.explanation);
  $("#modalSolution").textContent = task.solution;
  $("#solutionWrap").classList.add("hidden");
  $("#revealSolution").textContent = "Показать решение";

  const solved = Boolean(state.practical.solved[taskId]);
  $("#markSolved").textContent = solved ? "✓ Решено (снять отметку)" : "Отметить как решённое";

  $("#taskModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("#modalNotes").focus();
}

function closeTask() {
  if (currentTaskId) saveState();
  $("#taskModal").classList.add("hidden");
  document.body.style.overflow = "";
  currentTaskId = null;
}

function toggleSolved() {
  if (!currentTaskId) return;
  const id = currentTaskId;

  if (state.practical.solved[id]) {
    delete state.practical.solved[id];
    toast("Отметка снята");
  } else {
    state.practical.solved[id] = true;
    toast("Задача отмечена как решённая");
  }

  saveState();
  renderPractical();
  renderOverview();

  const solved = Boolean(state.practical.solved[id]);
  $("#markSolved").textContent = solved ? "✓ Решено (снять отметку)" : "Отметить как решённое";
}

/* ============================================================
   Skeleton reference
   ============================================================ */

function renderSkeleton() {
  const facts = document.getElementById("skeletonFacts");
  if (facts) {
    facts.innerHTML = SKELETON_FACTS.map((fact) => `
      <div class="fact-card">
        <small>${escapeHtml(fact.label)}</small>
        <b>${escapeHtml(fact.value)}</b>
        <span>${escapeHtml(fact.note)}</span>
      </div>
    `).join("");
  }

  const tbody = $("#functionTable tbody");
  if (tbody) {
    tbody.innerHTML = SKELETON_FUNCTIONS.map((fn) => `
      <tr>
        <td>${escapeHtml(fn.name)}</td>
        <td>${escapeHtml(fn.purpose)}</td>
        <td>${escapeHtml(fn.focus)}</td>
      </tr>
    `).join("");
  }

  const code = document.getElementById("skeletonCode");
  if (code) code.textContent = SKELETON_CODE;

  const bugs = document.getElementById("bugList");
  if (bugs) {
    bugs.innerHTML = BUG_LIST.map((bug) => `<li>${rich(bug)}</li>`).join("");
  }
}

/* ============================================================
   Exam mode
   ============================================================ */

function renderExam() {
  if (exam && exam.active) {
    renderExamActive();
  } else if (exam && exam.finished) {
    renderExamResults();
  } else {
    renderExamSetup();
  }
}

function renderExamSetup() {
  const area = document.getElementById("examArea");
  if (!area) return;

  const best = state.examBest
    ? `${state.examBest.percent}% (${state.examBest.correct}/${state.examBest.total})`
    : "пока нет";

  const history = state.examHistory.slice(0, 3).map((result) => {
    const date = result.date ? new Date(result.date).toLocaleDateString("ru-RU") : "";
    return `${result.percent}% · ${result.correct}/${result.total}${date ? ` · ${date}` : ""}`;
  }).join(" &nbsp;·&nbsp; ");

  area.innerHTML = `
    <div class="card exam-setup">
      <span class="eyebrow">Exam mode</span>
      <h2>Мини-экзамен</h2>
      <p>Случайные вопросы из теории и чтения кода. Во время экзамена ответы не проверяются — результат и полный разбор появятся в конце.</p>

      <div class="exam-options">
        <label>Вопросов
          <select id="examCount">
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20" selected>20</option>
            <option value="25">25</option>
          </select>
        </label>
        <label>Время
          <select id="examMinutes">
            <option value="10">10 мин</option>
            <option value="15">15 мин</option>
            <option value="20">20 мин</option>
            <option value="25" selected>25 мин</option>
          </select>
        </label>
      </div>

      <div class="exam-mix">
        <span>В пуле: <b>${THEORY.length}</b> теория</span>
        <span><b>${CODE_QUESTIONS.length}</b> код</span>
      </div>

      <button id="startExam" class="primary-btn">Начать экзамен</button>
      <div class="best-score">Лучший результат: ${best}</div>
      ${history ? `<div class="best-score">Последние попытки: ${history}</div>` : ""}
    </div>
  `;
}

function startExam() {
  const countSelect = document.getElementById("examCount");
  const minutesSelect = document.getElementById("examMinutes");
  const count = Number(countSelect ? countSelect.value : 20);
  const minutes = Number(minutesSelect ? minutesSelect.value : 25);

  const pool = [
    ...THEORY.map((question) => ({ ...question, kind: "theory", key: `t-${question.id}` })),
    ...CODE_QUESTIONS.map((question) => ({ ...question, kind: "code", key: `c-${question.id}` }))
  ];

  const questions = shuffle(pool).slice(0, Math.min(count, pool.length));

  exam = {
    active: true,
    finished: false,
    questions,
    answers: {},
    index: 0,
    remaining: minutes * 60,
    totalSeconds: minutes * 60,
    timeUp: false,
    result: null,
    timer: null
  };

  exam.timer = setInterval(() => {
    if (!exam || !exam.active) return;
    exam.remaining -= 1;
    if (exam.remaining <= 0) {
      exam.remaining = 0;
      updateExamTimerBadge();
      finishExam(true);
      return;
    }
    updateExamTimerBadge();
  }, 1000);

  updateExamTimerBadge();
  renderExam();
}

function updateExamTimerBadge() {
  const badge = document.getElementById("examTimerBadge");
  const clock = document.getElementById("examClock");
  if (!badge) return;

  if (exam && exam.active) {
    badge.classList.remove("hidden");
    badge.textContent = `⏱ ${formatTime(exam.remaining)}`;
    if (clock) clock.textContent = formatTime(exam.remaining);
  } else {
    badge.classList.add("hidden");
  }
}

function renderExamActive() {
  const area = document.getElementById("examArea");
  if (!area || !exam) return;

  const question = exam.questions[exam.index];
  const selected = exam.answers[question.key];

  const options = question.options.map((option, index) => `
    <button class="option ${selected === index ? "selected" : ""}" data-exam-answer="${index}">
      <span class="option-letter">${String.fromCharCode(65 + index)}</span>
      <span>${rich(option)}</span>
    </button>
  `).join("");

  const palette = exam.questions.map((item, index) => {
    const answered = exam.answers[item.key] !== undefined;
    return `<button class="${answered ? "answered" : ""} ${index === exam.index ? "current" : ""}" data-exam-jump="${index}">${index + 1}</button>`;
  }).join("");

  area.innerHTML = `
    <div class="exam-top card">
      <div>
        <span class="eyebrow">Вопрос ${exam.index + 1} из ${exam.questions.length}</span>
        <h2>Мини-экзамен</h2>
      </div>
      <div class="exam-clock" id="examClock">${formatTime(exam.remaining)}</div>
    </div>

    <div class="exam-layout">
      <div class="card exam-question">
        <div class="question-meta">
          <span class="pill">${question.kind === "theory" ? "Теория" : "Код"}</span>
          <span class="pill ${question.level}">${LEVEL_TEXT[question.level] || question.level}</span>
          <span class="pill">${escapeHtml(question.cat)}</span>
        </div>
        <div class="question-text">${rich(question.q)}</div>
        ${question.code ? `<pre class="code-block">${escapeHtml(question.code)}</pre>` : ""}
        <div class="options">${options}</div>
        <div class="quiz-footer">
          <button class="secondary-btn" data-exam-prev ${exam.index === 0 ? "disabled" : ""}>← Назад</button>
          <span class="status">${selected !== undefined ? "Ответ сохранён" : "Без ответа"}</span>
          <button class="primary-btn" data-exam-next ${exam.index === exam.questions.length - 1 ? "disabled" : ""}>Далее →</button>
        </div>
      </div>

      <aside class="card exam-nav">
        <h4>Навигация</h4>
        <div class="palette">${palette}</div>
        <button class="danger-btn" data-exam-finish>Завершить экзамен</button>
      </aside>
    </div>
  `;
}

function finishExam(timeUp) {
  if (!exam || !exam.active) return;

  clearInterval(exam.timer);
  exam.active = false;
  exam.finished = true;
  exam.timeUp = Boolean(timeUp);

  let correct = 0;
  exam.questions.forEach((question) => {
    if (exam.answers[question.key] === question.answer) correct += 1;
  });

  const total = exam.questions.length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const result = {
    correct,
    total,
    percent,
    date: new Date().toISOString(),
    timeUp: exam.timeUp
  };

  exam.result = result;

  if (!state.examBest || percent > state.examBest.percent) {
    state.examBest = result;
  }

  state.examHistory.unshift(result);
  state.examHistory = state.examHistory.slice(0, 8);

  saveState();
  updateExamTimerBadge();
  renderExam();
  renderOverview();
}

function renderExamResults() {
  const area = document.getElementById("examArea");
  if (!area || !exam || !exam.result) return;

  const result = exam.result;

  const review = exam.questions.map((question, index) => {
    const userChoice = exam.answers[question.key];
    const isCorrect = userChoice === question.answer;
    const userAnswer = userChoice === undefined
      ? "Нет ответа"
      : `${String.fromCharCode(65 + userChoice)}. ${escapeHtml(question.options[userChoice])}`;
    const correctAnswer = `${String.fromCharCode(65 + question.answer)}. ${escapeHtml(question.options[question.answer])}`;

    return `
      <details class="review-item ${isCorrect ? "ok" : "bad"}">
        <summary>
          <span class="review-status">${isCorrect ? "✓" : "✕"}</span>
          <span>${index + 1}. ${escapeHtml(question.q)}</span>
        </summary>
        <div class="review-body">
          ${question.code ? `<pre class="code-block">${escapeHtml(question.code)}</pre>` : ""}
          <div class="review-answer">
            Твой ответ: <b class="${isCorrect ? "ok" : "bad"}">${userAnswer}</b><br>
            Правильный ответ: <b class="ok">${correctAnswer}</b>
          </div>
          <p>${rich(question.exp)}</p>
        </div>
      </details>
    `;
  }).join("");

  area.innerHTML = `
    <div class="card exam-result">
      <div class="score-ring" style="--score-deg:${result.percent * 3.6}deg"><b>${result.percent}%</b></div>
      <h2>${result.timeUp ? "Время вышло" : "Экзамен завершён"}</h2>
      <p>Правильно <b>${result.correct}</b> из <b>${result.total}</b>.</p>
      <div class="result-actions">
        <button class="primary-btn" data-exam-retry>Новый экзамен</button>
        <button class="secondary-btn" data-goto="theory">Повторить теорию</button>
        <button class="secondary-btn" data-goto="practical">Перейти к задачам</button>
      </div>
    </div>
    <div class="review-list">${review}</div>
  `;
}

/* ============================================================
   Reset
   ============================================================ */

function resetProgress() {
  const confirmed = window.confirm("Сбросить весь прогресс: ответы, решения и результаты экзаменов?");
  if (!confirmed) return;

  if (exam && exam.timer) clearInterval(exam.timer);
  exam = null;
  state = freshState();
  quizPos = { theory: 0, code: 0 };
  saveState();
  buildFilters();
  renderOverview();
  renderQuiz("theory");
  renderQuiz("code");
  renderPractical();
  renderSkeleton();
  renderExam();
  updateExamTimerBadge();
  toast("Прогресс сброшен");
}

/* ============================================================
   Events
   ============================================================ */

function bindEvents() {
  document.addEventListener("click", (event) => {
    const tabButton = event.target.closest(".tab-btn");
    if (tabButton) {
      switchTab(tabButton.dataset.tab);
      return;
    }

    const gotoButton = event.target.closest("[data-goto]");
    if (gotoButton) {
      switchTab(gotoButton.dataset.goto);
      return;
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      const kind = filterButton.dataset.filter;
      const value = filterButton.dataset.value;
      state.filters[kind] = value;
      if (kind === "theory" || kind === "code") quizPos[kind] = 0;
      saveState();
      buildFilters();
      if (kind === "theory" || kind === "code") renderQuiz(kind);
      if (kind === "practical") renderPractical();
      return;
    }

    const answerButton = event.target.closest("[data-answer]");
    if (answerButton && !answerButton.disabled) {
      answerQuestion(answerButton.dataset.kind, Number(answerButton.dataset.answer));
      return;
    }

    const nextButton = event.target.closest("[data-next-quiz]");
    if (nextButton) {
      const kind = nextButton.dataset.nextQuiz;
      quizPos[kind] += 1;
      renderQuiz(kind);
      return;
    }

    const restartButton = event.target.closest("[data-restart-quiz]");
    if (restartButton) {
      resetQuiz(restartButton.dataset.restartQuiz);
      return;
    }

    const openButton = event.target.closest("[data-open-task]");
    if (openButton) {
      openTask(openButton.dataset.openTask);
      return;
    }

    if (event.target.closest("[data-close-modal]")) {
      closeTask();
      return;
    }

    if (event.target.closest("#revealSolution")) {
      const solution = $("#solutionWrap");
      const isHidden = solution.classList.toggle("hidden");
      $("#revealSolution").textContent = isHidden ? "Показать решение" : "Скрыть решение";
      return;
    }

    if (event.target.closest("#markSolved")) {
      toggleSolved();
      return;
    }

    if (event.target.closest("#startExam")) {
      startExam();
      return;
    }

    const examAnswer = event.target.closest("[data-exam-answer]");
    if (examAnswer && exam && exam.active) {
      exam.answers[exam.questions[exam.index].key] = Number(examAnswer.dataset.examAnswer);
      renderExamActive();
      return;
    }

    const examJump = event.target.closest("[data-exam-jump]");
    if (examJump && exam && exam.active) {
      exam.index = Number(examJump.dataset.examJump);
      renderExamActive();
      return;
    }

    const examPrev = event.target.closest("[data-exam-prev]");
    if (examPrev && exam && exam.active && exam.index > 0) {
      exam.index -= 1;
      renderExamActive();
      return;
    }

    const examNext = event.target.closest("[data-exam-next]");
    if (examNext && exam && exam.active && exam.index < exam.questions.length - 1) {
      exam.index += 1;
      renderExamActive();
      return;
    }

    const examFinish = event.target.closest("[data-exam-finish]");
    if (examFinish && exam && exam.active) {
      const confirmed = window.confirm("Завершить экзамен? Вопросы без ответа будут считаться неверными.");
      if (confirmed) finishExam(false);
      return;
    }

    if (event.target.closest("[data-exam-retry]")) {
      exam = null;
      renderExam();
      return;
    }
  });

  const resetButton = document.getElementById("resetProgress");
  if (resetButton) resetButton.addEventListener("click", resetProgress);

  const notes = document.getElementById("modalNotes");
  if (notes) {
    notes.addEventListener("input", (event) => {
      if (!currentTaskId) return;
      state.practical.notes[currentTaskId] = event.target.value;
      clearTimeout(notesTimer);
      notesTimer = setTimeout(saveState, 300);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#taskModal").classList.contains("hidden")) {
      closeTask();
    }
  });
}

/* ============================================================
   Boot
   ============================================================ */

function init() {
  buildFilters();
  renderOverview();
  renderQuiz("theory");
  renderQuiz("code");
  renderPractical();
  renderSkeleton();
  renderExam();
  bindEvents();

  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById(`tab-${hash}`)) {
    switchTab(hash);
  } else {
    switchTab("overview");
  }

  const taskId = new URLSearchParams(window.location.search).get("task");
  if (taskId && PRACTICAL.some((task) => task.id === taskId)) {
    switchTab("practical");
    openTask(taskId);
  }
}

document.addEventListener("DOMContentLoaded", init);
