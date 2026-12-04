/**
 * MathLab Storage Utility
 * Manages learning progress, completed modules, quiz history, and theme settings via localStorage.
 */

const STORAGE_KEYS = {
  THEME: 'mathlab_theme',
  COMPLETED_MODULES: 'mathlab_completed_modules',
  QUIZ_SCORES: 'mathlab_quiz_scores',
  MODULE_PROGRESS: 'mathlab_module_progress',
};

export const getStoredTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved) return saved;
    // Check OS preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  } catch (e) {
    return 'dark';
  }
};

export const setStoredTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    console.error('Failed to save theme', e);
  }
};

export const getStoredProgress = () => {
  try {
    const completed = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED_MODULES) || '[]');
    const quizScores = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORES) || '{}');
    const moduleProgress = JSON.parse(localStorage.getItem(STORAGE_KEYS.MODULE_PROGRESS) || '{}');
    return { completed, quizScores, moduleProgress };
  } catch (e) {
    return { completed: [], quizScores: {}, moduleProgress: {} };
  }
};

export const markModuleCompleted = (moduleId) => {
  try {
    const progress = getStoredProgress();
    if (!progress.completed.includes(moduleId)) {
      progress.completed.push(moduleId);
      localStorage.setItem(STORAGE_KEYS.COMPLETED_MODULES, JSON.stringify(progress.completed));
    }
    return progress.completed;
  } catch (e) {
    console.error('Failed to mark module completed', e);
    return [];
  }
};

export const saveQuizScore = (moduleId, score, total) => {
  try {
    const progress = getStoredProgress();
    progress.quizScores[moduleId] = {
      score,
      total,
      percentage: Math.round((score / total) * 100),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(progress.quizScores));
    
    // Automatically mark module completed if score >= 70%
    if ((score / total) >= 0.7 && !progress.completed.includes(moduleId)) {
      markModuleCompleted(moduleId);
    }
    
    return progress.quizScores;
  } catch (e) {
    console.error('Failed to save quiz score', e);
    return {};
  }
};

export const resetAllProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.COMPLETED_MODULES);
    localStorage.removeItem(STORAGE_KEYS.QUIZ_SCORES);
    localStorage.removeItem(STORAGE_KEYS.MODULE_PROGRESS);
    return { completed: [], quizScores: {}, moduleProgress: {} };
  } catch (e) {
    console.error('Failed to reset progress', e);
    return { completed: [], quizScores: {}, moduleProgress: {} };
  }
};
