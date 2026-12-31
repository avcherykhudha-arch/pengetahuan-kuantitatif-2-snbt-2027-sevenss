import { StoredProgress } from '../types/exam';

export const STORAGE_KEY = 'pk_gacor_mister_jonas_2_progress_v2';

export function createInitialProgress(): StoredProgress {
  return {
    version: 2,
    answers: {},
    flagged: [],
    currentSlideIndex: 0,
    isSubmitted: false,
    submittedAt: null,
    elapsedSeconds: 0,
    lastUpdated: new Date().toISOString(),
  };
}

export function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    if (!parsed || typeof parsed !== 'object') return createInitialProgress();
    return {
      version: 2,
      answers:
        parsed.answers && typeof parsed.answers === 'object'
          ? parsed.answers
          : {},
      flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
      currentSlideIndex:
        typeof parsed.currentSlideIndex === 'number' &&
        parsed.currentSlideIndex >= 0
          ? parsed.currentSlideIndex
          : 0,
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt:
        typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      elapsedSeconds:
        typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0
          ? parsed.elapsedSeconds
          : 0,
      lastUpdated:
        typeof parsed.lastUpdated === 'string'
          ? parsed.lastUpdated
          : new Date().toISOString(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: StoredProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...progress,
        lastUpdated: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
