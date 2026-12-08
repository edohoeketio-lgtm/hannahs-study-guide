import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import MathText from './components/MathText.jsx';
import TutorDrawer from './components/TutorDrawer.jsx';
import StudyAssistantDrawer from './components/StudyAssistantDrawer.jsx';
import StudyCalendarView from './components/StudyCalendarView.jsx';
import ParentSnapshotModal from './components/ParentSnapshotModal.jsx';
import { loadProgress, recordQuestionAttempt, recordSessionResult, resetProgress } from './utils/storage.js';

const EXAMS = [
  {
    id: 'jamb',
    name: 'JAMB (UTME)',
    badge: 'CBT · Scored /400',
    desc: '180 MCQs across 4 subjects. Target 200+ for university admission.',
  },
  {
    id: 'waec',
    name: 'WAEC (WASSCE)',
    badge: 'Objective + Theory · A1–F9',
    desc: 'Aim for A1–C6 Credits (50%+) in your core & track subjects.',
  },
  {
    id: 'neco',
    name: 'NECO (SSCE)',
    badge: 'Objective + Theory · A1–F9',
    desc: 'Practice Paper I & II with instant marking-scheme coaching.',
  },
];

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'subjects' | 'study' | 'verdict'
  const [selectedExam, setSelectedExam] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [studyMode, setStudyMode] = useState('practice'); // 'practice' | 'exam'
  const [paperType, setPaperType] = useState('mcq'); // 'mcq' | 'theory'
  const [questionCountMode, setQuestionCountMode] = useState('20'); // '10' | '20' | 'full'

  const [subjectsCatalog, setSubjectsCatalog] = useState([]);
  const [health, setHealth] = useState(null);
  const [progress, setProgress] = useState(() => loadProgress());

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: 'A' | ... }
  const [revealed, setRevealed] = useState({}); // { [questionId]: true }
  const [showHint, setShowHint] = useState(false);

  const [theoryText, setTheoryText] = useState('');
  const [theoryGrade, setTheoryGrade] = useState(null);
  const [gradingTheory, setGradingTheory] = useState(false);

  const [verdict, setVerdict] = useState(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const [tutorOpen, setTutorOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [parentOpen, setParentOpen] = useState(false);

  useEffect(() => {
    fetch('/api/subjects')
      .then((r) => r.json())
      .then((d) => setSubjectsCatalog(d.subjects || []))
      .catch(() => {});

    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setHealth(d))
      .catch(() => {});
  }, []);

  // Optional calm countdown in Exam Simulation Mode
  useEffect(() => {
    if (screen !== 'study' || studyMode !== 'exam' || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [screen, studyMode, secondsLeft]);

  const startSubjectSession = async (subjectObj, forcedType = null, forcedExam = null) => {
    const examToUse = forcedExam || selectedExam || 'jamb';
    const qType = examToUse === 'jamb' ? 'mcq' : forcedType || paperType;
    setSelectedExam(examToUse);
    setPaperType(qType);
    setSelectedSubject(subjectObj);
    setLoadingQuestions(true);
    setAnswers({});
    setRevealed({});
    setShowHint(false);
    setTheoryText('');
    setTheoryGrade(null);
    setCurrentIndex(0);
    setVerdict(null);

    const resolvedLimit =
      qType === 'theory'
        ? 4
        : questionCountMode === 'full'
          ? examToUse === 'jamb' && subjectObj.slug === 'english'
            ? 60
            : 40
          : Number(questionCountMode) || 20;

    try {
      const res = await fetch(
        `/api/questions?exam=${encodeURIComponent(examToUse)}&subject=${encodeURIComponent(subjectObj.slug)}&type=${encodeURIComponent(qType)}&limit=${resolvedLimit}`
      );
      const data = await res.json();
      const qs = data.questions || [];
      setQuestions(qs);
      setSecondsLeft(studyMode === 'exam' ? Math.max(120, qs.length * 40) : 0);
      setScreen('study');
    } finally {
      setLoadingQuestions(false);
    }
  };

  const startQuickFix = () => {
    const missed = progress.missedQuestions || [];
    if (missed.length === 0) return;
    setSelectedExam(missed[0].exam || 'jamb');
    setSelectedSubject({ slug: 'quick-fix', name: 'Quick Fix Review' });
    setStudyMode('practice');
    setQuestions(missed.slice(0, 8));
    setAnswers({});
    setRevealed({});
    setShowHint(false);
    setTheoryText('');
    setTheoryGrade(null);
    setCurrentIndex(0);
    setVerdict(null);
    setScreen('study');
  };

  const startSessionMissedReview = () => {
    if (!verdict?.sessionMissed?.length) return;
    setStudyMode('practice');
    setQuestions(verdict.sessionMissed);
    setAnswers({});
    setRevealed({});
    setShowHint(false);
    setTheoryText('');
    setTheoryGrade(null);
    setCurrentIndex(0);
    setVerdict(null);
    setScreen('study');
  };

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (letter) => {
    if (!currentQuestion) return;
    if (studyMode === 'practice' && revealed[currentQuestion.id]) return;

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: letter }));

    if (studyMode === 'practice') {
      setRevealed((prev) => ({ ...prev, [currentQuestion.id]: true }));
      const isCorrect = letter === currentQuestion.correctAnswer;
      const updated = recordQuestionAttempt(currentQuestion, isCorrect);
      setProgress(updated);
    }
  };

  const handleGradeTheory = async () => {
    if (!currentQuestion) return;
    setGradingTheory(true);
    try {
      const res = await fetch('/api/tutor/grade-theory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: currentQuestion, studentAnswer: theoryText }),
      });
      const data = await res.json();
      setTheoryGrade(data);
      const isCredit = data.score >= Math.ceil((data.maxMarks || 6) * 0.5);
      const updated = recordQuestionAttempt(currentQuestion, isCredit);
      setProgress(updated);
    } finally {
      setGradingTheory(false);
    }
  };

  const finishSession = async () => {
    let correctCount = 0;
    const mcqQuestions = questions.filter((q) => q.type !== 'theory');
    const sessionMissed = [];

    if (studyMode === 'exam') {
      for (const q of mcqQuestions) {
        const isCorrect = answers[q.id] === q.correctAnswer;
        if (isCorrect) correctCount += 1;
        else sessionMissed.push(q);
        recordQuestionAttempt(q, isCorrect);
      }
      setProgress(loadProgress());
    } else {
      for (const q of mcqQuestions) {
        if (answers[q.id] === q.correctAnswer) correctCount += 1;
        else sessionMissed.push(q);
      }
    }

    const totalCount = Math.max(1, mcqQuestions.length);
    const res = await fetch('/api/grade-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        exam: selectedExam,
        correctCount,
        totalCount,
      }),
    });
    const graded = await res.json();
    setVerdict({
      ...graded,
      correctCount,
      missedCount: sessionMissed.length,
      totalCount: mcqQuestions.length,
      sessionMissed,
    });
    const updated = recordSessionResult({
      ...graded,
      subject: selectedSubject?.slug,
      subjectLabel: selectedSubject?.name,
    });
    setProgress(updated);
    setScreen('verdict');
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setShowHint(false);
      setTheoryText('');
      setTheoryGrade(null);
    } else if (currentQuestion?.type === 'theory') {
      setScreen('home');
    } else {
      finishSession();
    }
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const goalPct = Math.min(100, Math.round((progress.todayCount / progress.dailyGoal) * 100));
  const goalReached = goalPct >= 100;
  const remainingGoal = Math.max(0, progress.dailyGoal - progress.todayCount);

  const coreSubjects = subjectsCatalog.filter((s) => s.track === 'Core');
  const electiveSubjects = subjectsCatalog.filter((s) => s.track !== 'Core');

  // Pick a subtle recommended next subject for 1-tap jump-in on Home
  const recentSlugs = new Set((progress.sessions || []).slice(0, 2).map((s) => s.subject));
  const recommendedSubject =
    subjectsCatalog.find((s) => !recentSlugs.has(s.slug)) || subjectsCatalog[0] || null;

  const isPracticeRevealed = Boolean(
    currentQuestion && studyMode === 'practice' && revealed[currentQuestion.id]
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-title">Hannah's Study Guide</span>
          <span className="brand-sub">Calm, focused prep for JAMB · WAEC · NECO</span>
        </div>
        {screen !== 'home' ? (
          <button
            type="button"
            className="pill-btn"
            onClick={() => setScreen(screen === 'study' ? 'subjects' : 'home')}
          >
            <ArrowLeft size={15} /> Back
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <button type="button" className="pill-btn" onClick={() => setAssistantOpen(true)}>
              <Bot size={15} color="#1b6b4a" /> Assistant
            </button>
            <button type="button" className="pill-btn" onClick={() => setParentOpen(true)}>
              <ShieldCheck size={15} color="#244b7a" /> Parent
            </button>
          </div>
        )}
      </header>

      {screen === 'home' && (
        <main className="home-main">
          <section className={`hero-card goal-card ${goalReached ? 'is-complete' : ''}`}>
            <div className="goal-header-row">
              <h1 className="hero-greeting">Hey Hannah 👋</h1>
              <span className={`goal-pct-pill ${goalReached ? 'is-complete' : ''}`}>{goalPct}%</span>
            </div>
            <p className="hero-sub">
              {goalReached
                ? 'Daily goal smashed! 🎉 Steady wins add up—keep going or take a bow.'
                : `Just ${remainingGoal} more ${remainingGoal === 1 ? 'question' : 'questions'} to hit today's calm goal.`}
            </p>
            <div className="goal-row">
              <span>
                Today's Goal: {progress.todayCount} / {progress.dailyGoal} questions
              </span>
              <span className="streak-pill">
                <Flame size={15} /> {progress.streak}-day streak
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${goalPct}%` }} />
            </div>
          </section>

          {recommendedSubject && (
            <button
              type="button"
              className="recommended-card"
              onClick={() =>
                startSubjectSession(recommendedSubject, null, recommendedSubject.exams?.[0] || 'jamb')
              }
            >
              <div className="recommended-body">
                <span className="recommended-eyebrow">Recommended next</span>
                <div className="recommended-title">
                  <span>{recommendedSubject.icon || '📘'}</span>
                  <span>{recommendedSubject.name}</span>
                  <span className="recommended-exam-tag">
                    {(recommendedSubject.exams?.[0] || 'jamb').toUpperCase()}
                  </span>
                </div>
              </div>
              <ArrowRight size={18} color="#1b6b4a" />
            </button>
          )}

          {subjectsCatalog.length > 0 && (
            <section className="quick-subjects-section" aria-label="Quick subject jump-in">
              <div className="section-label">Your 9 Subjects · 1-Tap Jump-In</div>
              <div className="quick-subjects-strip">
                {subjectsCatalog.map((subj) => (
                  <button
                    key={subj.slug}
                    type="button"
                    className="quick-subject-chip"
                    onClick={() => startSubjectSession(subj, null, subj.exams?.[0] || 'jamb')}
                  >
                    <span className="quick-subject-icon">{subj.icon || '📘'}</span>
                    <span className="quick-subject-name">{subj.name}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <div className="section-label">Choose Your Exam</div>
          <div className="exam-stack">
            {EXAMS.map((exam) => (
              <button
                key={exam.id}
                type="button"
                className={`exam-card ${exam.id}`}
                onClick={() => {
                  setSelectedExam(exam.id);
                  setPaperType('mcq');
                  setScreen('subjects');
                }}
              >
                <div className="exam-card-body">
                  <span className={`exam-badge ${exam.id}`}>{exam.badge}</span>
                  <h2 className="exam-title">{exam.name}</h2>
                  <p className="exam-desc">{exam.desc}</p>
                </div>
                <ArrowRight size={20} color="#5c635e" className="exam-card-arrow" />
              </button>
            ))}
          </div>

          {progress.missedQuestions.length > 0 && (
            <button type="button" className="quick-fix-banner" onClick={startQuickFix}>
              <div className="quick-fix-body">
                <div className="quick-fix-title">
                  <Wrench size={16} color="#d97724" /> Quick Fix ({progress.missedQuestions.length} tricky ones)
                </div>
                <div className="quick-fix-sub">Clear the questions you missed earlier in 2 minutes.</div>
              </div>
              <ArrowRight size={18} color="#d97724" />
            </button>
          )}

          <button
            type="button"
            className="recommended-card"
            style={{ marginTop: 14, width: '100%', textAlign: 'left' }}
            onClick={() => setScreen('calendar')}
          >
            <div className="recommended-body">
              <div className="recommended-eyebrow">Weekly Planner</div>
              <div className="recommended-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CalendarDays size={16} color="#1b6b4a" /> My Study Calendar
              </div>
            </div>
            <ArrowRight size={18} color="#1b6b4a" />
          </button>
        </main>
      )}

      {screen === 'calendar' && (
        <StudyCalendarView
          subjectsCatalog={subjectsCatalog}
          onStartScheduled={(ex, slug) => {
            const subj = subjectsCatalog.find((s) => s.slug === slug) || { slug, name: slug };
            startSubjectSession(subj, 'mcq', ex);
          }}
        />
      )}

      {screen === 'subjects' && (
        <main className="subjects-main">
          <div className="subjects-header">
            <span className={`exam-badge ${selectedExam}`}>{selectedExam?.toUpperCase()}</span>
            <h1 className="hero-greeting">Pick a Subject</h1>
          </div>

          <div className="mode-toggle">
            <button
              type="button"
              className={`mode-btn ${studyMode === 'practice' ? 'active' : ''}`}
              onClick={() => setStudyMode('practice')}
            >
              Calm Practice (Hints + Tutor)
            </button>
            <button
              type="button"
              className={`mode-btn ${studyMode === 'exam' ? 'active' : ''}`}
              onClick={() => setStudyMode('exam')}
            >
              Exam Mode (Timed)
            </button>
          </div>

          {selectedExam !== 'jamb' && (
            <div className="mode-toggle">
              <button
                type="button"
                className={`mode-btn ${paperType === 'mcq' ? 'active' : ''}`}
                onClick={() => setPaperType('mcq')}
              >
                Paper I: Objective (MCQ)
              </button>
              <button
                type="button"
                className={`mode-btn ${paperType === 'theory' ? 'active' : ''}`}
                onClick={() => setPaperType('theory')}
              >
                Paper II: Essay / Theory
              </button>
            </div>
          )}

          {(selectedExam === 'jamb' || paperType === 'mcq') && (
            <div className="mode-toggle" style={{ gridTemplateColumns: '1fr 1fr 1.25fr' }}>
              <button
                type="button"
                className={`mode-btn ${questionCountMode === '10' ? 'active' : ''}`}
                onClick={() => setQuestionCountMode('10')}
              >
                10 Qs · Quick
              </button>
              <button
                type="button"
                className={`mode-btn ${questionCountMode === '20' ? 'active' : ''}`}
                onClick={() => setQuestionCountMode('20')}
              >
                20 Qs · Standard
              </button>
              <button
                type="button"
                className={`mode-btn ${questionCountMode === 'full' ? 'active' : ''}`}
                onClick={() => setQuestionCountMode('full')}
              >
                {selectedExam === 'jamb' ? 'Full Paper (40–60)' : 'Full Paper (40)'}
              </button>
            </div>
          )}

          {loadingQuestions ? (
            <div className="hero-card">Loading past questions...</div>
          ) : (
            <div className="subject-groups">
              {coreSubjects.length > 0 && (
                <section className="subject-group">
                  <div className="section-label">Core Subjects</div>
                  <div className="subject-grid">
                    {coreSubjects.map((subj) => {
                      const hasTheory = subj.exams?.includes('waec') || subj.exams?.includes('neco');
                      return (
                        <button
                          key={subj.slug}
                          type="button"
                          className="subject-card"
                          onClick={() => startSubjectSession(subj)}
                        >
                          <div className="subject-card-top">
                            <span className="subject-icon">{subj.icon || '📘'}</span>
                            <span className="subject-track-tag">{subj.track}</span>
                          </div>
                          <span className="subject-name">{subj.name}</span>
                          <div className="exam-support-pills">
                            {subj.exams?.includes('jamb') && <span className="support-pill is-jamb">JAMB</span>}
                            {hasTheory && <span className="support-pill is-theory">WAEC/NECO · Paper II</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {electiveSubjects.length > 0 && (
                <section className="subject-group">
                  <div className="section-label">Commercial, Humanities & Tech</div>
                  <div className="subject-grid">
                    {electiveSubjects.map((subj) => {
                      const hasTheory = subj.exams?.includes('waec') || subj.exams?.includes('neco');
                      return (
                        <button
                          key={subj.slug}
                          type="button"
                          className="subject-card"
                          onClick={() => startSubjectSession(subj)}
                        >
                          <div className="subject-card-top">
                            <span className="subject-icon">{subj.icon || '📘'}</span>
                            <span className="subject-track-tag">{subj.track}</span>
                          </div>
                          <span className="subject-name">{subj.name}</span>
                          <div className="exam-support-pills">
                            {subj.exams?.includes('jamb') && <span className="support-pill is-jamb">JAMB</span>}
                            {hasTheory && <span className="support-pill is-theory">WAEC/NECO · Paper II</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
      )}

      {screen === 'study' && currentQuestion && (
        <main className="study-main">
          <div className="study-progress-wrap" aria-label={`Question ${currentIndex + 1} of ${questions.length}`}>
            <div className="study-progress-bar">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isRev = studyMode === 'practice' && revealed[q.id];
                const isCorrect = isRev && answers[q.id] === q.correctAnswer;
                const isWrong = isRev && answers[q.id] !== q.correctAnswer;
                const isAnswered = studyMode === 'exam' && Boolean(answers[q.id]);

                const segClasses = [
                  'study-progress-segment',
                  isCurrent ? 'is-current' : '',
                  isCorrect ? 'is-correct' : '',
                  isWrong ? 'is-wrong' : '',
                  isAnswered ? 'is-answered' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return <span key={q.id || idx} className={segClasses} />;
              })}
            </div>
          </div>

          <div className="question-card">
            <div className="question-meta">
              <span className="question-meta-left">
                {selectedExam?.toUpperCase()} · {selectedSubject?.name} ({currentIndex + 1}/{questions.length})
              </span>
              {studyMode === 'exam' ? (
                <span className="question-timer">
                  <Clock size={14} /> {formatTimer(secondsLeft)}
                </span>
              ) : (
                <span className="question-meta-right">
                  {currentQuestion.year} · {currentQuestion.topic}
                </span>
              )}
            </div>

            <div className="question-text math-content">
              <MathText text={currentQuestion.question} />
            </div>

            {currentQuestion.type !== 'theory' ? (
              <>
                <div className="options-list">
                  {Object.entries(currentQuestion.options || {}).map(([letter, text]) => {
                    const isSelected = answers[currentQuestion.id] === letter;
                    const isRight = letter === currentQuestion.correctAnswer;

                    let stateClass = '';
                    if (isPracticeRevealed) {
                      if (isRight) stateClass = 'correct';
                      else if (isSelected) stateClass = 'wrong';
                    } else if (isSelected) {
                      stateClass = 'selected';
                    }

                    return (
                      <button
                        key={letter}
                        type="button"
                        className={`option-btn ${stateClass}`}
                        onClick={() => handleSelectOption(letter)}
                      >
                        <span className="option-letter">{letter}</span>
                        <span className="option-text math-content">
                          <MathText text={text} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {showHint && !revealed[currentQuestion.id] && (
                  <div className="feedback-box review">
                    <strong>Hint:</strong>{' '}
                    <div className="feedback-body math-content">
                      <MathText text={currentQuestion.hint} />
                    </div>
                  </div>
                )}

                {isPracticeRevealed && (
                  <div
                    className={`feedback-box ${
                      answers[currentQuestion.id] === currentQuestion.correctAnswer ? 'pass' : 'review'
                    }`}
                  >
                    <strong>
                      {answers[currentQuestion.id] === currentQuestion.correctAnswer
                        ? 'Spot on, Hannah! 🎉'
                        : `Not quite — the answer is ${currentQuestion.correctAnswer}.`}
                    </strong>
                    <div className="feedback-body math-content">
                      <MathText text={currentQuestion.explanation} />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <textarea
                  className="theory-textarea"
                  placeholder="Write your WAEC/NECO theory answer here..."
                  value={theoryText}
                  onChange={(e) => setTheoryText(e.target.value)}
                />

                {showHint && (
                  <div className="feedback-box review">
                    <strong>Hint:</strong>{' '}
                    <div className="feedback-body math-content">
                      <MathText text={currentQuestion.hint} />
                    </div>
                  </div>
                )}

                {theoryGrade && (
                  <div className="feedback-box pass theory-grade-box">
                    <strong>
                      Score: {theoryGrade.score} / {theoryGrade.maxMarks} marks
                    </strong>
                    <p className="theory-feedback-text">{theoryGrade.feedback}</p>
                    {theoryGrade.improvements?.length > 0 && (
                      <div className="theory-improvements">
                        <strong>Key marking points to include:</strong>
                        <ul className="theory-improvements-list">
                          {theoryGrade.improvements.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="theory-sample-answer math-content">
                      <strong>Model A1 Answer:</strong> {theoryGrade.sampleAnswer}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="sticky-study-bar">
            <div className="sticky-study-inner">
              {currentQuestion.type !== 'theory' ? (
                <>
                  {studyMode === 'practice' && !revealed[currentQuestion.id] && (
                    <button
                      type="button"
                      className="secondary-btn sticky-secondary-btn"
                      onClick={() => setShowHint((h) => !h)}
                    >
                      <Lightbulb size={16} color="#d97724" /> {showHint ? 'Hide Hint' : 'Hint'}
                    </button>
                  )}

                  {isPracticeRevealed && (
                    <button
                      type="button"
                      className="secondary-btn sticky-secondary-btn"
                      onClick={() => setTutorOpen(true)}
                    >
                      <Sparkles size={16} color="#d97724" /> Ask AI Tutor
                    </button>
                  )}

                  {studyMode === 'exam' && (
                    <span className="sticky-exam-status">
                      {Object.keys(answers).length}/{questions.length} answered
                    </span>
                  )}

                  <button
                    type="button"
                    className="primary-btn sticky-primary-btn"
                    onClick={handleNext}
                    disabled={studyMode === 'practice' && !revealed[currentQuestion.id]}
                  >
                    {currentIndex < questions.length - 1 ? 'Next Question' : 'See If I Passed'}{' '}
                    <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="secondary-btn sticky-secondary-btn"
                    onClick={() => setShowHint((h) => !h)}
                  >
                    <Lightbulb size={16} color="#d97724" /> {showHint ? 'Hide Hint' : 'Hint'}
                  </button>
                  {!theoryGrade ? (
                    <button
                      type="button"
                      className="primary-btn sticky-primary-btn"
                      onClick={handleGradeTheory}
                      disabled={gradingTheory}
                    >
                      <Sparkles size={16} /> {gradingTheory ? 'Grading...' : 'Grade My Answer'}
                    </button>
                  ) : (
                    <button type="button" className="primary-btn sticky-primary-btn" onClick={handleNext}>
                      {currentIndex < questions.length - 1 ? 'Next Theory Question' : 'Done'}{' '}
                      <ArrowRight size={16} />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </main>
      )}

      {screen === 'verdict' && verdict && (
        <main className="verdict-main">
          <div className="verdict-card">
            <CheckCircle2
              size={42}
              color={verdict.passedForUni ? '#1b7a4b' : '#b4690e'}
              style={{ marginBottom: 6 }}
            />
            <div className="verdict-exam-label">
              {verdict.exam.toUpperCase()} · {selectedSubject?.name}
            </div>
            <div className="verdict-score">
              {verdict.grade ? `${verdict.grade} (${verdict.percentage}%)` : `${verdict.projectedScore}/400`}
            </div>
            <div className="verdict-label">{verdict.label}</div>
            <p className="verdict-copy">{verdict.verdict}</p>

            <div className="verdict-breakdown">
              <div className="breakdown-stat is-correct">
                <div className="breakdown-val">{verdict.correctCount ?? 0}</div>
                <div className="breakdown-lbl">Correct</div>
              </div>
              <div className="breakdown-stat is-missed">
                <div className="breakdown-val">{verdict.missedCount ?? 0}</div>
                <div className="breakdown-lbl">Missed</div>
              </div>
            </div>

            <div className="action-row verdict-actions">
              <button
                type="button"
                className="secondary-btn review-missed-btn"
                onClick={() => setAssistantOpen(true)}
              >
                <Bot size={15} color="#1b6b4a" /> AI Study Summary & Tips
              </button>
              {verdict.sessionMissed?.length > 0 && (
                <button
                  type="button"
                  className="secondary-btn review-missed-btn"
                  onClick={startSessionMissedReview}
                >
                  <Wrench size={15} color="#d97724" /> Review Missed Questions ({verdict.sessionMissed.length})
                </button>
              )}
              <button type="button" className="secondary-btn" onClick={() => startSubjectSession(selectedSubject)}>
                <RotateCcw size={15} /> Practice Again
              </button>
              <button type="button" className="primary-btn" onClick={() => setScreen('home')}>
                <BookOpen size={15} /> Back Home
              </button>
            </div>
          </div>
        </main>
      )}

      <footer className="footer-link">Made with ❤️ for Hannah · Daily steady wins</footer>

      <TutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        question={currentQuestion}
        selectedAnswer={answers[currentQuestion?.id]}
      />

      <StudyAssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        progress={progress}
      />

      <ParentSnapshotModal
        open={parentOpen}
        onClose={() => setParentOpen(false)}
        progress={progress}
        health={health}
        onResetProgress={() => setProgress(resetProgress())}
      />
    </div>
  );
}
