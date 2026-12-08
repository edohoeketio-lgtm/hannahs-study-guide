import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Shield, X } from 'lucide-react';
import MathText from './MathText.jsx';

const QUICK_PROMPTS = [
  'Teach me what I missed',
  'Give me a textbook summary',
  'What should I do better?',
];

export default function StudyAssistantDrawer({ open, onClose, progress }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef(null);

  const buildProgressSummary = () => {
    const accuracy =
      progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;
    const missedTopics = Array.from(
      new Set((progress.missedQuestions || []).map((q) => `${q.subject}: ${q.topic}`))
    );
    const missedDetails = (progress.missedQuestions || []).slice(0, 4).map((q) => ({
      exam: q.exam,
      subject: q.subject,
      topic: q.topic,
      question: q.question,
      explanation: q.explanation,
    }));
    const recentSessions = (progress.sessions || []).slice(0, 5).map((s) => ({
      exam: s.exam,
      subject: s.subjectLabel || s.subject,
      percentage: s.percentage,
      gradeOrPace: s.grade || `${s.projectedScore}/400`,
    }));
    return {
      totalAnswered: progress.totalAnswered || 0,
      accuracy,
      streak: progress.streak || 0,
      missedTopics,
      missedDetails,
      recentSessions,
    };
  };

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setMessages([]);
    setLoading(true);

    fetch('/api/assistant/coach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progressSummary: buildProgressSummary(), mode: 'summary' }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setMessages([{ role: 'tutor', text: data.reply || 'Ready to help you review and level up!' }]);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMessages([{ role: 'tutor', text: 'Ask me for a topic summary, or ask where you can improve!' }]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, loading, open]);

  if (!open) return null;

  const sendPrompt = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'student', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          progressSummary: buildProgressSummary(),
          userMessage: trimmed,
          mode: 'chat',
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'tutor', text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'tutor', text: 'Could not reach the Study Assistant right now—try again in a moment.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div
        className="drawer-sheet drawer-sheet--tutor"
        role="dialog"
        aria-modal="true"
        aria-label="Hannah's AI Study Assistant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <div className="sheet-handle-wrap" aria-hidden="true">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-title-row">
            <div className="sheet-title-group">
              <Bot size={18} color="#1b6b4a" />
              <strong className="sheet-title">AI Study Assistant</strong>
            </div>
            <button type="button" className="pill-btn" onClick={onClose} aria-label="Close assistant">
              <X size={16} /> Close
            </button>
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              marginTop: 6,
            }}
          >
            <Shield size={12} color="#1b6b4a" />
            <span>Summaries, mistake patterns & study tips — never spoils test answers</span>
          </div>
        </div>

        <div className="sheet-body sheet-body--chat">
          <div className="chat-thread">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble ${m.role}`}>
                <div className="chat-bubble-body math-content">
                  <MathText text={m.text} />
                </div>
              </div>
            ))}
            {loading && <div className="chat-bubble tutor">Analyzing your study patterns...</div>}
            <div ref={threadEndRef} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                className="pill-btn"
                style={{ fontSize: '0.76rem', padding: '6px 10px' }}
                onClick={() => sendPrompt(qp)}
                disabled={loading}
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        <div className="sheet-footer">
          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              className="chat-input"
              placeholder="Ask for a topic summary or study tip..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              className="primary-btn chat-send-btn"
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
