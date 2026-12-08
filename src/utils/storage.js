const STORAGE_KEY = 'hannahs_study_guide_v1';

const todayISO = () => new Date().toISOString().slice(0, 10);

const defaultState = () => ({
  dailyGoal: 10,
  streak: 0,
  lastActiveDate: null,
  todayCount: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  missedQuestions: [], // full question objects for Quick Fix
  sessions: [], // { date, exam, subject, correctCount, totalCount, percentage, gradeOrPace, passedForUni }
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const today = todayISO();
    if (parsed.lastActiveDate !== today) {
      return { ...defaultState(), ...parsed, todayCount: 0 };
    }
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function recordQuestionAttempt(question, isCorrect) {
  const state = loadProgress();
  const today = todayISO();

  let newStreak = state.streak;
  if (state.lastActiveDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    newStreak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
  }

  let missed = [...state.missedQuestions];
  if (!isCorrect) {
    if (!missed.some((q) => q.id === question.id)) {
      missed.unshift(question);
      missed = missed.slice(0, 25);
    }
  } else {
    missed = missed.filter((q) => q.id !== question.id);
  }

  const next = {
    ...state,
    streak: newStreak,
    lastActiveDate: today,
    todayCount: state.todayCount + 1,
    totalAnswered: state.totalAnswered + 1,
    totalCorrect: state.totalCorrect + (isCorrect ? 1 : 0),
    missedQuestions: missed,
  };
  saveProgress(next);
  return next;
}

export function recordSessionResult(sessionSummary) {
  const state = loadProgress();
  const next = {
    ...state,
    sessions: [
      {
        ...sessionSummary,
        timestamp: new Date().toISOString(),
      },
      ...state.sessions,
    ].slice(0, 40),
  };
  saveProgress(next);
  return next;
}

export function resetProgress() {
  const fresh = defaultState();
  saveProgress(fresh);
  return fresh;
}
