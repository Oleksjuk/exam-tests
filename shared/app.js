(function () {
  'use strict';

  const CONFIG = window.EXAM_CONFIG;
  const BANK = Array.isArray(window.EXAM_QUESTIONS) ? window.EXAM_QUESTIONS : [];
  const STORAGE_DONE_KEY = CONFIG.STORAGE_KEY || 'chdtu_exam_submitted_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const BLOOM_LABELS = {
    knowledge: { text: 'Знання', cls: 'bloom-knowledge' },
    understanding: { text: 'Розуміння', cls: 'bloom-understanding' },
    application: { text: 'Застосування', cls: 'bloom-application' }
  };

  // --- State ---
  let state = {
    studentName: '',
    recordBook: '',
    questions: [],       // 25 selected & shuffled questions, each with shuffled options
    answers: {},         // { [questionId]: optionId }
    skipped: new Set(),  // Set of questionIds explicitly skipped
    currentIndex: 0,
    startedAtMs: 0,
    remainingSec: CONFIG.TIME_LIMIT_SECONDS,
    timerId: null,
    submitting: false,
    autoSubmitted: false,
    lastPayload: null
  };

  // --- DOM Helpers ---
  const $ = (id) => document.getElementById(id);

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((el) => {
      el.classList.toggle('active', el.id === screenId);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Safe Fisher-Yates shuffle using crypto.getRandomValues when available
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      let j;
      if (window.crypto && window.crypto.getRandomValues) {
        const buf = new Uint32Array(1);
        window.crypto.getRandomValues(buf);
        j = buf[0] % (i + 1);
      } else {
        j = Math.floor(Math.random() * (i + 1));
      }
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Safely render text with inline `code` spans (no innerHTML injection!)
  function renderFormattedText(el, rawText) {
    el.textContent = '';
    const parts = String(rawText).split(/(`[^`]+`)/g);
    parts.forEach((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        const code = document.createElement('code');
        code.textContent = part.slice(1, -1);
        el.appendChild(code);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function formatDuration(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  // Stratified random sample of 25 questions according to Bloom quota
  function pickExamQuestions() {
    const quota = CONFIG.BLOOM_QUOTA || { knowledge: 9, understanding: 8, application: 8 };
    const byBloom = { knowledge: [], understanding: [], application: [] };

    BANK.forEach((q) => {
      if (byBloom[q.bloom]) {
        byBloom[q.bloom].push(q);
      }
    });

    const selected = [];
    Object.keys(quota).forEach((level) => {
      const pool = shuffleArray(byBloom[level] || []);
      selected.push(...pool.slice(0, quota[level]));
    });

    // Fallback if quotas didn't sum to TOTAL_QUESTIONS
    if (selected.length < CONFIG.TOTAL_QUESTIONS) {
      const used = new Set(selected.map((q) => q.id));
      const rest = shuffleArray(BANK.filter((q) => !used.has(q.id)));
      selected.push(...rest.slice(0, CONFIG.TOTAL_QUESTIONS - selected.length));
    }

    // Shuffle question order AND shuffle option order for every question
    return shuffleArray(selected).map((q) => ({
      id: q.id,
      bloom: q.bloom,
      topic: q.topic,
      text: q.text,
      options: shuffleArray(q.options)
    }));
  }

  // --- Init Start Screen ---
  function initStartScreen() {
    if (!CONFIG.APPS_SCRIPT_URL) {
      $('config-warning').hidden = false;
    }

    try {
      const raw = localStorage.getItem(STORAGE_DONE_KEY);
      if (raw) {
        const info = JSON.parse(raw);
        if (info && info.studentName) {
          $('repeat-meta').textContent = info.studentName + (info.date ? ', ' + info.date : '');
          $('repeat-notice').hidden = false;
        }
      }
    } catch (_) {
      // Ignore storage restrictions
    }

    $('total-count-label').textContent = String(CONFIG.TOTAL_QUESTIONS);

    $('start-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('student-name').value.trim();
      const book = $('record-book').value.trim();

      if (name.length < 3) {
        $('name-error').hidden = false;
        $('student-name').focus();
        return;
      }
      $('name-error').hidden = true;
      startExam(name, book);
    });
  }

  function startExam(studentName, recordBook) {
    state.studentName = studentName;
    state.recordBook = recordBook;
    state.questions = pickExamQuestions();
    state.answers = {};
    state.skipped = new Set();
    state.currentIndex = 0;
    state.startedAtMs = Date.now();
    state.remainingSec = CONFIG.TIME_LIMIT_SECONDS;
    state.submitting = false;
    state.autoSubmitted = false;
    state.lastPayload = null;

    $('nav-student-label').textContent = recordBook ? `${studentName} • ${recordBook}` : studentName;
    $('total-count-label').textContent = String(state.questions.length);

    showScreen('screen-exam');
    renderQuestion();
    renderNavGrid();
    updateCounters();
    startTimer();
  }

  // --- Timer ---
  function startTimer() {
    if (state.timerId) clearInterval(state.timerId);
    updateTimerUI();
    state.timerId = setInterval(() => {
      const elapsed = Math.floor((Date.now() - state.startedAtMs) / 1000);
      state.remainingSec = Math.max(0, CONFIG.TIME_LIMIT_SECONDS - elapsed);
      updateTimerUI();

      if (state.remainingSec <= 0) {
        clearInterval(state.timerId);
        state.timerId = null;
        submitExam(true);
      }
    }, 500);
  }

  function updateTimerUI() {
    const display = $('timer-display');
    const pill = $('timer-pill');
    display.textContent = formatDuration(state.remainingSec);

    pill.classList.remove('warning', 'danger');
    if (state.remainingSec <= 120) {
      pill.classList.add('danger');
    } else if (state.remainingSec <= 300) {
      pill.classList.add('warning');
    }
  }

  // --- Question Rendering ---
  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    $('current-index-label').textContent = String(state.currentIndex + 1);

    const bloomMeta = BLOOM_LABELS[q.bloom] || BLOOM_LABELS.knowledge;
    const bloomEl = $('bloom-badge');
    bloomEl.textContent = bloomMeta.text;
    bloomEl.className = 'bloom-badge ' + bloomMeta.cls;

    $('topic-badge').textContent = q.topic;
    renderFormattedText($('question-text'), q.text);

    const list = $('options-list');
    list.textContent = '';

    const chosenId = state.answers[q.id] || '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn' + (chosenId === opt.id ? ' selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', chosenId === opt.id ? 'true' : 'false');
      btn.dataset.optId = opt.id;

      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = LETTERS[i];

      const txt = document.createElement('span');
      txt.className = 'option-text';
      renderFormattedText(txt, opt.text);

      btn.appendChild(letter);
      btn.appendChild(txt);

      btn.addEventListener('click', () => selectOption(q.id, opt.id));
      list.appendChild(btn);
    });

    $('btn-prev').disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === state.questions.length - 1;
    $('btn-next-label').textContent = isLast ? 'Завершити' : 'Далі';

    renderNavGrid();
    updateCounters();
  }

  function selectOption(questionId, optionId) {
    state.answers[questionId] = optionId;
    state.skipped.delete(questionId);

    document.querySelectorAll('#options-list .option-btn').forEach((btn) => {
      const active = btn.dataset.optId === optionId;
      btn.classList.toggle('selected', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    renderNavGrid();
    updateCounters();
  }

  function renderNavGrid() {
    const grid = $('question-grid');
    grid.textContent = '';

    state.questions.forEach((q, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'q-tile';
      tile.textContent = String(idx + 1);
      tile.setAttribute('aria-label', `Питання ${idx + 1}`);

      if (state.answers[q.id]) {
        tile.classList.add('answered');
      } else if (state.skipped.has(q.id)) {
        tile.classList.add('skipped');
      }
      if (idx === state.currentIndex) {
        tile.classList.add('current');
      }

      tile.addEventListener('click', () => {
        state.currentIndex = idx;
        renderQuestion();
        closeMobileNav();
      });

      grid.appendChild(tile);
    });
  }

  function updateCounters() {
    const answered = Object.keys(state.answers).length;
    const total = state.questions.length;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

    $('answered-chip').textContent = `${answered} / ${total} відповідей`;
    $('progress-bar-fill').style.width = `${pct}%`;
  }

  // --- Navigation ---
  function goNext() {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      openConfirmModal();
    }
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  }

  function skipCurrent() {
    const q = state.questions[state.currentIndex];
    if (q && !state.answers[q.id]) {
      state.skipped.add(q.id);
    }
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      // Jump to first unanswered if possible
      const firstUnanswered = state.questions.findIndex((item) => !state.answers[item.id]);
      if (firstUnanswered !== -1 && firstUnanswered !== state.currentIndex) {
        state.currentIndex = firstUnanswered;
        renderQuestion();
      } else {
        openConfirmModal();
      }
    }
  }

  function openMobileNav() {
    $('nav-panel').classList.add('open');
    $('nav-backdrop').hidden = false;
    $('btn-toggle-nav').setAttribute('aria-expanded', 'true');
  }

  function closeMobileNav() {
    $('nav-panel').classList.remove('open');
    $('nav-backdrop').hidden = true;
    $('btn-toggle-nav').setAttribute('aria-expanded', 'false');
  }

  // --- Confirm Finish Modal ---
  function openConfirmModal() {
    const answered = Object.keys(state.answers).length;
    const remaining = state.questions.length - answered;
    if (remaining > 0) {
      $('confirm-text').textContent =
        `Ви відповіли на ${answered} із ${state.questions.length} запитань. Без відповіді залишилося: ${remaining}. Після підтвердження відповіді будуть надіслані викладачу.`;
    } else {
      $('confirm-text').textContent =
        `Ви відповіли на всі ${state.questions.length} запитань. Готові надіслати роботу на перевірку?`;
    }
    $('confirm-modal').hidden = false;
  }

  function closeConfirmModal() {
    $('confirm-modal').hidden = true;
  }

  // --- Submission ---
  async function submitExam(autoSubmitted) {
    if (state.submitting) return;
    state.submitting = true;
    state.autoSubmitted = Boolean(autoSubmitted);

    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    closeConfirmModal();
    closeMobileNav();

    const elapsedSeconds = Math.min(
      CONFIG.TIME_LIMIT_SECONDS,
      Math.max(1, Math.round((Date.now() - state.startedAtMs) / 1000))
    );

    const payload = {
      studentName: state.studentName,
      recordBook: state.recordBook,
      questionIds: state.questions.map((q) => q.id),
      answers: state.answers,
      elapsedSeconds: elapsedSeconds,
      autoSubmitted: state.autoSubmitted
    };
    state.lastPayload = payload;

    showScreen('screen-submitting');
    await sendPayload(payload);
  }

  async function sendPayload(payload) {
    const endpoint = (CONFIG.APPS_SCRIPT_URL || '').trim();
    const answeredCount = Object.keys(payload.answers).length;
    const totalQuestions = payload.questionIds.length;

    // Preview mode when backend URL is not yet configured
    if (!endpoint) {
      renderResultScreen({
        score: null,
        ects: '—',
        ectsLabel: 'Очікує підключення сервера',
        answeredCount: answeredCount,
        totalQuestions: totalQuestions,
        elapsedSeconds: payload.elapsedSeconds,
        submittedAt: new Date().toLocaleString('uk-UA'),
        bannerType: 'notice-info',
        bannerText:
          'Сервер перевірки (Google Apps Script) ще не налаштовано у js/config.js, тому бал не обчислювався і лист не надсилався. Після вставки APPS_SCRIPT_URL перевірка та відправка на v.oleksiuk@chdtu.edu.ua працюватимуть автоматично.',
        showRetry: false,
        autoSubmitted: payload.autoSubmitted
      });
      state.submitting = false;
      return;
    }

    try {
      // text/plain avoids CORS preflight OPTIONS requests on Google Apps Script
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!data || !data.ok) {
        throw new Error((data && data.error) || 'Некоректна відповідь сервера.');
      }

      try {
        localStorage.setItem(
          STORAGE_DONE_KEY,
          JSON.stringify({
            studentName: payload.studentName,
            score: data.score,
            ects: data.ects,
            date: data.submittedAt
          })
        );
      } catch (_) {
        // Ignore storage errors
      }

      renderResultScreen({
        score: data.score,
        ects: data.ects,
        ectsLabel: data.ectsLabel,
        answeredCount: data.answeredCount,
        totalQuestions: data.totalQuestions,
        elapsedSeconds: data.elapsedSeconds,
        submittedAt: data.submittedAt,
        bannerType: data.emailSent ? 'notice-success' : 'notice-warning',
        bannerText: data.emailSent
          ? `Результат успішно надіслано на пошту викладача (${CONFIG.TEACHER_EMAIL}).`
          : 'Бал підраховано та збережено, але виникла помилка під час надсилання email. Зробіть скріншот цієї сторінки для викладача.',
        showRetry: false,
        autoSubmitted: payload.autoSubmitted
      });
    } catch (err) {
      renderResultScreen({
        score: null,
        ects: '!',
        ectsLabel: 'Помилка мережі',
        answeredCount: answeredCount,
        totalQuestions: totalQuestions,
        elapsedSeconds: payload.elapsedSeconds,
        submittedAt: new Date().toLocaleString('uk-UA'),
        bannerType: 'notice-danger',
        bannerText: `Не вдалося надіслати відповіді: ${err.message}. Перевірте з’єднання з інтернетом і натисніть кнопку нижче.`,
        showRetry: true,
        autoSubmitted: payload.autoSubmitted
      });
    } finally {
      state.submitting = false;
    }
  }

  function renderResultScreen(info) {
    $('result-status-badge').textContent = info.autoSubmitted
      ? 'Час вичерпано — іспит завершено'
      : 'Іспит завершено';
    $('result-student-name').textContent = state.studentName;
    $('result-record-book').textContent = state.recordBook
      ? `№ заліковки: ${state.recordBook}`
      : '№ заліковки: не вказано';

    $('result-score').textContent = info.score === null ? '—' : String(info.score);
    $('result-ects').textContent = info.ects || '—';
    $('result-ects-label').textContent = info.ectsLabel || '';
    $('result-answered').textContent = `${info.answeredCount} / ${info.totalQuestions}`;
    $('result-time').textContent = formatDuration(info.elapsedSeconds);
    $('result-date').textContent = info.submittedAt || '—';

    const banner = $('delivery-banner');
    banner.className = 'notice-banner ' + info.bannerType;
    banner.textContent = info.bannerText;

    $('retry-wrap').hidden = !info.showRetry;
    showScreen('screen-result');
  }

  // --- Wire Events ---
  function bindEvents() {
    $('btn-prev').addEventListener('click', goPrev);
    $('btn-next').addEventListener('click', goNext);
    $('btn-skip').addEventListener('click', skipCurrent);

    $('btn-toggle-nav').addEventListener('click', openMobileNav);
    $('btn-close-nav').addEventListener('click', closeMobileNav);
    $('nav-backdrop').addEventListener('click', closeMobileNav);

    $('btn-finish-top').addEventListener('click', openConfirmModal);
    $('btn-finish-side').addEventListener('click', openConfirmModal);
    $('btn-cancel-finish').addEventListener('click', closeConfirmModal);
    $('btn-confirm-finish').addEventListener('click', () => submitExam(false));

    $('btn-retry-submit').addEventListener('click', async () => {
      if (!state.lastPayload) return;
      showScreen('screen-submitting');
      await sendPayload(state.lastPayload);
    });

    // Keyboard shortcuts on desktop (1-4 select option, arrows navigate)
    document.addEventListener('keydown', (e) => {
      if (!$('screen-exam').classList.contains('active')) return;
      if (!$('confirm-modal').hidden) {
        if (e.key === 'Escape') closeConfirmModal();
        return;
      }
      const q = state.questions[state.currentIndex];
      if (!q) return;

      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.options[idx]) selectOption(q.id, q.options[idx].id);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    });

    // Warn before accidental reload during active exam
    window.addEventListener('beforeunload', (e) => {
      if ($('screen-exam').classList.contains('active') && !state.submitting) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }

  initStartScreen();
  bindEvents();
})();
