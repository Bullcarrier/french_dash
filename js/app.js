/* ═══════════════════════════════════════════════════════════
   Grammaire Française – Application Core
   ═══════════════════════════════════════════════════════════ */

const App = (() => {

  // ─── STORAGE KEY ──────────────────────────────────────────
  const STORE = 'fr_practice_v1';

  // ─── DEFAULT STATE ────────────────────────────────────────
  const ALL_TENSES = ['présent','imparfait','passé_composé','futur','conditionnel','subjonctif','impératif'];

  const defaultState = () => ({
    streak: 0,
    bestStreak: 0,
    lastActiveDate: null,
    goalMinutes: 10,
    dark: false,
    ignoreAccents: true,
    sound: false,
    difficulty: 'medium',
    focusTag: 'all',
    selectedTenses: [...ALL_TENSES],   // multi-select; all on by default
    sessionMinutes: 0,
    dailyLog: {},        // { "YYYY-MM-DD": { score, correct, wrong, minutes } }
    tenseStats: {},      // { tense: { correct, wrong } }
    verbStats: {},       // { verb: { correct, wrong } }
    grammarStats: {},    // { exerciseId: { correct, wrong } }
  });

  // ─── LOAD / SAVE STATE ────────────────────────────────────
  let state = {};
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE);
      state = raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
      // Migrate old single-tense state → multi-select array
      if (state.focusTense !== undefined) {
        if (state.focusTense === 'all' || !state.focusTense) {
          state.selectedTenses = [...ALL_TENSES];
        } else {
          state.selectedTenses = [state.focusTense];
        }
        delete state.focusTense;
      }
      // Ensure array is valid
      if (!Array.isArray(state.selectedTenses) || state.selectedTenses.length === 0) {
        state.selectedTenses = [...ALL_TENSES];
      }
    } catch { state = defaultState(); }
  }
  function saveState() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); }
    catch { /* quota exceeded – silent */ }
  }

  // ─── SESSION STATE (not persisted between page loads) ─────
  let session = {
    mode: null,
    queue: [],
    index: 0,
    correct: 0,
    wrong: 0,
    startTime: null,
    timerInterval: null,
    goalReached: false,
  };

  let currentExercise = null;
  let flashCardFlipped = false;

  // ─── DATE HELPERS ─────────────────────────────────────────
  const today = () => new Date().toISOString().slice(0, 10);
  function todayLog() {
    const d = today();
    if (!state.dailyLog[d]) state.dailyLog[d] = { score: 0, correct: 0, wrong: 0, minutes: 0 };
    return state.dailyLog[d];
  }

  // ─── STREAK MANAGEMENT ────────────────────────────────────
  function updateStreak() {
    const d = today();
    if (state.lastActiveDate === d) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().slice(0, 10);

    if (state.lastActiveDate === yStr) {
      state.streak++;
    } else if (state.lastActiveDate !== d) {
      state.streak = 1;
    }
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    state.lastActiveDate = d;
    saveState();
  }

  // ─── ACCENT NORMALIZATION ─────────────────────────────────
  function normalize(s) {
    if (!s) return '';
    const r = s.trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['']/g, "'")
      .replace(/\s+/g, ' ');
    return r;
  }

  function compareAnswer(answer, correct) {
    if (!answer || !correct) return false;
    // Always do exact (case-insensitive, trimmed) first
    if (answer.trim().toLowerCase() === correct.trim().toLowerCase()) return true;
    // Accent-insensitive option
    if (state.ignoreAccents) return normalize(answer) === normalize(correct);
    return false;
  }

  // ─── RANDOM HELPERS ───────────────────────────────────────
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ─── TENSE FILTERING ─────────────────────────────────────
  // Difficulty acts as an upper-bound cap; user's toggle selection takes priority
  const TENSES_EASY   = new Set(['présent', 'imparfait', 'passé_composé', 'futur']);
  const TENSES_MEDIUM = new Set(['présent', 'imparfait', 'passé_composé', 'futur', 'conditionnel']);
  const TENSES_HARD   = new Set(ALL_TENSES);

  function difficultyAllowed() {
    switch (state.difficulty) {
      case 'easy':  return TENSES_EASY;
      case 'hard':  return TENSES_HARD;
      default:      return TENSES_MEDIUM;
    }
  }

  function allowedTenses() {
    const cap = difficultyAllowed();
    const selected = (state.selectedTenses || ALL_TENSES).filter(t => cap.has(t));
    return selected.length > 0 ? selected : [...cap];
  }

  // ─── BUILD EXERCISE QUEUE ─────────────────────────────────
  function buildConjugationQueue(size = 15) {
    const verbNames = Object.keys(DB.verbs).filter(v => {
      const verb = DB.verbs[v];
      if (verb.impersonal) return false;
      if (state.focusTag === 'all') return true;
      return verb.tags && verb.tags.includes(state.focusTag);
    });

    if (verbNames.length === 0) return buildConjugationQueue_fallback(size);

    const tenses = allowedTenses();
    const items = [];

    for (let i = 0; i < size * 3; i++) {
      const verbName = pick(verbNames);
      const verb = DB.verbs[verbName];
      const tense = pick(tenses);
      if (!verb.tenses[tense]) continue;

      // Pick a random person (skip null entries)
      const validPersons = DB.persons.filter(p => verb.tenses[tense][p.index] !== null);
      if (validPersons.length === 0) continue;
      const person = pick(validPersons);
      const answer = verb.tenses[tense][person.index];
      if (!answer) continue;

      items.push({
        type: 'conjugation',
        verbName,
        tense,
        person,
        answer,
        verb,
      });
    }
    return shuffle(items).slice(0, size);
  }

  function buildConjugationQueue_fallback(size) {
    state.focusTag = 'all';
    return buildConjugationQueue(size);
  }

  function buildMCQueue(size = 15) {
    const items = [];

    // Mix: grammar exercises + conjugation MC
    const grammar = shuffle([...DB.grammarExercises]).slice(0, Math.ceil(size / 2));
    grammar.forEach(ex => items.push({ type: 'grammar_mc', ex }));

    // Fill rest with conjugation-based MC
    const verbNames = Object.keys(DB.verbs).filter(v => !DB.verbs[v].impersonal);
    const tenses = allowedTenses();

    for (let i = items.length; i < size * 2; i++) {
      const verbName = pick(verbNames);
      const verb = DB.verbs[verbName];
      const tense = pick(tenses);
      if (!verb.tenses[tense]) continue;

      const validPersons = DB.persons.filter(p => verb.tenses[tense][p.index] !== null);
      if (validPersons.length === 0) continue;
      const person = pick(validPersons);
      const correctAnswer = verb.tenses[tense][person.index];
      if (!correctAnswer) continue;

      // Build 3 wrong choices from same or different verbs / same tense
      const wrongs = buildWrongChoices(correctAnswer, verbName, tense, person.index, 3);
      if (wrongs.length < 3) continue;

      const choices = shuffle([correctAnswer, ...wrongs]);
      const correctIdx = choices.indexOf(correctAnswer);

      items.push({
        type: 'conjugation_mc',
        verbName, tense, person, correctAnswer,
        choices, correctIdx,
      });
    }

    return shuffle(items).slice(0, size);
  }

  function buildWrongChoices(correct, verbName, tense, personIdx, count) {
    const pool = new Set();
    const verbNames = Object.keys(DB.verbs);

    // Same verb, other persons
    const sameVerbTense = DB.verbs[verbName].tenses[tense];
    if (sameVerbTense) {
      sameVerbTense.forEach((f, i) => {
        if (f && f !== correct && i !== personIdx) pool.add(f);
      });
    }

    // Other verbs, same tense + person
    for (const v of verbNames) {
      if (v === verbName) continue;
      const vTense = DB.verbs[v].tenses[tense];
      if (!vTense) continue;
      const f = vTense[personIdx];
      if (f && f !== correct) pool.add(f);
    }

    return shuffle([...pool]).slice(0, count);
  }

  function buildSentenceQueue(size = 10) {
    return shuffle([...DB.sentenceExercises]).slice(0, size);
  }

  function buildFlashQueue() {
    // All flashcard sets, shuffled cards
    const cards = [];
    DB.flashcardSets.forEach(set => {
      set.cards.forEach(card => {
        cards.push({ type: 'flash', setTitle: set.title, card });
      });
    });

    // Also add "conjugation table" cards for verbs user gets wrong
    const weakVerbs = getWeakVerbs(5);
    weakVerbs.forEach(verbName => {
      const verb = DB.verbs[verbName];
      if (!verb) return;
      allowedTenses().forEach(tense => {
        if (!verb.tenses[tense]) return;
        const lines = DB.persons
          .map(p => `${p.label.padEnd(10)} ${verb.tenses[tense][p.index] || '–'}`)
          .join('\n');
        cards.push({
          type: 'flash',
          setTitle: `Conjugaison – ${verbName}`,
          card: {
            front: `${verbName}\n${DB.tenseLabels[tense]?.label || tense}`,
            back: lines
          }
        });
      });
    });

    return shuffle(cards);
  }

  // ─── WEAK SPOTS ───────────────────────────────────────────
  function getWeakVerbs(limit = 10) {
    return Object.entries(state.verbStats)
      .filter(([, s]) => (s.correct + s.wrong) >= 3)
      .sort(([, a], [, b]) => {
        const ra = a.correct / (a.correct + a.wrong);
        const rb = b.correct / (b.correct + b.wrong);
        return ra - rb;
      })
      .map(([v]) => v)
      .slice(0, limit);
  }

  function getWeakTenses() {
    return Object.entries(state.tenseStats).map(([tense, s]) => ({
      tense,
      pct: s.correct + s.wrong > 0 ? Math.round(s.correct / (s.correct + s.wrong) * 100) : null,
      total: s.correct + s.wrong
    })).filter(x => x.pct !== null).sort((a, b) => a.pct - b.pct);
  }

  // ─── SCORE ────────────────────────────────────────────────
  function recordResult(isCorrect, verbName = null, tense = null, exerciseId = null) {
    const log = todayLog();
    if (isCorrect) {
      log.correct++;
      log.score += 10;
      session.correct++;
    } else {
      log.wrong++;
      log.score = Math.max(0, log.score - 2);
      session.wrong++;
    }

    if (verbName) {
      if (!state.verbStats[verbName]) state.verbStats[verbName] = { correct: 0, wrong: 0 };
      state.verbStats[verbName][isCorrect ? 'correct' : 'wrong']++;
    }
    if (tense) {
      if (!state.tenseStats[tense]) state.tenseStats[tense] = { correct: 0, wrong: 0 };
      state.tenseStats[tense][isCorrect ? 'correct' : 'wrong']++;
    }
    if (exerciseId) {
      if (!state.grammarStats[exerciseId]) state.grammarStats[exerciseId] = { correct: 0, wrong: 0 };
      state.grammarStats[exerciseId][isCorrect ? 'correct' : 'wrong']++;
    }

    saveState();
    updateHomeStats();
  }

  // ─── TIMER ────────────────────────────────────────────────
  function startTimer() {
    if (session.timerInterval) return;
    session.startTime = Date.now();

    session.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - session.startTime) / 1000);
      const mins = Math.floor(elapsed / 60);
      const secs = elapsed % 60;
      el('timer-display').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

      // Update daily minutes
      const todayMinutes = elapsed / 60;
      todayLog().minutes = todayMinutes;
      saveState();

      // Update progress bar
      const goalSecs = state.goalMinutes * 60;
      const pct = Math.min(100, (elapsed / goalSecs) * 100);
      el('session-progress-bar').style.width = pct + '%';
      el('session-goal-label').textContent = `${mins} / ${state.goalMinutes} min`;
      el('timer-pill').classList.toggle('active', elapsed > 0);

      // Ring on home
      updateRing(pct);

      // Goal reached toast
      if (elapsed >= goalSecs && !session.goalReached) {
        session.goalReached = true;
        updateStreak();
        showToast('🎉 Objectif atteint ! Bonne continuation !');
      }
    }, 1000);
  }

  function stopTimer() {
    clearInterval(session.timerInterval);
    session.timerInterval = null;
  }

  function updateRing(pct) {
    const circumference = 213.6;
    const offset = circumference - (pct / 100) * circumference;
    const ring = el('ring-fill');
    if (ring) ring.style.strokeDashoffset = offset;
    const label = el('ring-percent');
    if (label) label.textContent = Math.round(pct) + '%';
  }

  // ─── SCREEN MANAGEMENT ───────────────────────────────────
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = el(`screen-${name}`);
    if (target) target.classList.add('active');

    // Update bottom nav
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const navBtn = el(`nav-${name}`);
    if (navBtn) navBtn.classList.add('active');

    // Screen-specific updates
    if (name === 'home') renderHome();
    if (name === 'stats') renderStats();
    if (name === 'settings') renderSettings();
  }

  // ─── HOME RENDER ─────────────────────────────────────────
  function renderHome() {
    const d = new Date();
    const days = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
    const months = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
    const hour = d.getHours();
    const greeting = hour < 12 ? 'Bonjour !' : hour < 18 ? 'Bonsoir !' : 'Bonsoir !';

    el('hero-greeting').textContent = greeting;
    el('hero-date').textContent = `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    el('streak-count').textContent = state.streak;
    el('stat-streak-home').textContent = state.streak;

    const log = todayLog();
    el('stat-score').textContent = log.score;
    el('stat-correct').textContent = log.correct;
    el('stat-wrong').textContent = log.wrong;

    // Timer ring
    const elapsed = session.startTime ? (Date.now() - session.startTime) / 1000 : (log.minutes * 60);
    const pct = Math.min(100, (elapsed / (state.goalMinutes * 60)) * 100);
    updateRing(pct);

    // Weak spots
    const weak = getWeakVerbs(8);
    if (weak.length > 0) {
      el('weak-spots-section').classList.remove('hidden');
      el('weak-count').textContent = weak.length;
      el('weak-list').innerHTML = weak.map(v => {
        const s = state.verbStats[v];
        const pct = Math.round(s.correct / (s.correct + s.wrong) * 100);
        return `<div class="weak-tag">${v} <span class="weak-pct">${pct}%</span></div>`;
      }).join('');
    } else {
      el('weak-spots-section').classList.add('hidden');
    }
  }

  // ─── STATS RENDER ─────────────────────────────────────────
  function renderStats() {
    el('streak-display').textContent = `${state.streak} jour(s)`;
    el('best-streak-display').textContent = `${state.bestStreak} jour(s)`;

    renderWeekCalendar();
    renderScoreChart();
    renderTenseAccuracy();
    renderWeakVerbsList();
  }

  function renderWeekCalendar() {
    const cal = el('week-calendar');
    const dayNames = ['Lu','Ma','Me','Je','Ve','Sa','Di'];
    const t = today();
    cal.innerHTML = '';

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const log = state.dailyLog[key];
      const isToday = key === t;
      const done = log && log.minutes >= state.goalMinutes;
      const partial = log && log.minutes > 0 && log.minutes < state.goalMinutes;
      const dayIdx = (d.getDay() + 6) % 7; // Mon=0

      const div = document.createElement('div');
      div.className = 'cal-day';
      const dot = document.createElement('div');
      dot.className = 'cal-dot' + (done ? ' done' : partial ? ' partial' : '') + (isToday ? ' today' : '');
      dot.textContent = done ? '✓' : (log && log.correct > 0 ? log.correct : '');
      div.innerHTML = `<span class="cal-day-name">${dayNames[dayIdx]}</span>`;
      div.appendChild(dot);
      cal.appendChild(div);
    }
  }

  function renderScoreChart() {
    const canvas = el('score-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const log = state.dailyLog[key];
      days.push({ key, score: log ? log.score : 0, label: d.getDate().toString() });
    }

    const maxScore = Math.max(...days.map(d => d.score), 100);
    const pad = { t: 16, r: 16, b: 32, l: 40 };
    const chartW = W - pad.l - pad.r;
    const chartH = H - pad.t - pad.b;
    const barW = (chartW / days.length) * 0.55;
    const gap  = chartW / days.length;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? '#2E3347' : '#E0E4EF';
    const textColor = isDark ? '#9CA3AF' : '#6B7280';
    const barColor  = '#0055A4';
    const zeroColor = isDark ? '#374151' : '#E0E4EF';

    // Grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    [0, 0.25, 0.5, 0.75, 1].forEach(frac => {
      const y = pad.t + chartH * (1 - frac);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + chartW, y);
      ctx.stroke();
      if (frac > 0) {
        ctx.fillStyle = textColor;
        ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(Math.round(maxScore * frac), pad.l - 4, y + 4);
      }
    });

    // Bars
    days.forEach((d, i) => {
      const x = pad.l + i * gap + (gap - barW) / 2;
      const h = d.score > 0 ? Math.max(3, (d.score / maxScore) * chartH) : 2;
      const y = pad.t + chartH - h;

      const gradient = ctx.createLinearGradient(0, y, 0, pad.t + chartH);
      gradient.addColorStop(0, '#0055A4');
      gradient.addColorStop(1, '#4DA1FF');

      ctx.fillStyle = d.score > 0 ? gradient : zeroColor;
      ctx.beginPath();
      const r = 4;
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + barW - r, y);
      ctx.arcTo(x + barW, y, x + barW, y + r, r);
      ctx.lineTo(x + barW, y + h);
      ctx.lineTo(x, y + h);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();
      ctx.fill();

      // Label
      ctx.fillStyle = textColor;
      ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(d.label, x + barW / 2, pad.t + chartH + 14);
    });
  }

  function renderTenseAccuracy() {
    const list = el('tense-accuracy-list');
    const tenses = Object.keys(DB.tenseLabels);
    list.innerHTML = tenses.map(tense => {
      const s = state.tenseStats[tense] || { correct: 0, wrong: 0 };
      const total = s.correct + s.wrong;
      const pct = total > 0 ? Math.round(s.correct / total * 100) : null;
      const color = pct === null ? '#9CA3AF' : pct >= 80 ? '#2E7D32' : pct >= 60 ? '#E65100' : '#EF4135';
      const meta = DB.tenseLabels[tense];
      return `<div class="accuracy-row">
        <span class="acc-label">${meta.short}</span>
        <div class="acc-track">
          <div class="acc-fill" style="width:${pct ?? 0}%;background:${color}"></div>
        </div>
        <span class="acc-pct" style="color:${color}">${pct !== null ? pct + '%' : '–'}</span>
      </div>`;
    }).join('');
  }

  function renderWeakVerbsList() {
    const weak = getWeakVerbs(20);
    const list = el('weak-verbs-list');
    if (weak.length === 0) {
      list.innerHTML = '<span style="color:var(--text-muted);font-size:.85rem">Pas encore assez de données.</span>';
    } else {
      list.innerHTML = weak.map(v => `<span class="wv-chip">${v}</span>`).join('');
    }
  }

  // ─── SETTINGS RENDER ──────────────────────────────────────
  function renderSettings() {
    el('db-verb-count').textContent = DB.meta.verbCount;
    const goalSlider = el('goal-slider');
    goalSlider.value = state.goalMinutes;
    el('goal-value').textContent = state.goalMinutes + ' min';

    // Difficulty radios
    document.querySelectorAll('[name="difficulty"]').forEach(r => {
      r.checked = r.value === state.difficulty;
    });

    // Toggles
    setToggle('toggle-dark', state.dark);
    setToggle('toggle-accents', state.ignoreAccents);
    setToggle('toggle-sound', state.sound);
  }

  function setToggle(id, val) {
    const t = el(id);
    if (t) t.setAttribute('aria-checked', val ? 'true' : 'false');
  }

  // ─── START EXERCISE ───────────────────────────────────────
  function startExercise(mode) {
    session.mode  = mode;
    session.index = 0;
    session.correct = 0;
    session.wrong   = 0;

    switch (mode) {
      case 'conjugation':   session.queue = buildConjugationQueue(15); break;
      case 'multiple_choice': session.queue = buildMCQueue(15); break;
      case 'sentence':      session.queue = buildSentenceQueue(10); break;
      case 'flashcard':     session.queue = buildFlashQueue(); break;
    }

    if (session.queue.length === 0) {
      showToast('Aucun exercice disponible pour ce filtre.');
      return;
    }

    showScreen('exercise');
    startTimer();
    updateStreak();
    presentExercise();
  }

  // ─── PRESENT EXERCISE ────────────────────────────────────
  function presentExercise() {
    if (session.index >= session.queue.length) {
      endSession();
      return;
    }

    const item = session.queue[session.index];
    currentExercise = item;

    // Progress bar
    const pct = (session.index / session.queue.length) * 100;
    el('ex-progress-fill').style.width = pct + '%';
    el('ex-progress-text').textContent = `${session.index + 1} / ${session.queue.length}`;

    // Hide all panels
    ['ex-fill', 'ex-mc', 'ex-flash'].forEach(id => el(id).classList.add('hidden'));
    el('fill-feedback').classList.add('hidden');
    el('mc-feedback').classList.add('hidden');

    if (item.type === 'conjugation' || item.type === 'sentence') {
      presentFill(item);
    } else if (item.type === 'conjugation_mc' || item.type === 'grammar_mc') {
      presentMC(item);
    } else if (item.type === 'flash') {
      presentFlash(item);
    }
  }

  // ─── TIP PANEL ────────────────────────────────────────────
  const tipState = { fill: false, mc: false };

  function toggleTip(prefix) {
    tipState[prefix] = !tipState[prefix];
    const open = tipState[prefix];
    const btn   = el(`${prefix}-tip-btn`);
    const panel = el(`${prefix}-tip-panel`);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    panel.classList.toggle('open', open);
  }

  function closeTips() {
    ['fill', 'mc'].forEach(prefix => {
      tipState[prefix] = false;
      const btn   = el(`${prefix}-tip-btn`);
      const panel = el(`${prefix}-tip-panel`);
      if (btn)   btn.setAttribute('aria-expanded', 'false');
      if (panel) { panel.setAttribute('aria-hidden', 'true'); panel.classList.remove('open'); }
    });
  }

  function renderTip(prefix, tense, verbName) {
    const container = el(`${prefix}-tip-content`);
    if (!container) return;

    const tipData = tense ? DB.tenseTips[tense] : null;
    const verbData = verbName ? DB.verbs[verbName] : null;
    const persons  = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];

    let html = '';

    // ── Usage ──
    if (tipData) {
      html += `<div class="tip-section">
        <div class="tip-section-title">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Quand l'utiliser
        </div>
        <div class="tip-usage">${esc(tipData.usage)}</div>
      </div>`;

      // ── Trick ──
      html += `<div class="tip-section">
        <div class="tip-section-title">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          Truc mnémotechnique
        </div>
        <div class="tip-trick">${esc(tipData.trick)}</div>
      </div>`;

      // ── Formation ──
      if (tipData.formation && tipData.formation.length) {
        html += `<div class="tip-section">
          <div class="tip-section-title">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Formation
          </div>
          <div class="tip-formation">${esc(tipData.formation.join('\n'))}</div>
        </div>`;
      }

      // ── Endings table ──
      if (tipData.endings) {
        const rows = Object.entries(tipData.endings).map(([label, forms]) => {
          const cells = forms.map((f, i) => `<td class="tp-person">${persons[i]}</td><td class="tp-form">${esc(f || '–')}</td>`);
          return `<tr><td class="tip-person" colspan="2" style="font-weight:700;color:var(--blue);padding-top:5px">${esc(label)}</td></tr>` +
                 `<tr>${cells.slice(0,2).join('')}</tr>` +
                 `<tr>${cells.slice(2,4).join('')}</tr>` +
                 `<tr>${cells.slice(4,6).join('')}</tr>`;
        }).join('');
        html += `<div class="tip-section">
          <div class="tip-section-title">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
            Terminaisons
          </div>
          <table class="tip-conj-table">${rows}</table>
        </div>`;
      }

      // ── Mnemonic (passé composé) ──
      if (tipData.mnemonic) {
        html += `<div class="tip-section">
          <div class="tip-section-title">🏠 ${esc(tipData.mnemonic.title)}</div>
          <div class="tip-trick">${esc(tipData.mnemonic.text)}</div>
        </div>`;
      }

      // ── Examples ──
      if (tipData.examples && tipData.examples.length) {
        const exHtml = tipData.examples.map(e => `<div class="tip-example">${esc(e)}</div>`).join('');
        html += `<div class="tip-section">
          <div class="tip-section-title">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            Exemples
          </div>
          <div class="tip-examples">${exHtml}</div>
        </div>`;
      }
    }

    // ── Current verb conjugation table ──
    if (verbData && tense && verbData.tenses[tense]) {
      const forms = verbData.tenses[tense];
      const rows  = persons.map((p, i) => {
        const f = forms[i];
        return f ? `<tr><td class="tp-person">${esc(p)}</td><td class="tp-form">${esc(f)}</td></tr>` : '';
      }).join('');
      html += `<div class="tip-section">
        <div class="tip-section-title">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          Conjugaison complète — <em>${esc(verbName)}</em>
        </div>
        <table class="tip-conj-table">${rows}</table>
      </div>`;

      // Verb note (if any)
      if (verbData.note) {
        html += `<div class="tip-verb-note">⚠️ ${esc(verbData.note)}</div>`;
      }
    }

    if (!html) {
      html = '<div class="tip-usage">Pas d\'astuce disponible pour cet exercice.</div>';
    }

    container.innerHTML = html;
  }

  function esc(s) {
    if (!s && s !== 0) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/\n/g, '<br>');
  }

  // ─── FILL EXERCISE ────────────────────────────────────────
  function presentFill(item) {
    el('ex-fill').classList.remove('hidden');
    const input = el('fill-input');
    input.value = '';
    input.classList.remove('correct', 'wrong');
    input.disabled = false;

    // Show/hide tip wrap & populate tip content
    const tipWrap = el('fill-tip-wrap');

    if (item.type === 'conjugation') {
      const meta = DB.tenseLabels[item.tense];
      el('fill-tense-label').textContent = meta ? meta.label : item.tense;
      el('ex-type-label').textContent = 'Conjugaison';
      el('fill-question').textContent = `Conjuguez "${item.verbName}" au ${el('fill-tense-label').textContent} pour "${item.person.label}" :`;
      el('fill-hint').textContent = item.verb.meaning ? `(${item.verb.meaning})` : '';
      tipWrap.classList.remove('hidden');
      renderTip('fill', item.tense, item.verbName);

    } else {
      // Sentence exercise
      el('fill-tense-label').textContent = 'Phrase à compléter';
      el('ex-type-label').textContent = 'Contexte';
      el('fill-question').textContent = item.sentence;
      el('fill-hint').textContent = `Verbe : ${item.verb} — ${DB.tenseLabels[item.tense]?.label || item.tense}`;
      tipWrap.classList.remove('hidden');
      renderTip('fill', item.tense, item.verb);
    }

    // Collapse tip on new exercise
    closeTips();
    setTimeout(() => input.focus(), 100);
  }

  function submitFill() {
    if (!currentExercise || el('fill-feedback').classList.contains('hidden') === false) {
      nextExercise();
      return;
    }

    const input = el('fill-input');
    const userAnswer = input.value.trim();
    if (!userAnswer) { input.focus(); return; }

    const correct = currentExercise.answer;
    const isCorrect = compareAnswer(userAnswer, correct);

    input.disabled = true;
    input.classList.add(isCorrect ? 'correct' : 'wrong');

    el('fill-fb-icon').textContent = isCorrect ? '✅' : '❌';
    el('fill-fb-text').textContent = isCorrect ? 'Correct !' : `Réponse correcte : ${correct}`;
    el('fill-fb-text').className = 'feedback-text ' + (isCorrect ? 'correct-text' : 'wrong-text');
    el('fill-fb-explain').textContent = currentExercise.explanation ||
      (currentExercise.verb?.note ? `Note : ${currentExercise.verb.note}` : '');

    el('fill-feedback').classList.remove('hidden');

    // Record
    const verbName = currentExercise.verbName || currentExercise.verb || null;
    const tense    = currentExercise.tense || null;
    recordResult(isCorrect, verbName, tense);
  }

  // ─── MULTIPLE CHOICE ──────────────────────────────────────
  function presentMC(item) {
    el('ex-mc').classList.remove('hidden');
    el('ex-type-label').textContent = 'Choix Multiple';
    closeTips();

    if (item.type === 'grammar_mc') {
      el('mc-tense-label').textContent = formatCategory(item.ex.category);
      el('mc-question').textContent = item.ex.question;
      renderMCChoices(item.ex.choices, null);
      // For grammar MC, show tip based on category → tense mapping
      const catToTense = {
        imparfait_vs_pc: null, subjonctif: 'subjonctif',
        conditionnel: 'conditionnel', accord_participe: 'passé_composé',
      };
      const mappedTense = catToTense[item.ex.category] || null;
      renderTip('mc', mappedTense, null);
    } else {
      const meta = DB.tenseLabels[item.tense];
      el('mc-tense-label').textContent = meta ? meta.label : item.tense;
      el('mc-question').textContent = `Quelle est la forme correcte de "${item.verbName}" (${item.person.label}) ?`;
      renderMCChoices(item.choices, null);
      renderTip('mc', item.tense, item.verbName);
    }
  }

  function formatCategory(cat) {
    const map = {
      imparfait_vs_pc: 'Imparfait vs Passé Composé',
      subjonctif: 'Subjonctif',
      conditionnel: 'Conditionnel',
      accord_participe: 'Accord du Participe',
      pronoms_relatifs: 'Pronoms Relatifs',
    };
    return map[cat] || cat;
  }

  function renderMCChoices(choices, selectedIdx) {
    const container = el('mc-choices');
    container.innerHTML = choices.map((choice, i) => `
      <button class="mc-choice" onclick="App.selectMC(${i})" ${selectedIdx !== null ? 'disabled' : ''}>
        ${choice}
        <span class="mc-choice-icon"></span>
      </button>
    `).join('');
  }

  function selectMC(idx) {
    if (!currentExercise) return;
    const item = currentExercise;
    const correctIdx = item.type === 'grammar_mc' ? item.ex.answer : item.correctIdx;
    const isCorrect = idx === correctIdx;

    // Highlight choices
    const btns = el('mc-choices').querySelectorAll('.mc-choice');
    btns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === idx && isCorrect)        btn.classList.add('selected-correct');
      else if (i === idx && !isCorrect)  btn.classList.add('selected-wrong');
      else if (i === correctIdx)         btn.classList.add('show-correct');

      if (i === idx)        btn.querySelector('.mc-choice-icon').textContent = isCorrect ? '✓' : '✗';
      if (i === correctIdx && !isCorrect) btn.querySelector('.mc-choice-icon').textContent = '✓';
    });

    const explanation = item.type === 'grammar_mc' ? item.ex.explanation : '';

    el('mc-fb-icon').textContent = isCorrect ? '✅' : '❌';
    el('mc-fb-text').textContent = isCorrect ? 'Correct !' : `La bonne réponse : ${
      item.type === 'grammar_mc' ? item.ex.choices[correctIdx] : item.correctAnswer
    }`;
    el('mc-fb-text').className = 'feedback-text ' + (isCorrect ? 'correct-text' : 'wrong-text');
    el('mc-fb-explain').textContent = explanation;
    el('mc-feedback').classList.remove('hidden');

    const verbName = item.verbName || null;
    const tense    = item.tense    || null;
    const exId     = item.type === 'grammar_mc' ? item.ex.id : null;
    recordResult(isCorrect, verbName, tense, exId);
  }

  // ─── FLASHCARD ────────────────────────────────────────────
  function presentFlash(item) {
    el('ex-flash').classList.remove('hidden');
    el('ex-type-label').textContent = 'Cartes Mémoire';
    el('flash-actions').classList.add('hidden');
    flashCardFlipped = false;

    const card = el('flash-card');
    card.classList.remove('flipped');
    el('flash-set-name').textContent = item.setTitle;
    el('flash-front-text').textContent = item.card.front;
    el('flash-back-text').textContent = item.card.back;
  }

  function flipCard() {
    const card = el('flash-card');
    flashCardFlipped = !flashCardFlipped;
    card.classList.toggle('flipped', flashCardFlipped);
    if (flashCardFlipped) {
      el('flash-actions').classList.remove('hidden');
    }
  }

  function rateCard(known) {
    recordResult(known);
    nextExercise();
  }

  // ─── NEXT EXERCISE ────────────────────────────────────────
  function nextExercise() {
    session.index++;
    el('fill-feedback').classList.add('hidden');
    el('mc-feedback').classList.add('hidden');
    presentExercise();
  }

  // ─── END SESSION ─────────────────────────────────────────
  function endSession() {
    const total = session.correct + session.wrong;
    const pct = total > 0 ? Math.round(session.correct / total * 100) : 0;
    showToast(`Session terminée ! ${session.correct}/${total} correct (${pct}%)`);
    showScreen('home');
  }

  // ─── SETTINGS ACTIONS ────────────────────────────────────
  function setFocus(tag, btn) {
    state.focusTag = tag;
    saveState();
    document.querySelectorAll('[data-focus]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function setTense(tense) {
    const idx = state.selectedTenses.indexOf(tense);
    if (idx === -1) {
      state.selectedTenses.push(tense);
    } else {
      // Never deselect the last remaining tense
      if (state.selectedTenses.length <= 1) {
        showToast('Au moins un temps doit rester sélectionné.');
        return;
      }
      state.selectedTenses.splice(idx, 1);
    }
    saveState();
    syncTenseToggles();
  }

  function setAllTenses(selectAll) {
    state.selectedTenses = selectAll ? [...ALL_TENSES] : [state.selectedTenses[0] || 'présent'];
    saveState();
    syncTenseToggles();
    showToast(selectAll ? 'Tous les temps sélectionnés.' : 'Tous les temps désélectionnés (sauf présent).');
  }

  function syncTenseToggles() {
    const cap = difficultyAllowed();
    document.querySelectorAll('.tense-toggle-btn').forEach(btn => {
      const t = btn.dataset.tense;
      const active = state.selectedTenses.includes(t);
      const locked = !cap.has(t);
      btn.classList.toggle('active', active);
      btn.classList.toggle('locked', locked);
      btn.disabled = locked;
      btn.title = locked ? `Non disponible en difficulté "${state.difficulty}"` : '';
    });
    // Update count badge
    const countEl = el('tense-count-badge');
    if (countEl) {
      const visibleSelected = state.selectedTenses.filter(t => cap.has(t)).length;
      const total = cap.size;
      countEl.textContent = `${visibleSelected} / ${total}`;
      countEl.className = 'tense-count-badge' + (visibleSelected === total ? ' all' : visibleSelected === 1 ? ' one' : '');
    }
  }

  function updateGoal(val) {
    state.goalMinutes = parseInt(val);
    el('goal-value').textContent = val + ' min';
    saveState();
  }

  function setDifficulty(val) {
    state.difficulty = val;
    saveState();
    syncTenseToggles();
    showToast(`Difficulté : ${val}`);
  }

  function toggleDark(btn) {
    state.dark = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', state.dark ? 'true' : 'false');
    document.documentElement.setAttribute('data-theme', state.dark ? 'dark' : '');
    saveState();
    // Redraw chart if on stats
    if (el('screen-stats').classList.contains('active')) renderScoreChart();
  }

  function toggleAccents(btn) {
    state.ignoreAccents = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', state.ignoreAccents ? 'true' : 'false');
    saveState();
    showToast(`Accents : ${state.ignoreAccents ? 'ignorés' : 'requis'}`);
  }

  function toggleSound(btn) {
    state.sound = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', state.sound ? 'true' : 'false');
    saveState();
  }

  // ─── RESET ───────────────────────────────────────────────
  function confirmReset() {
    el('modal-title').textContent = 'Réinitialiser les données';
    el('modal-body').textContent = 'Cela effacera toutes vos statistiques, votre série et vos progrès. Cette action est irréversible.';
    el('modal-overlay').classList.remove('hidden');
    el('modal-confirm-btn').onclick = () => {
      localStorage.removeItem(STORE);
      loadState();
      closeModal();
      showToast('Données réinitialisées.');
      renderHome();
    };
  }

  function closeModal() {
    el('modal-overlay').classList.add('hidden');
  }

  // ─── TOAST ───────────────────────────────────────────────
  let toastTimer;
  function showToast(msg, dur = 3000) {
    const t = el('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), dur);
  }

  // ─── HOME STATS UPDATE ────────────────────────────────────
  function updateHomeStats() {
    if (!el('screen-home').classList.contains('active')) return;
    const log = todayLog();
    el('stat-score').textContent = log.score;
    el('stat-correct').textContent = log.correct;
    el('stat-wrong').textContent = log.wrong;
  }

  // ─── UTILITY ─────────────────────────────────────────────
  function el(id) { return document.getElementById(id); }

  // ─── INIT ─────────────────────────────────────────────────
  function init() {
    loadState();

    // Apply dark mode
    if (state.dark) document.documentElement.setAttribute('data-theme', 'dark');

    // Restore focus chips
    document.querySelectorAll('[data-focus]').forEach(b => {
      b.classList.toggle('active', b.dataset.focus === state.focusTag);
    });
    syncTenseToggles();

    // Check streak
    const d = today();
    if (state.lastActiveDate && state.lastActiveDate !== d) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = yesterday.toISOString().slice(0, 10);
      if (state.lastActiveDate !== yStr) {
        // Streak broken
        if (state.streak > 0) showToast('Votre série a été interrompue. Recommencez aujourd\'hui !');
      }
    }

    renderHome();
    showScreen('home');
  }

  // ─── PUBLIC API ───────────────────────────────────────────
  return {
    init,
    showScreen,
    startExercise,
    submitFill,
    selectMC,
    flipCard,
    rateCard,
    nextExercise,
    setFocus,
    setTense,
    setAllTenses,
    updateGoal,
    setDifficulty,
    toggleDark,
    toggleAccents,
    toggleSound,
    confirmReset,
    closeModal,
    showToast,
    toggleTip,
  };

})();

// ─── BOOT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', App.init);

// Handle iOS "Add to Home Screen" caching via Service Worker (optional future step)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {/* sw optional */});
}
