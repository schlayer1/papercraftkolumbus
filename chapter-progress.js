// Gemeinsamer Kapitel-Fortschritt, Figuren-Wahl (Clara / Lukas) & Buchseiten-Navigation (localStorage)

const STORAGE_KEY = 'aufbruch_chronicle_v1';

const DEFAULT_STATE = {
  heroId: 'clara',
  chapter1Done: false,
  chapter2Done: false,
  chapter3Done: false,
  teacherUnlocked: false,
  chapter1Letters: [],
  chapter2Instruments: [],
  chapter3Seals: [],
  chapter1Decree: null,
  chapter2Decree: null,
  chapter3Decree: null,
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      heroId: parsed.heroId === 'lukas' ? 'lukas' : 'clara',
      chapter1Letters: Array.isArray(parsed.chapter1Letters) ? parsed.chapter1Letters : [],
      chapter2Instruments: Array.isArray(parsed.chapter2Instruments) ? parsed.chapter2Instruments : [],
      chapter3Seals: Array.isArray(parsed.chapter3Seals) ? parsed.chapter3Seals : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(patch) {
  const next = { ...loadProgress(), ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* ignore private mode quota */ }
  return next;
}

export function getHeroProfile(heroId = loadProgress().heroId) {
  if (heroId === 'lukas') {
    return {
      id: 'lukas',
      name: 'Lukas',
      role: 'Druckergeselle & Kartograf aus Mainz',
      pronoun: 'er',
    };
  }
  return {
    id: 'clara',
    name: 'Clara',
    role: 'Druckergesellin & Kartografin aus Mainz',
    pronoun: 'sie',
  };
}

export function getActiveChapterId() {
  const q = new URLSearchParams(location.search).get('chapter');
  if (q === 'atlantik') return 'atlantik';
  if (q === 'tenochtitlan') return 'tenochtitlan';
  return 'mainz';
}

export function isChapterUnlocked(chapterId, progress = loadProgress()) {
  if (chapterId === 'mainz') return true;
  if (chapterId === 'atlantik') {
    return !!(progress.chapter1Done || progress.teacherUnlocked || getActiveChapterId() === 'atlantik' || getActiveChapterId() === 'tenochtitlan');
  }
  if (chapterId === 'tenochtitlan') {
    return !!(progress.chapter2Done || progress.teacherUnlocked || getActiveChapterId() === 'tenochtitlan');
  }
  return false;
}

export function unlockChapterTeacher() {
  return saveProgress({ teacherUnlocked: true });
}

export function navigateToChapter(chapterId) {
  const url = new URL(location.href);
  url.searchParams.set('chapter', chapterId);
  location.href = url.toString();
}
