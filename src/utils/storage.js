const STORAGE_KEY = 'ielts_coach_40_state_v1';

export const DEFAULT_STATE = {
  version: 1,
  updatedAt: new Date().toISOString(),
  profile: {
    targetDate: '2027-02-19',
    targetBand: 7.0,
    milestoneBand: 5.5,
    baselineBand: 3.5,
    module: 'Academic',
    mode: 'normal', // 'normal' (120m) | 'maintenance' (15m)
    currentDay: 1,
    theme: 'dark',
    bilingual: true,
    dailyMinutesLogged: {}, // { '2026-12-30': 45 }
  },
  completedDays: {}, // { 1: true, ... }
  dayTasksDone: {}, // { '1-0': true, ... }
  masteredStrategies: {}, // { 'r-mcq': true, ... }
  grammarScores: {}, // { 'g1': { score: 4, total: 5, best: 5 } }
  vocabLearned: {}, // { 'v1': true }
  spellingMastered: {}, // { 'environment': true }
  listeningAttempts: [], // [{ id, testId, title, raw, total, band, date, answers }]
  readingAttempts: [], // [{ id, testId, title, raw, total, band, date, answers }]
  writingSubmissions: [], // [{ id, taskType, subType, promptTitle, text, wordCount, scores, date }]
  speakingSessions: [], // [{ id, topic, p2Words, scores, date, transcript }]
  cambridgeTracker: {}, // { 'C15-T1': { L: 20, R: 18, W: 4.5, S: 4.5, done: false, notes: '' } }
  errorLog: [], // [{ id, date, skill, source, type, myAnswer, rightAnswer, reason, reviewed }]
  streak: { count: 0, lastDate: null },
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return deepMergeDefaults(DEFAULT_STATE, parsed);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    const toSave = { ...state, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    return toSave;
  } catch {
    return state;
  }
}

export function resetAllState() {
  localStorage.removeItem(STORAGE_KEY);
  return structuredClone(DEFAULT_STATE);
}

function deepMergeDefaults(defaults, incoming) {
  if (!incoming || typeof incoming !== 'object') return structuredClone(defaults);
  const out = structuredClone(defaults);
  Object.keys(incoming).forEach((key) => {
    if (
      out[key] &&
      typeof out[key] === 'object' &&
      !Array.isArray(out[key]) &&
      incoming[key] &&
      typeof incoming[key] === 'object' &&
      !Array.isArray(incoming[key])
    ) {
      out[key] = { ...out[key], ...incoming[key] };
    } else if (incoming[key] !== undefined) {
      out[key] = incoming[key];
    }
  });
  return out;
}

export function mergeStates(local, remote) {
  if (!remote) return local;
  if (!local) return remote;
  const localTime = new Date(local.updatedAt || 0).getTime();
  const remoteTime = new Date(remote.updatedAt || 0).getTime();
  const newer = remoteTime >= localTime ? remote : local;
  const older = remoteTime >= localTime ? local : remote;

  const mergeArrById = (a = [], b = []) => {
    const map = new Map();
    [...a, ...b].forEach((item) => {
      if (item && item.id) map.set(item.id, item);
    });
    return Array.from(map.values()).sort((x, y) => new Date(y.date || 0) - new Date(x.date || 0));
  };

  return {
    ...older,
    ...newer,
    updatedAt: new Date(Math.max(localTime, remoteTime)).toISOString(),
    profile: { ...older.profile, ...newer.profile },
    completedDays: { ...older.completedDays, ...newer.completedDays },
    dayTasksDone: { ...older.dayTasksDone, ...newer.dayTasksDone },
    masteredStrategies: { ...older.masteredStrategies, ...newer.masteredStrategies },
    vocabLearned: { ...older.vocabLearned, ...newer.vocabLearned },
    spellingMastered: { ...older.spellingMastered, ...newer.spellingMastered },
    grammarScores: { ...older.grammarScores, ...newer.grammarScores },
    cambridgeTracker: { ...older.cambridgeTracker, ...newer.cambridgeTracker },
    listeningAttempts: mergeArrById(older.listeningAttempts, newer.listeningAttempts),
    readingAttempts: mergeArrById(older.readingAttempts, newer.readingAttempts),
    writingSubmissions: mergeArrById(older.writingSubmissions, newer.writingSubmissions),
    speakingSessions: mergeArrById(older.speakingSessions, newer.speakingSessions),
    errorLog: mergeArrById(older.errorLog, newer.errorLog),
  };
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function daysUntil(dateStr) {
  const target = new Date(`${dateStr}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}
