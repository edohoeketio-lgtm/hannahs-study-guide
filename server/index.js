import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { CURATED_QUESTIONS } from './data/curatedQuestions.js';
import { CORE_TECH_QUESTIONS } from './data/questionsCoreTech.js';
import { COMMERCIAL_CIVIC_QUESTIONS } from './data/questionsCommercialCivic.js';
import { HUMANITIES_HOME_QUESTIONS } from './data/questionsHumanitiesHome.js';
import { EXPANDED_3_QUESTIONS } from './data/questionsExpanded3.js';
import { evaluateSession } from './services/gradingService.js';
import { fetchAlocQuestions } from './services/alocService.js';
import { explainQuestionWithTutor, gradeTheoryAnswer, coachStudyAssistant, adviseParentWithAI } from './services/tutorService.js';
import { loadCloudState, saveCloudState } from './services/cloudSyncService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root (and fallback to parent portfolio .env if present)
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const HANNAH_SUBJECTS = [
  { slug: 'english', name: 'English Language', track: 'Core', icon: '📖', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'mathematics', name: 'Mathematics', track: 'Core', icon: '📐', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'civic-education', name: 'Civic Education', track: 'Core', icon: '🏛️', exams: ['waec', 'neco'] },
  { slug: 'digital-technology', name: 'Digital Technology', track: 'Tech', icon: '💻', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'economics', name: 'Economics', track: 'Commercial', icon: '📊', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'financial-accounting', name: 'Financial Accounting', track: 'Commercial', icon: '🧾', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'government', name: 'Government', track: 'Humanities', icon: '⚖️', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'crs', name: 'CRS', track: 'Humanities', icon: '✝️', exams: ['jamb', 'waec', 'neco'] },
  { slug: 'home-management', name: 'Home Management', track: 'Vocational', icon: '🏡', exams: ['waec', 'neco'] },
];

// Merge all curated question banks, deduplicated by id
const ALL_QUESTIONS = Array.from(
  new Map(
    [
      ...CORE_TECH_QUESTIONS,
      ...COMMERCIAL_CIVIC_QUESTIONS,
      ...HUMANITIES_HOME_QUESTIONS,
      ...EXPANDED_3_QUESTIONS,
      ...CURATED_QUESTIONS,
    ].map((q) => [q.id, q])
  ).values()
);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY?.trim()),
    alocConfigured: Boolean(process.env.ALOC_API_KEY?.trim()),
    cloudSyncEnabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim()),
    curatedCount: ALL_QUESTIONS.length,
  });
});

app.get('/api/sync', async (_req, res) => {
  const result = await loadCloudState();
  res.json({ ok: true, ...result });
});

app.post('/api/sync/progress', async (req, res) => {
  const { progress } = req.body || {};
  if (!progress) return res.status(400).json({ error: 'Missing progress' });
  const result = await saveCloudState({ progress });
  res.json({ ok: true, ...result });
});

app.post('/api/sync/calendar', async (req, res) => {
  const { calendar } = req.body || {};
  if (!calendar) return res.status(400).json({ error: 'Missing calendar' });
  const result = await saveCloudState({ calendar });
  res.json({ ok: true, ...result });
});

app.post('/api/sync/reset', async (_req, res) => {
  const fresh = {
    dailyGoal: 10,
    streak: 0,
    lastActiveDate: null,
    todayCount: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    missedQuestions: [],
    sessions: [],
  };
  const result = await saveCloudState({ progress: fresh });
  res.json({ ok: true, progress: fresh, ...result });
});

app.get('/api/subjects', (_req, res) => {
  const counts = {};
  for (const q of ALL_QUESTIONS) {
    const key = `${q.exam}:${q.subject}`;
    counts[key] = (counts[key] || 0) + 1;
  }
  res.json({ subjects: HANNAH_SUBJECTS, counts });
});

app.get('/api/questions', async (req, res) => {
  const exam = String(req.query.exam || 'jamb').toLowerCase();
  const subject = String(req.query.subject || 'english').toLowerCase();
  const type = String(req.query.type || 'all').toLowerCase(); // 'all' | 'mcq' | 'theory'
  const limit = Math.min(60, Math.max(1, Number(req.query.limit) || 20));

  // 1. Pull matching curated questions
  let curated = ALL_QUESTIONS.filter(
    (q) => q.exam === exam && q.subject === subject && (type === 'all' || q.type === type)
  );

  // Supplement with same-subject questions from other exams if needed to reach requested set size
  if (curated.length < limit && type !== 'theory') {
    const extraSameSubject = ALL_QUESTIONS.filter(
      (q) => q.subject === subject && q.exam !== exam && q.type === 'mcq'
    );
    curated = [...curated, ...extraSameSubject];
  }

  // 2. Pull live questions from ALOC if ALOC_API_KEY is set and type allows mcq
  let liveAloc = [];
  if (type !== 'theory') {
    liveAloc = await fetchAlocQuestions({ exam, subject, limit });
  }

  // Deduplicate by question text so she never sees duplicates
  const seenText = new Set();
  const combined = [];
  for (const q of [...liveAloc, ...curated]) {
    const key = String(q.question || '').trim().toLowerCase().slice(0, 80);
    if (!key || seenText.has(key)) continue;
    seenText.add(key);
    combined.push(q);
    if (combined.length >= limit) break;
  }

  res.json({
    exam,
    subject,
    total: combined.length,
    liveSourceUsed: liveAloc.length > 0,
    questions: combined,
  });
});

app.post('/api/grade-session', (req, res) => {
  const { exam, correctCount, totalCount } = req.body || {};
  const result = evaluateSession({
    exam: String(exam || 'jamb').toLowerCase(),
    correctCount: Number(correctCount) || 0,
    totalCount: Number(totalCount) || 1,
  });
  res.json(result);
});

app.post('/api/tutor/explain', async (req, res) => {
  const { question, selectedAnswer, followUpMessage } = req.body || {};
  if (!question) {
    return res.status(400).json({ error: 'Missing question payload' });
  }
  const result = await explainQuestionWithTutor({ question, selectedAnswer, followUpMessage });
  res.json(result);
});

app.post('/api/tutor/grade-theory', async (req, res) => {
  const { question, studentAnswer } = req.body || {};
  if (!question) {
    return res.status(400).json({ error: 'Missing question payload' });
  }
  const result = await gradeTheoryAnswer({ question, studentAnswer });
  res.json(result);
});

app.post('/api/assistant/coach', async (req, res) => {
  const { progressSummary, userMessage, mode } = req.body || {};
  const result = await coachStudyAssistant({ progressSummary, userMessage, mode });
  res.json(result);
});

app.post('/api/parent/advisor', async (req, res) => {
  const { progressSummary, parentMessage, history } = req.body || {};
  const result = await adviseParentWithAI({ progressSummary, parentMessage, history });
  res.json(result);
});

app.post('/api/parent/verify', (req, res) => {
  const pin = String(req.body?.pin || '').trim();
  const expected = String(process.env.PARENT_PIN || '2026').trim();
  res.json({ ok: pin === expected });
});

// Serve built React app in production
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) res.status(404).send('Run npm run build first.');
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Hannah's Study Guide API running on http://localhost:${PORT} (${ALL_QUESTIONS.length} curated questions loaded)`);
  });
}

export default app;
