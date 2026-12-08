import React from 'react';
import { Flag, Grid3X3, X } from 'lucide-react';

export default function QuestionGridDrawer({
  open,
  onClose,
  questions,
  currentIndex,
  answers,
  flagged,
  onSelectIndex,
}) {
  if (!open) return null;

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const flaggedCount = questions.filter((q) => Boolean(flagged[q.id])).length;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div
        className="drawer-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Question Navigator"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <div className="sheet-handle-wrap" aria-hidden="true">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-title-row">
            <div className="sheet-title-group">
              <Grid3X3 size={18} color="#244b7a" />
              <strong className="sheet-title">Question Navigator</strong>
            </div>
            <button type="button" className="pill-btn" onClick={onClose}>
              <X size={16} /> Close
            </button>
          </div>
          <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 8 }}>
            <span>Answered: <strong>{answeredCount}/{questions.length}</strong></span>
            <span>Flagged: <strong>{flaggedCount}</strong></span>
          </div>
        </div>

        <div className="sheet-body">
          <div className="q-nav-grid">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]);
              const isFlagged = Boolean(flagged[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`q-nav-cell ${isCurrent ? 'is-current' : ''} ${isAnswered ? 'is-answered' : ''} ${isFlagged ? 'is-flagged' : ''}`}
                  onClick={() => {
                    onSelectIndex(idx);
                    onClose();
                  }}
                >
                  <span>{idx + 1}</span>
                  {isFlagged && <Flag size={10} className="q-nav-flag" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
