import React, { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import MathText from './MathText.jsx';

export default function TutorDrawer({ open, onClose, question, selectedAnswer }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!open || !question) return;
    let cancelled = false;
    setMessages([]);
    setLoading(true);

    fetch('/api/tutor/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, selectedAnswer }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const text = data.tip ? `${data.reply}\n\n${data.tip}` : data.reply;
        setMessages([{ role: 'tutor', text }]);
      })
      .catch(() => {
        if (!cancelled) {
          setMessages([{ role: 'tutor', text: question.explanation || 'Let us review this step by step.' }]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, question, selectedAnswer]);

  useEffect(() => {
    if (!open || !bodyRef.current) return;
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, loading, open]);

  if (!open) return null;

  const handleAsk = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'student', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, selectedAnswer, followUpMessage: trimmed }),
      });
      const data = await res.json();
      const text = data.tip ? `${data.reply}\n\n${data.tip}` : data.reply;
      setMessages((prev) => [...prev, { role: 'tutor', text }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'tutor', text: 'Could not reach the tutor right now—try again in a moment.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Hannah's Study Coach">
      <div className="drawer-sheet drawer-sheet--tutor" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <div className="sheet-handle-wrap" aria-hidden="true">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-title-row">
            <div className="sheet-title-group">
              <Sparkles size={18} color="#d97724" />
              <strong className="sheet-title">Hannah's Study Coach</strong>
            </div>
            <button type="button" className="pill-btn" onClick={onClose} aria-label="Close tutor">
              <X size={16} /> Close
            </button>
          </div>
        </div>

        <div className="sheet-body sheet-body--chat" ref={bodyRef}>
          <div className="chat-thread">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble ${m.role}`}>
                <div className="math-content chat-bubble-body">
                  <MathText text={m.text} />
                </div>
              </div>
            ))}
            {loading && <div className="chat-bubble tutor">Thinking through the steps...</div>}
          </div>
        </div>

        <div className="sheet-footer">
          <form className="chat-form" onSubmit={handleAsk}>
            <input
              className="chat-input"
              placeholder="Ask why, or ask for another example..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              className="primary-btn chat-send-btn"
              type="submit"
              disabled={loading || !input.trim()}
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
