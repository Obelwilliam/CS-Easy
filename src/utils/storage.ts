import { UserProgress, QuizAttempt } from '../types';

const STORAGE_KEY = 'cs_made_simple_progress_v1';

const defaultProgress: UserProgress = {
  completedLessons: [],
  bookmarkedLessons: [],
  quizAttempts: [],
  preferredTheme: 'light',
};

export const getStoredProgress = (): UserProgress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      lastVisitedLessonId: parsed.lastVisitedLessonId,
      preferredTheme: parsed.preferredTheme || 'light',
    };
  } catch (err) {
    console.error('Error reading localStorage progress:', err);
    return defaultProgress;
  }
};

export const saveProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Error saving localStorage progress:', err);
  }
};

export const toggleLessonCompleted = (lessonId: string): boolean => {
  const current = getStoredProgress();
  const exists = current.completedLessons.includes(lessonId);
  const updated = exists
    ? current.completedLessons.filter(id => id !== lessonId)
    : [...current.completedLessons, lessonId];
  saveProgress({ ...current, completedLessons: updated });
  return !exists;
};

export const toggleLessonBookmark = (lessonId: string): boolean => {
  const current = getStoredProgress();
  const exists = current.bookmarkedLessons.includes(lessonId);
  const updated = exists
    ? current.bookmarkedLessons.filter(id => id !== lessonId)
    : [...current.bookmarkedLessons, lessonId];
  saveProgress({ ...current, bookmarkedLessons: updated });
  return !exists;
};

export const recordLessonVisit = (lessonId: string): void => {
  const current = getStoredProgress();
  saveProgress({ ...current, lastVisitedLessonId: lessonId });
};

export const recordQuizAttempt = (attempt: Omit<QuizAttempt, 'id' | 'date'>): QuizAttempt => {
  const current = getStoredProgress();
  const newAttempt: QuizAttempt = {
    ...attempt,
    id: `attempt_${Date.now()}`,
    date: new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
  };
  const updatedAttempts = [newAttempt, ...current.quizAttempts].slice(0, 50); // keep last 50
  saveProgress({ ...current, quizAttempts: updatedAttempts });
  return newAttempt;
};

export const clearAllProgress = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing storage:', err);
  }
};

export const exportProgressAsJSON = (): string => {
  const data = getStoredProgress();
  return JSON.stringify(data, null, 2);
};

export const importProgressFromJSON = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === 'object') {
      saveProgress({
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
        quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
        lastVisitedLessonId: parsed.lastVisitedLessonId,
        preferredTheme: parsed.preferredTheme || 'light',
      });
      return true;
    }
    return false;
  } catch {
    return false;
  }
};
