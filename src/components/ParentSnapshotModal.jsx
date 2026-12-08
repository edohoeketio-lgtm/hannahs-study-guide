import React, { useState } from 'react';
import { Lock, RotateCcw, ShieldCheck, X } from 'lucide-react';

export default function ParentSnapshotModal({ open, onClose, progress, health, onResetProgress }) {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleUnlock = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/parent/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (data.ok) {
        setUnlocked(true);
      } else {
        setError('Incorrect PIN. (Default is 2026 unless changed in .env)');
      }
    } catch {
      if (pin === '2026') setUnlocked(true);
      else setError('Could not verify PIN.');
    }
  };

  const accuracy =
    progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;

  // Group recent sessions by exam + subject
  const subjectMap = {};
  for (const s of progress.sessions || []) {
    const key = `${s.exam.toUpperCase()} · ${s.subjectLabel || s.subject}`;
    if (!subjectMap[key]) subjectMap[key] = s;
  }

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Parent Progress Snapshot"
    >
      <div className="drawer-sheet drawer-sheet--parent" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <div className="sheet-handle-wrap" aria-hidden="true">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-title-row">
            <div className="sheet-title-group">
              <ShieldCheck size={18} color="#244b7a" />
              <strong className="sheet-title">Parent Progress Snapshot</strong>
            </div>
            <button type="button" className="pill-btn" onClick={onClose} aria-label="Close parent snapshot">
              <X size={16} /> Close
            </button>
          </div>
        </div>

        <div className="sheet-body">
          {!unlocked ? (
            <form className="parent-pin-form" onSubmit={handleUnlock}>
              <p className="parent-pin-hint">
                Enter your 4-digit Parent PIN to view Hannah's consistency, pass readiness, and weak spots.
              </p>
              <div className="parent-pin-row">
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  className="chat-input"
                  placeholder="Enter PIN (default: 2026)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                />
                <button className="primary-btn parent-unlock-btn" type="submit">
                  <Lock size={15} /> Unlock
                </button>
              </div>
              {error && <p className="parent-pin-error">{error}</p>}
            </form>
          ) : (
            <div className="parent-snapshot-content">
              <div className="stat-grid">
                <div className="stat-box">
                  <div className="stat-val">{progress.streak} days</div>
                  <div className="stat-lbl">Study Streak</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">
                    {progress.todayCount}/{progress.dailyGoal}
                  </div>
                  <div className="stat-lbl">Today's Micro-Goal</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">{progress.totalAnswered}</div>
                  <div className="stat-lbl">Questions Practiced</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">{accuracy}%</div>
                  <div className="stat-lbl">Overall Accuracy</div>
                </div>
              </div>

              <div className="parent-section">
                <div className="section-label">Recent Exam Readiness</div>
                {Object.keys(subjectMap).length === 0 ? (
                  <p className="parent-empty-note">
                    No completed sets yet. Once Hannah finishes a set, her JAMB /400 pace or WAEC/NECO A1–F9 grade
                    will appear here.
                  </p>
                ) : (
                  <div className="readiness-list">
                    {Object.entries(subjectMap).map(([label, s]) => (
                      <div key={label} className="readiness-row">
                        <span className="readiness-label">
                          <strong>{label}</strong>
                        </span>
                        <span className={`readiness-score ${s.passedForUni ? 'is-pass' : 'is-warn'}`}>
                          {s.grade ? `${s.grade} (${s.percentage}%)` : `${s.projectedScore}/400`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="parent-section">
                <div className="section-label">Tricky Topics in Quick Fix ({progress.missedQuestions.length})</div>
                {progress.missedQuestions.length === 0 ? (
                  <p className="parent-empty-note">All caught up — zero pending missed questions!</p>
                ) : (
                  <div className="topic-chip-list">
                    {Array.from(new Set(progress.missedQuestions.map((q) => `${q.subject}: ${q.topic}`)))
                      .slice(0, 6)
                      .map((t) => (
                        <span key={t} className="topic-chip">
                          {t}
                        </span>
                      ))}
                  </div>
                )}
              </div>

              <div className="system-status-box">
                <strong>System Status:</strong> AI Tutor ({health?.openaiConfigured ? 'OpenAI Live' : 'Built-in Fallback'})
                {' · '}Past Questions ({health?.alocConfigured ? 'ALOC Live' : 'Curated Bank'})
                {' · '}Cloud Sync ({health?.cloudSyncEnabled ? 'Live Across Devices' : 'Local Only'})
              </div>

              {onResetProgress && (
                <div style={{ paddingTop: 4 }}>
                  {!confirmReset ? (
                    <button
                      type="button"
                      className="secondary-btn"
                      style={{ width: '100%' }}
                      onClick={() => setConfirmReset(true)}
                    >
                      <RotateCcw size={15} /> Reset Test Progress (Start Fresh)
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="primary-btn"
                        style={{ background: '#b83b3b' }}
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                      >
                        Confirm Clear All
                      </button>
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
