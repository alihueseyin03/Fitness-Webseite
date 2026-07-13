'use strict';

const APP_VERSION = 1;
const STORAGE_KEY = 'hajar-training-state-v1';

const phases = [
  { key: 'calibration', weeks: [1, 2], label: 'Kalibrierung', detail: 'RIR 3, erste zwei Hauptübungen mit je einem Satz weniger.' },
  { key: 'build1', weeks: [3, 4, 5, 6], label: 'Aufbau I', detail: 'Volle Satzanzahl, RIR meist 2, langsam steigern.' },
  { key: 'deload', weeks: [7], label: 'Deload', detail: '40–50 % weniger Sätze, RIR 4, kein ROM-Test.' },
  { key: 'build2', weeks: [8, 9, 10, 11], label: 'Aufbau II', detail: 'Doppelte Progression, Knieübungen überwiegend RIR 2.' },
  { key: 'consolidation', weeks: [12], label: 'Konsolidierung', detail: '20–30 % weniger Volumen, keine Maximaltests.' }
];

const workouts = {
  torsoA: {
    id: 'torsoA', day: 'Montag', title: 'Torso A', focus: 'Zugkraft + kontrolliertes Drücken', duration: '65–80 Min.',
    exercises: [
      ex('tbar-row', 'Chest-Supported T-Bar Row', 3, 6, 8, 2, 180, 'Brust fest am Polster; erst Schulterblatt setzen, dann Ellbogen ziehen. Kein Hochreißen.', 'upper', { increment: 2.5 }),
      ex('lat-pulldown-neutral', 'Neutral-Grip Lat Pulldown', 3, 8, 10, 2, 150, 'Zur oberen Brust; Rippen kontrolliert, kein starkes Zurücklehnen.', 'upper', { increment: 2.5 }),
      ex('low-incline-db-press', 'Low-Incline Dumbbell Press (15–25°)', 3, 6, 10, 2, 150, 'Schulterblätter stabil; vor starkem Schultervorschub stoppen.', 'upper', { increment: 1, weightLabel: 'kg / Hantel' }),
      ex('one-arm-high-row', 'One-Arm Cable High Row', 2, 10, 12, 2, 90, 'Zur unteren Brust ziehen; eine Sekunde halten; Rumpf nicht verdrehen.', 'upper', { unilateral: true, increment: 1.25 }),
      ex('reverse-pec-deck', 'Reverse Pec Deck', 2, 12, 15, 2, 75, 'Hände leicht unter Schulterhöhe; Nacken lang, ohne Schwung.', 'upper', { increment: 2.5 }),
      ex('cable-lateral-raise', 'Cable Lateral Raise', 2, 12, 20, 2, 60, 'Arm in der Scapula-Ebene; Schulter nicht hochziehen.', 'upper', { unilateral: true, increment: 0.5 }),
      ex('cable-external-rotation', 'Cable External Rotation', 2, 12, 15, 2, 60, 'Oberarm stabil; nur aus der Schulter rotieren.', 'upper', { unilateral: true, increment: 0.5 }),
      ex('dead-bug', 'Dead Bug mit Ausatmung', 2, 8, 10, 2, 60, 'Rippen unten; Lendenwirbelsäule kontrolliert; langsam ausatmen.', 'upper', { weightMode: 'bodyweight', unilateral: true })
    ]
  },
  limbsA: {
    id: 'limbsA', day: 'Dienstag', title: 'Limbs A', focus: 'Quadrizeps + hintere Kette', duration: '65–85 Min.',
    exercises: [
      ex('leg-extension-a', 'Leg Extension – Start-ROM ca. 90°→45°', 3, 12, 15, 3, 120, 'Zwei Sekunden ablassen; keine letzten Streckgrade erzwingen. Nur im fachlich freigegebenen ROM.', 'lower', { kneeSensitive: true, increment: 2.5 }),
      ex('rdl', 'Romanian Deadlift', 3, 6, 10, 2, 180, 'Schienbein fast senkrecht; Hüfte nach hinten, Rücken neutral.', 'lower', { increment: 2.5 }),
      ex('leg-press', '45° Leg Press – flaches ROM', 3, 10, 15, 3, 150, 'Becken bleibt am Polster; kein Bottom-out. Tiefe nur im freigegebenen Bereich.', 'lower', { kneeSensitive: true, increment: 5 }),
      ex('seated-leg-curl', 'Seated Leg Curl', 3, 8, 12, 2, 90, 'In der Dehnung kontrollieren; Becken ruhig.', 'lower', { increment: 2.5 }),
      ex('standing-calf-raise', 'Standing Calf Raise', 3, 8, 12, 2, 90, 'Volle kontrollierte Bewegung; oben eine Sekunde halten.', 'lower', { increment: 2.5 }),
      ex('hip-abduction-a', 'Hip Abduction Machine', 2, 12, 20, 2, 60, 'Nicht schwingen; Knie und Becken stabil.', 'lower', { increment: 2.5 }),
      ex('ez-curl', 'EZ-Bar Curl', 2, 8, 12, 2, 75, 'Ellbogen ruhig; kein Hohlkreuz.', 'upper', { increment: 1.25 }),
      ex('pressdown', 'Cable Pressdown', 2, 8, 12, 2, 75, 'Oberarme fixiert; Schulter neutral.', 'upper', { increment: 1.25 })
    ]
  },
  cardio: {
    id: 'cardio', day: 'Mittwoch', title: 'Cardio + Mobility', focus: 'Stoßarme Zirkulation + Beweglichkeit', duration: '45–65 Min.',
    exercises: [
      cardioEx('bike', 'Fahrradergometer', 30, 45, 'RPE 4–6/10, 80–95 rpm, niedrige bis moderate Resistenz. Sattel so hoch, dass keine tiefe belastete Kniebeugung entsteht.'),
      mobilityEx('thoracic-extension', 'Thoracic Extension auf Foam Roller', 2, '6–8 Atemzüge', 'Bewegung aus der Brustwirbelsäule; nicht ins Hohlkreuz ausweichen.'),
      mobilityEx('bench-prayer', 'Bench Prayer Stretch', 2, '30–40 Sek.', 'Rippen kontrolliert; Dehnung in Lat und Brustkorb.'),
      mobilityEx('hip-flexor-stretch', 'Half-Kneeling Hip Flexor Stretch', 2, '30–40 Sek. / Seite', 'Becken leicht nach hinten kippen; Gesäß der knienden Seite anspannen.'),
      mobilityEx('doorway-pec', 'Doorway Pec Stretch', 2, '30–40 Sek. / Seite', 'Nicht in die vordere Schulter hängen.'),
      mobilityEx('band-pull-apart', 'Band Pull-Apart + External Rotation', 2, '15–20 Wdh.', 'Leicht und sauber; keine Ermüdungsjagd.'),
      mobilityEx('chin-tuck', 'Chin Tuck', 2, '8–10 Wdh.', 'Kopf gerade nach hinten schieben, nicht nach unten nicken.')
    ]
  },
  torsoB: {
    id: 'torsoB', day: 'Donnerstag', title: 'Torso B', focus: 'Winkelwechsel + Serratus', duration: '65–80 Min.',
    exercises: [
      ex('seated-cable-row', 'Seated Cable Row – neutral', 3, 8, 10, 2, 150, 'Sternum aufrecht; eine Sekunde Endposition, ohne LWS-Hyperextension.', 'upper', { increment: 2.5 }),
      ex('half-kneeling-pulldown', 'Half-Kneeling One-Arm Lat Pulldown', 3, 10, 12, 2, 90, 'Rippen über Becken; Schulterblatt nach unten führen.', 'upper', { unilateral: true, increment: 1.25 }),
      ex('machine-chest-press', 'Machine Chest Press – neutral', 3, 8, 12, 2, 120, 'ROM kontrolliert; kein aggressives Stretch in der vorderen Schulter.', 'upper', { increment: 2.5 }),
      ex('chest-supported-high-row', 'Chest-Supported High Row', 2, 10, 12, 2, 90, 'Ellbogen leicht höher; Brust bleibt am Pad.', 'upper', { increment: 2.5 }),
      ex('cable-fly', 'Cable Fly – kontrollierter ROM', 2, 12, 15, 2, 75, 'Brust belasten, Schulter aber nicht maximal nach vorn ziehen.', 'upper', { increment: 1.25 }),
      ex('face-pull-er', 'Face Pull to External Rotation', 2, 12, 15, 2, 75, 'Zur Stirn ziehen, dann leicht außenrotieren; Nacken neutral.', 'upper', { increment: 1.25 }),
      ex('serratus-wall-slide', 'Serratus Wall Slide', 2, 10, 15, 2, 60, 'Unterarme aktiv in die Wand; Schulterblätter sauber aufwärts drehen.', 'upper', { weightMode: 'bodyweight' }),
      ex('pallof-press', 'Pallof Press', 2, 10, 12, 2, 60, 'Becken und Brustkorb frontal; ruhig ausatmen.', 'upper', { unilateral: true, increment: 1.25 })
    ]
  },
  limbsB: {
    id: 'limbsB', day: 'Freitag', title: 'Limbs B', focus: 'Glute + unilateral kontrolliert', duration: '60–80 Min.',
    exercises: [
      ex('hip-thrust', 'Hip Thrust – Smith oder Langhantel', 3, 8, 12, 2, 150, 'Oben ein bis zwei Sekunden halten; Rippen unten, nicht überstrecken.', 'lower', { increment: 2.5 }),
      ex('split-squat', 'Long-Stance Split Squat – partielle Tiefe', 2, 8, 10, 3, 120, 'Vordere Tibia eher vertikal; nur in freigegebener Tiefe. Bei Reizung ersetzen.', 'lower', { unilateral: true, kneeSensitive: true, increment: 1 }),
      ex('leg-extension-b', 'Leg Extension – Start-ROM ca. 90°→45°', 2, 12, 15, 2, 90, 'Leichter als Dienstag; kontrollierte Exzentrik.', 'lower', { kneeSensitive: true, increment: 2.5 }),
      ex('lying-leg-curl', 'Lying Leg Curl', 3, 10, 15, 2, 90, 'Becken ruhig; volle, kontrollierte Wiederholungen.', 'lower', { increment: 2.5 }),
      ex('seated-calf-raise', 'Seated Calf Raise', 3, 10, 15, 2, 75, 'Unten kurz dehnen; oben eine Sekunde halten.', 'lower', { increment: 2.5 }),
      ex('hip-abduction-b', 'Hip Abduction Machine', 2, 15, 20, 2, 60, 'Becken stabil; ohne Schwung.', 'lower', { increment: 2.5 }),
      ex('incline-db-curl', 'Incline Dumbbell Curl', 2, 8, 12, 2, 75, 'Schulter bleibt hinten; Ellbogen vollständig kontrollieren.', 'upper', { increment: 1, weightLabel: 'kg / Hantel' }),
      ex('overhead-rope-triceps', 'Overhead Rope Triceps Extension', 2, 10, 15, 2, 75, 'Rippen unten; Oberarme ruhig.', 'upper', { increment: 1.25 })
    ]
  }
};

function ex(id, name, sets, minReps, maxReps, targetRir, rest, note, region, options = {}) {
  return { id, name, sets, minReps, maxReps, targetRir, rest, note, region, trackingType: 'strength', weightMode: 'weight', weightLabel: 'kg', unilateral: false, kneeSensitive: false, increment: null, ...options };
}
function cardioEx(id, name, minMinutes, maxMinutes, note) {
  return { id, name, trackingType: 'cardio', sets: 1, minMinutes, maxMinutes, note, rest: 0, region: 'lower', kneeSensitive: true };
}
function mobilityEx(id, name, sets, prescription, note) {
  return { id, name, trackingType: 'mobility', sets, prescription, note, rest: 45, region: 'mobility' };
}

const defaultState = {
  version: APP_VERSION,
  currentWeek: 1,
  sessions: [],
  activeSession: null,
  settings: {
    upperIncrement: 1,
    lowerIncrement: 2.5,
    autoTimer: true,
    vibration: true,
    sound: true
  }
};

let state = loadState();
let currentView = 'home';
let selectedWorkoutId = null;
let installPrompt = null;
let toastTimeout = null;
let timer = { total: 120, remaining: 120, running: false, interval: null };

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed || parsed.version !== APP_VERSION) return structuredClone(defaultState);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      settings: { ...defaultState.settings, ...(parsed.settings || {}) },
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function getPhase(week = state.currentWeek) {
  return phases.find(p => p.weeks.includes(Number(week))) || phases[0];
}

function effectiveSets(exercise, exerciseIndex, week = state.currentWeek) {
  if (exercise.trackingType === 'cardio') return 1;
  let sets = exercise.sets;
  if (week <= 2 && exerciseIndex < 2) sets = Math.max(1, sets - 1);
  if (week === 7) sets = Math.max(1, Math.ceil(sets * 0.5));
  if (week === 12) sets = Math.max(1, Math.ceil(sets * 0.75));
  return sets;
}

function effectiveRir(exercise, week = state.currentWeek) {
  if (exercise.trackingType !== 'strength') return null;
  if (week <= 2) return 3;
  if (week === 7) return 4;
  if (week === 12) return Math.max(2, exercise.targetRir);
  if (exercise.kneeSensitive) return Math.max(2, exercise.targetRir);
  return exercise.targetRir;
}

function formatDate(value, withTime = false) {
  const date = new Date(value);
  return new Intl.DateTimeFormat('de-DE', {
    weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {})
  }).format(date);
}

function formatWeight(value) {
  const number = Number(value || 0);
  return Number.isInteger(number) ? String(number) : number.toFixed(1).replace('.', ',');
}

function todayWorkoutId() {
  const day = new Date().getDay();
  return ({ 1: 'torsoA', 2: 'limbsA', 3: 'cardio', 4: 'torsoB', 5: 'limbsB' })[day] || null;
}

function weekStart(dateValue = new Date()) {
  const date = new Date(dateValue);
  date.setHours(0, 0, 0, 0);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  return date;
}

function getCurrentWeekSessions() {
  const start = weekStart();
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return state.sessions.filter(session => {
    const d = new Date(session.completedAt || session.startedAt);
    return d >= start && d < end;
  });
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function init() {
  populateWeekSelect();
  populatePainSelect();
  bindNavigation();
  bindGlobalActions();
  hydrateSettings();
  renderAll();
  registerServiceWorker();
  setupInstallPrompt();
}

function populateWeekSelect() {
  const select = $('#weekSelect');
  select.innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Woche ${i + 1}</option>`).join('');
  select.value = String(state.currentWeek);
}

function populatePainSelect() {
  $('#finishPain').innerHTML = Array.from({ length: 11 }, (_, i) => `<option value="${i}">${i} / 10</option>`).join('');
}

function bindNavigation() {
  $$('[data-nav]').forEach(button => {
    button.addEventListener('click', () => navigate(button.dataset.nav));
  });
}

function navigate(view) {
  currentView = view;
  $$('.view').forEach(section => section.classList.toggle('is-active', section.dataset.view === view));
  $$('.nav-item').forEach(item => item.classList.toggle('is-active', item.dataset.nav === view));
  if (view === 'history') renderHistory();
  if (view === 'plan') renderPlan();
  if (view === 'timer') renderTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindGlobalActions() {
  $('#weekSelect').addEventListener('change', event => {
    state.currentWeek = Number(event.target.value);
    saveState();
    renderAll();
  });

  ['readinessRecovery', 'readinessPain', 'readinessRedFlag'].forEach(id => {
    $(`#${id}`).addEventListener('change', renderReadinessAdvice);
  });

  $('[data-action="choose-workout"]').addEventListener('click', openWorkoutChooser);
  $('#endWorkoutButton').addEventListener('click', () => {
    $('#finishCard').hidden = false;
    $('#finishCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#saveWorkoutButton').addEventListener('click', finishWorkout);

  $('#historyFilter').addEventListener('change', renderHistory);
  $('#exportCsvButton').addEventListener('click', exportCsv);
  $('#exportJsonButton').addEventListener('click', exportJson);
  $('#importJsonInput').addEventListener('change', importJson);
  $('#resetDataButton').addEventListener('click', resetData);

  $('#upperIncrement').addEventListener('change', saveSettingsFromInputs);
  $('#lowerIncrement').addEventListener('change', saveSettingsFromInputs);
  $('#autoTimer').addEventListener('change', saveSettingsFromInputs);
  $('#vibrationSetting').addEventListener('change', saveSettingsFromInputs);
  $('#soundSetting').addEventListener('change', saveSettingsFromInputs);

  $$('[data-timer-seconds]').forEach(button => button.addEventListener('click', () => setTimer(Number(button.dataset.timerSeconds), false)));
  $('#timerToggleButton').addEventListener('click', toggleTimer);
  $('#timerResetButton').addEventListener('click', resetTimer);
  $('#timerPlusButton').addEventListener('click', () => {
    timer.remaining += 30;
    timer.total += 30;
    renderTimer();
  });
  $('#timerDockButton').addEventListener('click', () => navigate('timer'));
  $('#timerDockClose').addEventListener('click', stopAndHideTimer);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && timer.running && timer.endAt) {
      timer.remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
      if (timer.remaining <= 0) completeTimer();
      renderTimer();
    }
  });
}

function renderAll() {
  $('#phaseBadge').textContent = getPhase().label;
  renderHome();
  renderPlan();
  renderHistory();
  renderReadinessAdvice();
  if (state.activeSession && selectedWorkoutId === state.activeSession.workoutId) renderWorkout(selectedWorkoutId);
}

function renderHome() {
  const id = todayWorkoutId();
  const card = $('#todayWorkoutCard');
  if (!id) {
    card.className = 'today-card rest';
    card.innerHTML = `
      <div>
        <p class="eyebrow">Wochenende</p>
        <h3>Erholung & Alltagsbewegung</h3>
        <p>Keine Nachhol-Marathons. Locker bewegen, schlafen und für Montag bereit sein.</p>
        <div class="meta-row"><span class="meta-chip">Regeneration</span><span class="meta-chip">Kein harter Beintag</span></div>
      </div>
      <button class="primary-button" data-home-choose>Einheit auswählen</button>`;
  } else {
    const workout = workouts[id];
    const exerciseCount = workout.exercises.length;
    card.className = 'today-card';
    card.innerHTML = `
      <div>
        <p class="eyebrow">${workout.day}</p>
        <h3>${workout.title} – ${workout.focus}</h3>
        <p>${workout.exercises[0].name}, ${workout.exercises[1].name} und ${exerciseCount - 2} weitere Bausteine.</p>
        <div class="meta-row"><span class="meta-chip">${workout.duration}</span><span class="meta-chip">${exerciseCount} Übungen</span><span class="meta-chip">${getPhase().label}</span></div>
      </div>
      <button class="primary-button" data-start-workout="${id}">${state.activeSession?.workoutId === id ? 'Fortsetzen' : 'Training starten'}</button>`;
  }
  $('[data-home-choose]', card)?.addEventListener('click', openWorkoutChooser);
  $$('[data-start-workout]', card).forEach(button => button.addEventListener('click', () => startWorkout(button.dataset.startWorkout)));
  renderStats();
}

function renderStats() {
  const sessions = getCurrentWeekSessions();
  const sets = sessions.reduce((sum, session) => sum + Number(session.totalSets || 0), 0);
  const volume = sessions.reduce((sum, session) => sum + Number(session.totalVolume || 0), 0);
  const latestKnee = [...state.sessions].reverse().find(session => session.finishPain !== undefined);
  $('#statSessions').textContent = sessions.length;
  $('#statSets').textContent = sets;
  $('#statVolume').textContent = volume >= 1000 ? `${(volume / 1000).toFixed(1).replace('.', ',')} t` : `${Math.round(volume)} kg`;
  $('#statKnee').textContent = latestKnee ? `${latestKnee.finishPain}/10` : '–';
}

function renderReadinessAdvice() {
  const recovery = Number($('#readinessRecovery').value);
  const pain = Number($('#readinessPain').value);
  const redFlag = $('#readinessRedFlag').checked;
  const advice = $('#readinessAdvice');
  let cls = 'green';
  let text = 'Grün: Normales Training ist möglich. Steigere nur bei erfüllter Progressionsregel.';
  if (redFlag || pain >= 5) {
    cls = 'red';
    text = 'Rot: Heute keine normale Kniebelastung. Neue Schwellung, Blockieren oder Wegknicken fachlich abklären.';
  } else if (pain >= 3 || recovery <= 2) {
    cls = 'amber';
    text = 'Gelb: Keine Steigerung. Last oder Satzanzahl konservativ halten und die Reaktion 24 Stunden beobachten.';
  }
  advice.className = `advice-box ${cls}`;
  advice.textContent = text;
  $$('[data-start-workout]').forEach(button => {
    button.disabled = redFlag;
    button.title = redFlag ? 'Bei Stoppsignalen keine normale Einheit starten.' : '';
  });
}

function openWorkoutChooser() {
  const list = $('#workoutChooserList');
  list.innerHTML = Object.values(workouts).map(workout => `
    <button type="button" class="chooser-option" data-choose-workout="${workout.id}">
      <span><strong>${workout.day}: ${workout.title}</strong><small>${workout.focus}</small></span>
      <span>${workout.duration}</span>
    </button>`).join('');
  $$('[data-choose-workout]', list).forEach(button => button.addEventListener('click', () => {
    $('#workoutChooser').close();
    startWorkout(button.dataset.chooseWorkout);
  }));
  $('#workoutChooser').showModal();
}

function startWorkout(workoutId) {
  if ($('#readinessRedFlag').checked) {
    showToast('Bei Schwellung, Blockieren oder Wegknicken keine normale Einheit starten.');
    return;
  }
  if (state.activeSession && state.activeSession.workoutId !== workoutId) {
    const replace = window.confirm('Es läuft bereits eine andere Einheit. Soll sie verworfen und diese Einheit gestartet werden?');
    if (!replace) return;
    state.activeSession = null;
  }
  if (!state.activeSession) {
    state.activeSession = {
      id: uid(), workoutId, week: state.currentWeek, startedAt: new Date().toISOString(),
      readinessRecovery: Number($('#readinessRecovery').value),
      readinessPain: Number($('#readinessPain').value),
      entries: {}
    };
    saveState();
  }
  selectedWorkoutId = workoutId;
  renderWorkout(workoutId);
  navigate('workout');
}

function renderWorkout(workoutId) {
  const workout = workouts[workoutId];
  if (!workout) return;
  selectedWorkoutId = workoutId;
  $('#workout-day').textContent = `${workout.day} · Woche ${state.activeSession?.week || state.currentWeek}`;
  $('#workout-title').textContent = `${workout.title} – ${workout.focus}`;
  $('#workout-focus').textContent = `${workout.duration} · ${getPhase(state.activeSession?.week || state.currentWeek).label}`;
  $('#activeSessionBanner').innerHTML = `<span><strong>Einheit läuft</strong> · gestartet ${formatDate(state.activeSession?.startedAt || new Date(), true)}</span><span>${countLoggedSets()} Sätze gespeichert</span>`;
  $('#exerciseList').innerHTML = workout.exercises.map((exercise, index) => renderExerciseCard(exercise, index, workout)).join('');
  bindExerciseEvents();
  $('#finishCard').hidden = countLoggedSets() === 0;
}

function renderExerciseCard(exercise, index, workout) {
  const session = state.activeSession;
  const entries = session?.entries?.[exercise.id] || [];
  const targetSets = effectiveSets(exercise, index, session?.week || state.currentWeek);
  const complete = entries.filter(Boolean).length >= targetSets;
  const open = !complete && workout.exercises.slice(0, index).every((prior, priorIndex) => {
    const priorEntries = session?.entries?.[prior.id] || [];
    return priorEntries.filter(Boolean).length >= effectiveSets(prior, priorIndex, session?.week || state.currentWeek);
  });
  const prescription = exercise.trackingType === 'strength'
    ? `${targetSets} × ${exercise.minReps}–${exercise.maxReps} · RIR ${effectiveRir(exercise, session?.week || state.currentWeek)} · ${formatSeconds(exercise.rest)} Pause`
    : exercise.trackingType === 'cardio'
      ? `${exercise.minMinutes}–${exercise.maxMinutes} Min. · RPE 4–6`
      : `${targetSets} × ${exercise.prescription}`;
  const previous = previousExercisePerformance(workout.id, exercise.id);
  return `
    <article class="exercise-card ${complete ? 'is-complete' : ''} ${open ? 'is-open' : ''}" data-exercise-card="${exercise.id}">
      <button class="exercise-summary" data-toggle-exercise="${exercise.id}" aria-expanded="${open}">
        <span class="exercise-index">${complete ? '✓' : index + 1}</span>
        <span class="exercise-title-wrap"><h3>${exercise.name}</h3><p>${prescription}</p></span>
        <span class="exercise-chevron">⌄</span>
      </button>
      <div class="exercise-body">
        <div class="exercise-notes">
          <p><strong>Technik:</strong> ${exercise.note}</p>
          <div class="exercise-tags">
            ${exercise.kneeSensitive ? '<span class="exercise-tag">Knie-Monitoring</span>' : ''}
            ${exercise.unilateral ? '<span class="exercise-tag">pro Seite</span>' : ''}
            ${exercise.weightMode === 'bodyweight' ? '<span class="exercise-tag">Körpergewicht</span>' : ''}
          </div>
        </div>
        <div class="set-table">${renderSetRows(exercise, targetSets, entries)}</div>
        <div id="recommendation-${exercise.id}" class="recommendation" ${entries.length ? '' : 'hidden'}>${entries.length ? recommendationTextForLast(exercise, entries) : ''}</div>
        <div class="exercise-footer">
          <span class="previous-performance">${previous ? `Letztes Mal: ${previous}` : 'Noch kein früherer Eintrag.'}</span>
          ${exercise.kneeSensitive ? '<span class="exercise-tag">Bei Reizung nicht steigern</span>' : ''}
        </div>
      </div>
    </article>`;
}

function renderSetRows(exercise, targetSets, entries) {
  if (exercise.trackingType === 'cardio') {
    const entry = entries[0];
    return `
      <div class="set-row ${entry ? 'is-logged' : ''}" data-set-row="0">
        <span class="set-number">Cardio</span>
        <label class="mini-field"><span>Minuten</span><input type="number" min="1" step="1" data-field="minutes" value="${entry?.minutes ?? exercise.minMinutes}"></label>
        <label class="mini-field"><span>RPE</span><input type="number" min="1" max="10" step="1" data-field="rpe" value="${entry?.rpe ?? 5}"></label>
        <label class="mini-field"><span>Ø Puls</span><input type="number" min="0" step="1" data-field="heartRate" value="${entry?.heartRate ?? ''}" placeholder="optional"></label>
        <label class="mini-field"><span>Knieschmerz</span><select data-field="pain">${painOptions(entry?.pain ?? 0)}</select></label>
        <button class="set-save" data-save-set="${exercise.id}" data-set-index="0">${entry ? '✓' : '→'}</button>
      </div>`;
  }
  if (exercise.trackingType === 'mobility') {
    return Array.from({ length: targetSets }, (_, i) => {
      const entry = entries[i];
      return `
        <div class="set-row ${entry ? 'is-logged' : ''}" data-set-row="${i}">
          <span class="set-number">Satz ${i + 1}</span>
          <label class="mini-field"><span>Vorgabe</span><input type="text" data-field="mobilityValue" value="${entry?.mobilityValue ?? exercise.prescription}"></label>
          <label class="mini-field"><span>Qualität</span><select data-field="quality"><option value="good" ${entry?.quality === 'good' ? 'selected' : ''}>Sauber</option><option value="okay" ${entry?.quality === 'okay' ? 'selected' : ''}>Okay</option><option value="poor" ${entry?.quality === 'poor' ? 'selected' : ''}>Unsicher</option></select></label>
          <label class="mini-field"><span>Notiz</span><input type="text" data-field="note" value="${entry?.note ?? ''}" placeholder="optional"></label>
          <span></span>
          <button class="set-save" data-save-set="${exercise.id}" data-set-index="${i}">${entry ? '✓' : '→'}</button>
        </div>`;
    }).join('');
  }
  return Array.from({ length: targetSets }, (_, i) => {
    const entry = entries[i];
    const suggestedWeight = entry?.weight ?? suggestedPrefillWeight(exercise, entries, i);
    return `
      <div class="set-row ${entry ? 'is-logged' : ''}" data-set-row="${i}">
        <span class="set-number">Satz ${i + 1}</span>
        <label class="mini-field"><span>${exercise.weightMode === 'bodyweight' ? 'Zusatz kg' : exercise.weightLabel}</span><input type="number" min="0" step="0.25" inputmode="decimal" data-field="weight" value="${suggestedWeight ?? ''}" placeholder="0"></label>
        <label class="mini-field"><span>Wdh.</span><input type="number" min="1" step="1" inputmode="numeric" data-field="reps" value="${entry?.reps ?? ''}" placeholder="${exercise.minReps}"></label>
        <label class="mini-field"><span>RIR</span><select data-field="rir">${rirOptions(entry?.rir ?? effectiveRir(exercise, state.activeSession?.week || state.currentWeek))}</select></label>
        <label class="mini-field"><span>${exercise.kneeSensitive ? 'Schmerz' : 'Technik'}</span>${exercise.kneeSensitive ? `<select data-field="pain">${painOptions(entry?.pain ?? 0)}</select>` : `<select data-field="quality"><option value="good" ${entry?.quality === 'good' ? 'selected' : ''}>Sauber</option><option value="okay" ${entry?.quality === 'okay' ? 'selected' : ''}>Okay</option><option value="poor" ${entry?.quality === 'poor' ? 'selected' : ''}>Abbruch</option></select>`}</label>
        <button class="set-save" data-save-set="${exercise.id}" data-set-index="${i}">${entry ? '✓' : '→'}</button>
      </div>`;
  }).join('');
}

function rirOptions(selected) {
  return [0, 1, 2, 3, 4, 5].map(value => `<option value="${value}" ${Number(selected) === value ? 'selected' : ''}>${value}</option>`).join('');
}
function painOptions(selected) {
  return Array.from({ length: 11 }, (_, value) => `<option value="${value}" ${Number(selected) === value ? 'selected' : ''}>${value}/10</option>`).join('');
}

function bindExerciseEvents() {
  $$('.recommendation').forEach(box => {
    const type = $('[data-rec-type]', box)?.dataset.recType;
    if (type) box.classList.add(type);
  });
  $$('[data-toggle-exercise]').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.exercise-card');
    card.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(card.classList.contains('is-open')));
  }));
  $$('[data-save-set]').forEach(button => button.addEventListener('click', () => saveSet(button.dataset.saveSet, Number(button.dataset.setIndex), button)));
}

function saveSet(exerciseId, setIndex, button) {
  const workout = workouts[state.activeSession.workoutId];
  const exercise = workout.exercises.find(item => item.id === exerciseId);
  const row = button.closest('[data-set-row]');
  let entry;
  if (exercise.trackingType === 'cardio') {
    const minutes = Number($('[data-field="minutes"]', row).value);
    const rpe = Number($('[data-field="rpe"]', row).value);
    if (!minutes || minutes < 1 || rpe < 1) return showToast('Bitte Dauer und RPE eintragen.');
    entry = { minutes, rpe, heartRate: Number($('[data-field="heartRate"]', row).value) || null, pain: Number($('[data-field="pain"]', row).value), loggedAt: new Date().toISOString() };
  } else if (exercise.trackingType === 'mobility') {
    entry = { mobilityValue: $('[data-field="mobilityValue"]', row).value.trim(), quality: $('[data-field="quality"]', row).value, note: $('[data-field="note"]', row).value.trim(), loggedAt: new Date().toISOString() };
  } else {
    const weight = Number($('[data-field="weight"]', row).value);
    const reps = Number($('[data-field="reps"]', row).value);
    const rir = Number($('[data-field="rir"]', row).value);
    const qualityEl = $('[data-field="quality"]', row);
    const painEl = $('[data-field="pain"]', row);
    if (!Number.isFinite(weight) || weight < 0 || !reps || reps < 1) return showToast('Bitte Gewicht und Wiederholungen eintragen.');
    entry = { weight, reps, rir, quality: qualityEl?.value || 'good', pain: painEl ? Number(painEl.value) : 0, loggedAt: new Date().toISOString() };
  }
  if (!state.activeSession.entries[exerciseId]) state.activeSession.entries[exerciseId] = [];
  state.activeSession.entries[exerciseId][setIndex] = entry;
  saveState();

  if (exercise.trackingType === 'strength') {
    const recommendation = calculateRecommendation(exercise, entry);
    const nextRow = row.parentElement.querySelector(`[data-set-row="${setIndex + 1}"]`);
    if (nextRow && recommendation.weight !== null && recommendation.type !== 'stop') {
      const weightInput = $('[data-field="weight"]', nextRow);
      if (weightInput && !weightInput.value) weightInput.value = recommendation.weight;
    }
  }
  if (state.settings.autoTimer && exercise.rest > 0) startTimer(exercise.rest);
  renderWorkout(state.activeSession.workoutId);
  showToast('Satz gespeichert.');
}

function suggestedPrefillWeight(exercise, entries, index) {
  if (index > 0 && entries[index - 1]) {
    return calculateRecommendation(exercise, entries[index - 1]).weight;
  }
  const previous = getPreviousExerciseEntries(state.activeSession?.workoutId, exercise.id);
  if (previous?.length) return previous[0].weight ?? '';
  return '';
}

function recommendationTextForLast(exercise, entries) {
  const last = [...entries].reverse().find(Boolean);
  if (!last || exercise.trackingType !== 'strength') return '';
  const result = calculateRecommendation(exercise, last);
  return `<span data-rec-type="${result.type}"><strong>${result.heading}</strong> ${result.text}</span>`;
}

function calculateRecommendation(exercise, entry) {
  const targetRir = effectiveRir(exercise, state.activeSession?.week || state.currentWeek);
  const unit = exercise.weightLabel || 'kg';
  const step = Number(exercise.increment || (exercise.region === 'lower' ? state.settings.lowerIncrement : state.settings.upperIncrement));
  const current = Number(entry.weight || 0);
  const reduceByPercent = roundToStep(Math.max(0, current * 0.95), step);
  const lowerOneStep = roundToStep(Math.max(0, current - step), step);
  const higherOneStep = roundToStep(current + step, step);

  if (Number(entry.pain || 0) >= 4 || entry.quality === 'poor') {
    return { type: 'stop', heading: 'Stopp.', text: 'Keinen weiteren Satz erzwingen. Bei stechendem Schmerz, Schwellung, Blockieren oder Wegknicken fachlich abklären.', weight: null };
  }
  if (Number(entry.pain || 0) === 3) {
    const weight = current > 0 ? Math.min(reduceByPercent, lowerOneStep) : 0;
    return { type: 'reduce', heading: `Nächster Satz: ${formatWeight(weight)} ${unit}.`, text: 'Leicht reduzieren und nicht steigern. Die Reaktion innerhalb von 24 Stunden beobachten.', weight };
  }
  if (exercise.weightMode === 'bodyweight') {
    if (entry.reps < exercise.minReps || entry.rir < targetRir) {
      return { type: 'reduce', heading: 'Nächster Satz: gleiche Variante.', text: 'Wiederholungen sauber im Zielbereich halten; bei Bedarf Tempo oder Bewegungsumfang vereinfachen.', weight: current };
    }
    return { type: 'hold', heading: 'Nächster Satz: gleiche Variante.', text: 'Technik, Atmung und Ziel-RIR erneut sauber bestätigen.', weight: current };
  }
  if (entry.reps < exercise.minReps || entry.rir <= Math.max(0, targetRir - 2)) {
    const weight = current > 0 ? Math.min(reduceByPercent, lowerOneStep) : 0;
    return { type: 'reduce', heading: `Nächster Satz: ${formatWeight(weight)} ${unit}.`, text: 'Die untere Wiederholungsgrenze oder das Ziel-RIR wurde klar verfehlt. Gewicht konservativ reduzieren.', weight };
  }
  if (entry.reps >= exercise.maxReps && entry.rir >= targetRir + 1 && entry.quality !== 'okay') {
    return { type: 'increase', heading: `Nächster Satz: ${formatWeight(higherOneStep)} ${unit}.`, text: 'Oberes Ende erreicht und noch ausreichend Reserve. Nur einen kleinen Schritt erhöhen.', weight: higherOneStep };
  }
  if (entry.reps > exercise.maxReps && entry.rir >= targetRir) {
    return { type: 'increase', heading: `Nächster Satz: ${formatWeight(higherOneStep)} ${unit}.`, text: 'Der Zielbereich wurde überschritten. Kleinstmögliche Erhöhung ist sinnvoll.', weight: higherOneStep };
  }
  if (entry.rir < targetRir || entry.quality === 'okay') {
    return { type: 'hold', heading: `Nächster Satz: ${formatWeight(current)} ${unit}.`, text: 'Gewicht halten. Technik und Ziel-RIR zuerst stabilisieren.', weight: current };
  }
  return { type: 'hold', heading: `Nächster Satz: ${formatWeight(current)} ${unit}.`, text: 'Gewicht halten und den Zielbereich sauber bestätigen.', weight: current };
}

function roundToStep(value, step) {
  if (!step || step <= 0) return Math.round(value * 4) / 4;
  return Math.max(0, Math.round(value / step) * step);
}

function countLoggedSets() {
  if (!state.activeSession?.entries) return 0;
  return Object.values(state.activeSession.entries).reduce((sum, entries) => sum + entries.filter(Boolean).length, 0);
}

function previousExercisePerformance(workoutId, exerciseId) {
  const entries = getPreviousExerciseEntries(workoutId, exerciseId);
  if (!entries?.length) return '';
  const valid = entries.filter(Boolean);
  if (!valid.length) return '';
  if ('minutes' in valid[0]) return `${valid[0].minutes} Min., RPE ${valid[0].rpe}`;
  if ('mobilityValue' in valid[0]) return `${valid.length} Sätze erledigt`;
  return valid.map(item => `${formatWeight(item.weight)} kg × ${item.reps}`).join(' · ');
}

function getPreviousExerciseEntries(workoutId, exerciseId) {
  const previous = [...state.sessions].reverse().find(session => session.workoutId === workoutId && session.entries?.[exerciseId]?.length);
  return previous?.entries?.[exerciseId] || null;
}

function finishWorkout() {
  if (!state.activeSession || countLoggedSets() === 0) return showToast('Noch keine Sätze gespeichert.');
  const workout = workouts[state.activeSession.workoutId];
  const expected = workout.exercises.reduce((sum, exercise, index) => sum + effectiveSets(exercise, index, state.activeSession.week), 0);
  if (countLoggedSets() < expected) {
    const proceed = window.confirm(`Du hast ${countLoggedSets()} von ${expected} geplanten Sätzen gespeichert. Einheit trotzdem abschließen?`);
    if (!proceed) return;
  }
  const completed = {
    ...state.activeSession,
    completedAt: new Date().toISOString(),
    finishPain: Number($('#finishPain').value),
    finishSwelling: $('#finishSwelling').value,
    finishFeeling: $('#finishFeeling').value,
    note: $('#finishNote').value.trim()
  };
  completed.totalSets = countLoggedSets();
  completed.totalVolume = calculateSessionVolume(completed);
  state.sessions.push(completed);
  state.activeSession = null;
  selectedWorkoutId = null;
  saveState();
  $('#finishNote').value = '';
  $('#finishPain').value = '0';
  $('#finishSwelling').value = 'no';
  renderAll();
  navigate('home');
  showToast('Einheit gespeichert. Stark gearbeitet.');
}

function calculateSessionVolume(session) {
  const workout = workouts[session.workoutId];
  if (!workout) return 0;
  return workout.exercises.reduce((total, exercise) => {
    if (exercise.trackingType !== 'strength') return total;
    const factor = exercise.unilateral ? 2 : 1;
    const entries = session.entries?.[exercise.id] || [];
    return total + entries.filter(Boolean).reduce((sum, entry) => sum + Number(entry.weight || 0) * Number(entry.reps || 0) * factor, 0);
  }, 0);
}

function renderPlan() {
  const week = state.currentWeek;
  $('#planGrid').innerHTML = Object.values(workouts).map(workout => `
    <article class="plan-day-card">
      <p class="eyebrow">${workout.day}</p>
      <h3>${workout.title} – ${workout.focus}</h3>
      <p>${workout.duration} · ${workout.exercises.length} Übungen</p>
      <div class="plan-exercises">
        ${workout.exercises.map((exercise, index) => `<div class="plan-exercise"><span>${exercise.name}</span><span>${planPrescription(exercise, index, week)}</span></div>`).join('')}
      </div>
      <button class="outline-button full" data-plan-start="${workout.id}">Einheit öffnen</button>
    </article>`).join('');
  $$('[data-plan-start]').forEach(button => button.addEventListener('click', () => startWorkout(button.dataset.planStart)));
  $('#phaseTimeline').innerHTML = phases.map(phase => `
    <div class="phase-step ${phase.weeks.includes(week) ? 'is-current' : ''}">
      <strong>${phase.label}</strong>
      <span>Woche ${phase.weeks.join(', ')}</span>
      <span>${phase.detail}</span>
    </div>`).join('');
}

function planPrescription(exercise, index, week) {
  const sets = effectiveSets(exercise, index, week);
  if (exercise.trackingType === 'strength') return `${sets} × ${exercise.minReps}–${exercise.maxReps}`;
  if (exercise.trackingType === 'cardio') return `${exercise.minMinutes}–${exercise.maxMinutes} Min.`;
  return `${sets} × ${exercise.prescription}`;
}

function renderHistory() {
  const filter = $('#historyFilter').value;
  const sessions = [...state.sessions].reverse().filter(session => filter === 'all' || session.workoutId === filter);
  renderVolumeChart(sessions.slice(0, 8).reverse());
  const list = $('#historyList');
  if (!sessions.length) {
    list.innerHTML = '<div class="empty-state"><strong>Noch keine gespeicherten Einheiten.</strong><br>Starte dein erstes Training und trage die Sätze ein.</div>';
    return;
  }
  list.innerHTML = sessions.map(session => {
    const workout = workouts[session.workoutId];
    return `
      <details class="history-card">
        <summary>
          <span><h3>${workout.day}: ${workout.title}</h3><p>${formatDate(session.completedAt, true)} · Woche ${session.week} · ${session.totalSets} Sätze</p></span>
          <span class="history-score"><strong>${Math.round(session.totalVolume || 0)} kg</strong><small>Knie ${session.finishPain ?? 0}/10</small></span>
        </summary>
        <div class="history-detail">
          ${workout.exercises.map(exercise => renderHistoryExercise(exercise, session.entries?.[exercise.id] || [])).join('')}
          ${session.note ? `<p><strong>Notiz:</strong> ${escapeHtml(session.note)}</p>` : ''}
        </div>
      </details>`;
  }).join('');
}

function renderHistoryExercise(exercise, entries) {
  const valid = entries.filter(Boolean);
  if (!valid.length) return '';
  let detail;
  if (exercise.trackingType === 'cardio') detail = `${valid[0].minutes} Min. · RPE ${valid[0].rpe}${valid[0].heartRate ? ` · Ø ${valid[0].heartRate} bpm` : ''}`;
  else if (exercise.trackingType === 'mobility') detail = `${valid.length} Sätze erledigt`;
  else detail = valid.map(entry => `${formatWeight(entry.weight)} kg × ${entry.reps} @ RIR ${entry.rir}`).join(' · ');
  return `<div class="history-exercise"><strong>${exercise.name}</strong><div class="muted">${detail}</div></div>`;
}

function renderVolumeChart(sessions) {
  const chart = $('#volumeChart');
  if (!sessions.length) {
    chart.innerHTML = '<div class="empty-state" style="width:100%">Das Diagramm erscheint nach deiner ersten Einheit.</div>';
    return;
  }
  const max = Math.max(...sessions.map(session => Number(session.totalVolume || 0)), 1);
  chart.innerHTML = sessions.map(session => {
    const workout = workouts[session.workoutId];
    const height = Math.max(4, (Number(session.totalVolume || 0) / max) * 150);
    return `<div class="chart-bar-wrap"><span class="chart-value">${Math.round(session.totalVolume || 0)}</span><div class="chart-bar" style="height:${height}px"></div><span class="chart-label">${workout.title}<br>${new Date(session.completedAt).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span></div>`;
  }).join('');
}

function hydrateSettings() {
  $('#upperIncrement').value = state.settings.upperIncrement;
  $('#lowerIncrement').value = state.settings.lowerIncrement;
  $('#autoTimer').checked = state.settings.autoTimer;
  $('#vibrationSetting').checked = state.settings.vibration;
  $('#soundSetting').checked = state.settings.sound;
}

function saveSettingsFromInputs() {
  state.settings.upperIncrement = Math.max(0.25, Number($('#upperIncrement').value) || 1);
  state.settings.lowerIncrement = Math.max(0.5, Number($('#lowerIncrement').value) || 2.5);
  state.settings.autoTimer = $('#autoTimer').checked;
  state.settings.vibration = $('#vibrationSetting').checked;
  state.settings.sound = $('#soundSetting').checked;
  saveState();
  showToast('Einstellungen gespeichert.');
}

function exportJson() {
  downloadBlob(JSON.stringify(state, null, 2), `hajar-training-backup-${new Date().toISOString().slice(0, 10)}.json`, 'application/json');
}

function importJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || !Array.isArray(data.sessions)) throw new Error('Ungültiges Backup');
      state = { ...structuredClone(defaultState), ...data, settings: { ...defaultState.settings, ...(data.settings || {}) }, version: APP_VERSION };
      saveState();
      hydrateSettings();
      renderAll();
      showToast('Backup importiert.');
    } catch {
      showToast('Diese Datei ist kein gültiges Trainings-Backup.');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function exportCsv() {
  const rows = [['Datum', 'Woche', 'Einheit', 'Übung', 'Satz', 'Gewicht_kg', 'Wiederholungen', 'RIR', 'Schmerz', 'Dauer_min', 'RPE', 'Volumen_kg']];
  state.sessions.forEach(session => {
    const workout = workouts[session.workoutId];
    workout.exercises.forEach(exercise => {
      (session.entries?.[exercise.id] || []).filter(Boolean).forEach((entry, index) => {
        const volume = exercise.trackingType === 'strength' ? Number(entry.weight || 0) * Number(entry.reps || 0) * (exercise.unilateral ? 2 : 1) : 0;
        rows.push([
          session.completedAt, session.week, workout.title, exercise.name, index + 1,
          entry.weight ?? '', entry.reps ?? '', entry.rir ?? '', entry.pain ?? '', entry.minutes ?? '', entry.rpe ?? '', volume
        ]);
      });
    });
  });
  const csv = rows.map(row => row.map(csvEscape).join(';')).join('\n');
  downloadBlob(`\uFEFF${csv}`, `hajar-training-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8');
}

function csvEscape(value) {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadBlob(content, filename, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function resetData() {
  const confirmed = window.confirm('Wirklich alle Trainingsdaten, den Verlauf und die aktive Einheit löschen?');
  if (!confirmed) return;
  state = structuredClone(defaultState);
  saveState();
  hydrateSettings();
  populateWeekSelect();
  renderAll();
  showToast('Alle Trainingsdaten wurden gelöscht.');
}

function setTimer(seconds, start = true) {
  clearInterval(timer.interval);
  timer.total = seconds;
  timer.remaining = seconds;
  timer.running = false;
  timer.endAt = null;
  $('#timerDock').hidden = false;
  if (start) startTimer(seconds);
  else renderTimer();
}

function startTimer(seconds = timer.remaining) {
  clearInterval(timer.interval);
  timer.total = seconds;
  timer.remaining = seconds;
  timer.running = true;
  timer.endAt = Date.now() + seconds * 1000;
  $('#timerDock').hidden = false;
  timer.interval = setInterval(() => {
    timer.remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    if (timer.remaining <= 0) completeTimer();
    renderTimer();
  }, 250);
  renderTimer();
}

function toggleTimer() {
  if (timer.running) pauseTimer();
  else {
    if (timer.remaining <= 0) timer.remaining = timer.total || 120;
    timer.running = true;
    timer.endAt = Date.now() + timer.remaining * 1000;
    timer.interval = setInterval(() => {
      timer.remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
      if (timer.remaining <= 0) completeTimer();
      renderTimer();
    }, 250);
    $('#timerDock').hidden = false;
    renderTimer();
  }
}

function pauseTimer() {
  clearInterval(timer.interval);
  timer.running = false;
  timer.endAt = null;
  renderTimer();
}

function resetTimer() {
  clearInterval(timer.interval);
  timer.running = false;
  timer.remaining = timer.total || 120;
  timer.endAt = null;
  renderTimer();
}

function stopAndHideTimer() {
  clearInterval(timer.interval);
  timer.running = false;
  timer.endAt = null;
  $('#timerDock').hidden = true;
  renderTimer();
}

function completeTimer() {
  clearInterval(timer.interval);
  timer.running = false;
  timer.remaining = 0;
  timer.endAt = null;
  if (state.settings.vibration && navigator.vibrate) navigator.vibrate([180, 80, 180]);
  if (state.settings.sound) beep();
  showToast('Pause beendet. Nächster Satz.');
  renderTimer();
}

function renderTimer() {
  const value = formatSeconds(timer.remaining);
  $('#bigTimer').textContent = value;
  $('#timerDockValue').textContent = value;
  $('#timerToggleButton').textContent = timer.running ? 'Pause' : timer.remaining === 0 ? 'Neu starten' : 'Start';
}

function formatSeconds(seconds) {
  const safe = Math.max(0, Number(seconds || 0));
  const min = Math.floor(safe / 60);
  const sec = Math.floor(safe % 60);
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function beep() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 740;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch { /* Browser may block audio. */ }
}

function setupInstallPrompt() {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    $('#installButton').hidden = false;
  });
  $('#installButton').addEventListener('click', async () => {
    if (!installPrompt) return navigate('settings');
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    $('#installButton').hidden = true;
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[char]);
}

init();
