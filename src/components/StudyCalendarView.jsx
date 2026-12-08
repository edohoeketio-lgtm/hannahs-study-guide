import React, { useState } from 'react';
import { CalendarDays, Play, Plus, Sparkles, Trash2 } from 'lucide-react';
import { createStarterCalendar, loadCalendar, saveCalendar } from '../utils/storage.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIME_SLOTS = ['Morning · 9:00 AM', 'Afternoon · 4:30 PM', 'Evening · 7:00 PM', 'Weekend · 11:00 AM'];

function getTodayKey() {
  const idx = new Date().getDay(); // 0=Sun..6=Sat
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][idx];
}

export default function StudyCalendarView({ subjectsCatalog, onStartScheduled }) {
  const [week, setWeek] = useState(() => loadCalendar());
  const [addingDay, setAddingDay] = useState(null);
  const [exam, setExam] = useState('jamb');
  const [subjectSlug, setSubjectSlug] = useState('english');
  const [timeSlot, setTimeSlot] = useState('4:30 PM');
  const [note, setNote] = useState('');

  const todayKey = getTodayKey();

  const handleAddBlock = (e) => {
    e.preventDefault();
    if (!addingDay) return;
    const subj = subjectsCatalog.find((s) => s.slug === subjectSlug) || subjectsCatalog[0];
    const entry = {
      id: `cal-${Date.now()}`,
      exam,
      subject: subj?.slug || subjectSlug,
      subjectLabel: subj?.name || subjectSlug,
      timeSlot: timeSlot.includes('·') ? timeSlot.split('·')[1].trim() : timeSlot,
      note: note.trim(),
    };
    const next = {
      ...week,
      [addingDay]: [...(week[addingDay] || []), entry],
    };
    setWeek(next);
    saveCalendar(next);
    setAddingDay(null);
    setNote('');
  };

  const handleRemoveBlock = (day, id) => {
    const next = {
      ...week,
      [day]: (week[day] || []).filter((item) => item.id !== id),
    };
    setWeek(next);
    saveCalendar(next);
  };

  const handleAutoBuild = () => {
    const starter = createStarterCalendar();
    setWeek(starter);
  };

  return (
    <main className="home-main">
      <div className="hero-card" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div>
            <h1 className="hero-greeting" style={{ fontSize: '1.35rem' }}>
              My Study Calendar
            </h1>
            <p className="hero-sub" style={{ marginBottom: 0 }}>
              Arrange your week at your own pace—tap any block to start studying.
            </p>
          </div>
          <CalendarDays size={26} color="#1b6b4a" />
        </div>
        <div className="action-row" style={{ marginTop: 12 }}>
          <button type="button" className="secondary-btn" onClick={handleAutoBuild}>
            <Sparkles size={15} color="#d97724" /> Auto-Fill Balanced Week
          </button>
        </div>
      </div>

      {addingDay && (
        <form className="hero-card" onSubmit={handleAddBlock} style={{ marginBottom: 14 }}>
          <div className="section-label" style={{ marginTop: 0 }}>
            Add Study Block · {addingDay}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="mode-toggle" style={{ gridTemplateColumns: '1fr 1fr 1fr', marginBottom: 0 }}>
              {['jamb', 'waec', 'neco'].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  className={`mode-btn ${exam === ex ? 'active' : ''}`}
                  onClick={() => setExam(ex)}
                >
                  {ex.toUpperCase()}
                </button>
              ))}
            </div>

            <select
              className="chat-input"
              value={subjectSlug}
              onChange={(e) => setSubjectSlug(e.target.value)}
            >
              {subjectsCatalog.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.icon} {s.name}
                </option>
              ))}
            </select>

            <select className="chat-input" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>

            <input
              className="chat-input"
              placeholder="Optional focus note (e.g. Indices, Essay Paper II)..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="action-row" style={{ marginTop: 4 }}>
              <button type="button" className="secondary-btn" onClick={() => setAddingDay(null)}>
                Cancel
              </button>
              <button type="submit" className="primary-btn">
                Save to {addingDay}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="calendar-week">
        {DAYS.map((day) => {
          const items = week[day] || [];
          const isToday = day === todayKey;
          return (
            <div key={day} className={`calendar-day-card ${isToday ? 'is-today' : ''}`}>
              <div className="calendar-day-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <strong>{day}</strong>
                  {isToday && <span className="goal-pct-pill">Today</span>}
                </div>
                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                  onClick={() => setAddingDay(day)}
                >
                  <Plus size={14} /> Add
                </button>
              </div>

              {items.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Rest day or tap Add to schedule a quick set.
                </div>
              ) : (
                <div className="calendar-items">
                  {items.map((item) => (
                    <div key={item.id} className="calendar-item">
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                          {item.exam.toUpperCase()} · {item.subjectLabel}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {item.timeSlot}
                          {item.note ? ` · ${item.note}` : ''}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="pill-btn"
                          style={{ padding: '6px 10px', background: 'var(--jamb-soft)', color: 'var(--jamb)', borderColor: 'transparent' }}
                          onClick={() => onStartScheduled(item.exam, item.subject)}
                          aria-label={`Start ${item.subjectLabel}`}
                        >
                          <Play size={13} /> Start
                        </button>
                        <button
                          type="button"
                          className="pill-btn"
                          style={{ padding: '6px 8px' }}
                          onClick={() => handleRemoveBlock(day, item.id)}
                          aria-label="Remove block"
                        >
                          <Trash2 size={13} color="#b83b3b" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
