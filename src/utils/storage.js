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

export function saveProgress(state, { sync = true } = {}) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
  if (sync && typeof fetch === 'function') {
    fetch('/api/sync/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress: state }),
    }).catch(() => {});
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
  saveProgress(fresh, { sync: false });
  if (typeof fetch === 'function') {
    fetch('/api/sync/reset', { method: 'POST' }).catch(() => {});
  }
  return fresh;
}

export async function fetchCloudSync() {
  try {
    const res = await fetch('/api/sync');
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.cloudEnabled || !data?.state) return null;

    let syncedProgress = null;
    if (data.state.progress) {
      const today = todayISO();
      const rawP = { ...defaultState(), ...data.state.progress };
      syncedProgress = rawP.lastActiveDate !== today ? { ...rawP, todayCount: 0 } : rawP;
      saveProgress(syncedProgress, { sync: false });
    }
    if (data.state.calendar) {
      saveCalendar(data.state.calendar, { sync: false });
    }
    return { progress: syncedProgress, calendar: data.state.calendar || null };
  } catch {
    return null;
  }
}

const CALENDAR_KEY = 'hannahs_study_calendar_v1';

const EMPTY_WEEK = {
  Mon: [],
  Tue: [],
  Wed: [],
  Thu: [],
  Fri: [],
  Sat: [],
  Sun: [],
};

export function loadCalendar() {
  try {
    const raw = localStorage.getItem(CALENDAR_KEY);
    if (!raw) return { ...EMPTY_WEEK };
    return { ...EMPTY_WEEK, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY_WEEK };
  }
}

export function saveCalendar(week, { sync = true } = {}) {
  try {
    localStorage.setItem(CALENDAR_KEY, JSON.stringify(week));
  } catch {
    // ignore
  }
  if (sync && typeof fetch === 'function') {
    fetch('/api/sync/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ calendar: week }),
    }).catch(() => {});
  }
}

export function createStarterCalendar() {
  const starter = {
    Mon: [
      { id: 'cal-1', exam: 'jamb', subject: 'english', subjectLabel: 'English Language', timeSlot: '4:30 PM', note: 'Lexis & Structure' },
      { id: 'cal-2', exam: 'waec', subject: 'mathematics', subjectLabel: 'Mathematics', timeSlot: '7:00 PM', note: 'Indices & Algebra' },
    ],
    Tue: [
      { id: 'cal-3', exam: 'jamb', subject: 'economics', subjectLabel: 'Economics', timeSlot: '4:30 PM', note: 'Demand & Elasticity' },
      { id: 'cal-4', exam: 'waec', subject: 'civic-education', subjectLabel: 'Civic Education', timeSlot: '7:00 PM', note: 'Human Rights & Rule of Law' },
    ],
    Wed: [
      { id: 'cal-5', exam: 'waec', subject: 'financial-accounting', subjectLabel: 'Financial Accounting', timeSlot: '4:30 PM', note: 'Control Accounts' },
      { id: 'cal-6', exam: 'neco', subject: 'digital-technology', subjectLabel: 'Digital Technology', timeSlot: '7:00 PM', note: 'DBMS & Logic Gates' },
    ],
    Thu: [
      { id: 'cal-7', exam: 'jamb', subject: 'government', subjectLabel: 'Government', timeSlot: '4:30 PM', note: 'Federalism & Constitutions' },
      { id: 'cal-8', exam: 'jamb', subject: 'crs', subjectLabel: 'CRS', timeSlot: '7:00 PM', note: 'Leadership & Prophets' },
    ],
    Fri: [
      { id: 'cal-9', exam: 'waec', subject: 'home-management', subjectLabel: 'Home Management', timeSlot: '4:30 PM', note: 'Nutrition & Family Living' },
      { id: 'cal-10', exam: 'jamb', subject: 'mathematics', subjectLabel: 'Mathematics', timeSlot: '7:00 PM', note: 'Timed Practice' },
    ],
    Sat: [
      { id: 'cal-11', exam: 'jamb', subject: 'english', subjectLabel: 'English Language', timeSlot: '10:00 AM', note: 'Full 60-Q JAMB Mock' },
    ],
    Sun: [],
  };
  saveCalendar(starter);
  return starter;
}
