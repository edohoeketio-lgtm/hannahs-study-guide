/**
 * Past Questions Service — integrates ALOC Station API (v1 X-API-Key)
 * when ALOC_API_KEY is configured, and seamlessly combines/falls back to the curated bank.
 */

const ALOC_SUBJECT_MAP = {
  english: 'english',
  mathematics: 'mathematics',
  economics: 'economics',
  'financial-accounting': 'accounting',
  'civic-education': 'civic-education',
  government: 'government',
  'home-management': 'home-management',
  crs: 'crk',
  'digital-technology': 'data-processing',
};

function cleanHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/<sup>(.*?)<\/sup>/gi, '^($1)')
    .replace(/<sub>(.*?)<\/sub>/gi, '_($1)')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeAlocQuestion(item, exam, subject, idx) {
  const options = item.options || item.option || {};
  const normalizedOptions = {
    A: cleanHtml(options.A || options.a || ''),
    B: cleanHtml(options.B || options.b || ''),
    C: cleanHtml(options.C || options.c || ''),
    D: cleanHtml(options.D || options.d || ''),
  };

  const questionText = cleanHtml(item.text || item.question || '');
  if (!questionText || !normalizedOptions.A || !normalizedOptions.B) return null;

  const rawTopic = item.metadata?.topic || 'Past Question';
  const topic = String(rawTopic).replace(/-/g, ' ');
  const rawSection = item.section && !String(item.section).trim().startsWith('<math') ? cleanHtml(item.section) : '';

  return {
    id: `aloc-${exam}-${subject}-${item.id || idx}`,
    exam,
    subject,
    year: String(item.year || item.examyear || 'Past'),
    type: 'mcq',
    topic,
    instruction: rawSection || '',
    difficulty: 'medium',
    question: questionText,
    options: normalizedOptions,
    correctAnswer: String(item.correctAnswer || item.answer || 'A').toUpperCase(),
    hint: 'Read the question carefully and eliminate the two least likely options first.',
    explanation: cleanHtml(item.solution || item.explanation) || `The correct option is ${String(item.correctAnswer || item.answer || 'A').toUpperCase()}.`,
    source: 'aloc',
  };
}

export async function fetchAlocQuestions({ exam, subject, limit = 20 }) {
  const apiKey = process.env.ALOC_API_KEY?.trim();
  if (!apiKey) return [];

  const alocSubject = ALOC_SUBJECT_MAP[subject];
  if (!alocSubject) return [];

  const isStationKey = apiKey.startsWith('aloc_');
  const legacyExam = exam === 'jamb' ? 'utme' : exam === 'waec' ? 'wassce' : 'neco';
  const headers = isStationKey
    ? { 'X-API-Key': apiKey, Accept: 'application/json' }
    : { AccessToken: apiKey, Accept: 'application/json' };

  const collected = [];
  let cursor = null;
  const maxPages = Math.min(6, Math.ceil(limit / 10));

  try {
    for (let page = 0; page < maxPages && collected.length < limit; page++) {
      const pageLimit = Math.min(10, limit - collected.length);
      const url = isStationKey
        ? `https://dev.aloc.com.ng/api/v1/questions?subject=${encodeURIComponent(alocSubject)}&examType=${encodeURIComponent(exam)}&limit=${pageLimit}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`
        : `https://questions.aloc.com.ng/api/v2/m?subject=${encodeURIComponent(alocSubject)}&type=${encodeURIComponent(legacyExam)}`;

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(url, { headers, signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok) break;
      const payload = await res.json();
      const rows = Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload?.questions)
          ? payload.questions
          : [];

      const normalized = rows
        .map((item, idx) => normalizeAlocQuestion(item, exam, subject, collected.length + idx))
        .filter(Boolean);
      collected.push(...normalized);

      cursor = payload?.pagination?.nextCursor || null;
      if (!isStationKey || !cursor || !payload?.pagination?.hasMore) break;
    }

    return collected.slice(0, limit);
  } catch {
    return collected.slice(0, limit);
  }
}
