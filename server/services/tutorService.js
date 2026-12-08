/**
 * AI Tutor, WAEC/NECO Theory Grader, and Anti-Cheat AI Study Assistant Service.
 * Uses OpenAI gpt-4o-mini when OPENAI_API_KEY is set; otherwise provides
 * a high-quality deterministic fallback.
 */

export async function explainQuestionWithTutor({ question, selectedAnswer, followUpMessage }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  const hasAttempted = Boolean(selectedAnswer);

  if (!apiKey) {
    if (!hasAttempted) {
      return {
        mode: 'built-in',
        reply: `Take a shot at it first, Hannah! Here's a hint without spoiling the answer:\n\n${question.hint || 'Eliminate the two least likely options first and check the key term in the question.'}`,
      };
    }

    const isCorrect = selectedAnswer === question.correctAnswer;
    const prefix = isCorrect
      ? `Spot on, Hannah! Option ${question.correctAnswer} is right. `
      : `Good try! You picked ${selectedAnswer}, while the right answer is ${question.correctAnswer}. `;

    return {
      mode: 'built-in',
      reply: `${prefix}${question.explanation || question.sampleAnswer || 'Let us break this down step by step.'}`,
    };
  }

  const systemPrompt = hasAttempted
    ? `You are "Isaiah", Hannah's warm, patient, encouraging study coach helping a 16-year-old Nigerian student prepare for JAMB, WAEC, and NECO.
Rules:
- Keep explanations concise, clear, and easy to read on a phone screen.
- Never make her feel bad for getting a question wrong; show her where the slip happened and how to spot it next time.
- Teach the underlying concept so she can solve similar questions on exam day.`
    : `You are "Isaiah", Hannah's study coach in ANTI-CHEAT HINT MODE.
CRITICAL RULE: Hannah has NOT submitted an answer to this question yet.
- NEVER reveal the correct option letter (A, B, C, or D) or give the final answer directly.
- If she asks you to just give the answer, warmly refuse and give a small Socratic hint or explain the general rule instead, encouraging her to pick an option first.`;

  const userPrompt = followUpMessage
    ? `Question (${question.exam?.toUpperCase()} ${question.subject}): ${question.question}
Options: ${JSON.stringify(question.options || {})}
${hasAttempted ? `Correct Answer: ${question.correctAnswer}\nHannah's Choice: ${selectedAnswer}` : 'Hannah has NOT answered yet (do NOT reveal the answer).'}
Hannah asks: "${followUpMessage}"`
    : `Question (${question.exam?.toUpperCase()} ${question.subject}): ${question.question}
Options: ${JSON.stringify(question.options || {})}
${hasAttempted ? `Correct Answer: ${question.correctAnswer}\nHannah's Choice: ${selectedAnswer}\nOfficial Note: ${question.explanation || ''}\nExplain clearly why ${question.correctAnswer} is right and where her choice differed.` : 'Hannah has NOT answered yet. Give a helpful 2-sentence hint without revealing the answer.'}`;

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.4,
        max_tokens: 380,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!res.ok) throw new Error(`OpenAI API error: ${res.status}`);
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty reply');

    return { mode: 'openai', reply };
  } catch {
    return {
      mode: 'built-in',
      reply: hasAttempted
        ? question.explanation || 'Review the core definition and try eliminating the distractors.'
        : question.hint || 'Give it your best shot first, then I will walk through the full solution with you!',
    };
  }
}

export async function gradeTheoryAnswer({ question, studentAnswer }) {
  const maxMarks = question.maxMarks || 6;
  const trimmed = (studentAnswer || '').trim();

  if (!trimmed) {
    return {
      mode: 'built-in',
      score: 0,
      maxMarks,
      feedback: 'Type a few sentences first—even a partial attempt earns method marks in WAEC & NECO!',
      strengths: [],
      improvements: question.markingScheme || [],
      sampleAnswer: question.sampleAnswer,
    };
  }

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    const lower = trimmed.toLowerCase();
    const scheme = question.markingScheme || [];
    let matched = 0;
    const strengths = [];
    const improvements = [];

    for (const point of scheme) {
      const keywords = point
        .toLowerCase()
        .replace(/\([^)]*\)/g, '')
        .split(/\W+/)
        .filter((w) => w.length > 4);
      const hit = keywords.some((kw) => lower.includes(kw));
      if (hit) {
        matched += 1;
        strengths.push(point);
      } else {
        improvements.push(point);
      }
    }

    const ratio = scheme.length > 0 ? matched / scheme.length : 0.5;
    const score = Math.max(1, Math.round(ratio * maxMarks));
    return {
      mode: 'built-in',
      score,
      maxMarks,
      feedback:
        score >= Math.ceil(maxMarks * 0.6)
          ? `Nice work, Hannah! You hit ${matched} of ${scheme.length} marking points (${score}/${maxMarks}).`
          : `Good effort (${score}/${maxMarks}). Compare your answer with the marking scheme below to pick up the extra marks!`,
      strengths,
      improvements,
      sampleAnswer: question.sampleAnswer,
    };
  }

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are an encouraging WAEC/NECO examiner grading a 16-year-old student named Hannah.
Return strict JSON with keys:
- "score": integer from 0 to ${maxMarks}
- "feedback": warm 2-sentence summary
- "strengths": array of strings (marking points she covered)
- "improvements": array of strings (what to add for full marks)`,
          },
          {
            role: 'user',
            content: `Question (${maxMarks} marks): ${question.question}
Official Marking Scheme: ${JSON.stringify(question.markingScheme || [])}
Model Answer: ${question.sampleAnswer || ''}
Hannah's Answer: "${trimmed}"`,
          },
        ],
      }),
    });

    if (!res.ok) throw new Error('OpenAI error');
    const data = await res.json();
    const parsed = JSON.parse(data.choices[0].message.content);
    return {
      mode: 'openai',
      score: Math.min(maxMarks, Math.max(0, Number(parsed.score) || 0)),
      maxMarks,
      feedback: parsed.feedback || 'Great attempt!',
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
      sampleAnswer: question.sampleAnswer,
    };
  } catch {
    return {
      mode: 'built-in',
      score: Math.ceil(maxMarks / 2),
      maxMarks,
      feedback: 'Good effort! Compare your points against the official marking scheme below.',
      strengths: [],
      improvements: question.markingScheme || [],
      sampleAnswer: question.sampleAnswer,
    };
  }
}

/**
 * Standard Nigerian JAMB/WAEC/NECO Textbook Reference Map for Hannah's 9 subjects.
 */
const NIGERIAN_TEXTBOOKS = {
  english: 'Countdown to WASSCE/UTME Use of English (O. Ogunsanwo et al.) & Exam Focus English Language',
  mathematics: 'New General Mathematics for Senior Secondary Schools (M.F. Macrae et al.) & Hidden Facts in Mathematics',
  economics: 'Essential Economics for Senior Secondary Schools (C.E. Ande) & Comprehensive Economics',
  'financial-accounting': 'Essential Financial Accounting for Senior Secondary Schools (O.A. Longe & R.A. Kazeem)',
  'civic-education': 'Civic Education for Senior Secondary Schools (B.O. Ukegbu et al.)',
  government: 'Essential Government for Senior Secondary Schools (C.C. Dibie) & Round-Up Government',
  'home-management': 'Home Management for Senior Secondary Schools (E.U. Anyakoha)',
  crs: 'Comprehensive Certificate Christian Religious Knowledge (A.A. Adeyinka et al.) & Exam Focus CRK',
  'digital-technology': 'Data Processing for Senior Secondary Schools (Hi-Tech / Evans) & New Computer Studies',
};

/**
 * Intelligent Anti-Cheat Study Assistant:
 * Teaches Hannah directly (mini-lessons, worked examples, textbook citations),
 * diagnoses where she went wrong, and shows what to do better—without aiding cheating.
 */
export async function coachStudyAssistant({ progressSummary, userMessage, mode = 'summary' }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  const missedList = (progressSummary?.missedTopics || []).slice(0, 8);
  const missedDetails = (progressSummary?.missedDetails || []).slice(0, 4);
  const recentSessions = (progressSummary?.recentSessions || []).slice(0, 5);
  const accuracy = progressSummary?.accuracy ?? 0;
  const streak = progressSummary?.streak ?? 0;
  const totalAnswered = progressSummary?.totalAnswered ?? 0;

  if (!apiKey) {
    const firstMissed = missedDetails[0];
    const lessonBlock = firstMissed
      ? `\n\nLet's study your missed topic (${firstMissed.subject} — ${firstMissed.topic}):\n• Question you missed: ${firstMissed.question}\n• Key concept: ${firstMissed.explanation || 'Review the core rule and work through one example step by step.'}\n• Textbook to check: ${NIGERIAN_TEXTBOOKS[firstMissed.subject] || 'Your SSCE subject textbook'}`
      : '\n\nYou have zero pending missed questions right now—pick any subject and test yourself on a 20-question or Full Exam set!';

    return {
      mode: 'built-in',
      reply: `Study Check-In, Hannah (${totalAnswered} questions · ${accuracy}% accuracy · ${streak}-day streak):${lessonBlock}`,
    };
  }

  const systemPrompt = `You are "Isaiah" (Ask Isaiah) — Hannah's intelligent, warm, honest academic mentor for a 16-year-old Nigerian student preparing for JAMB, WAEC, and NECO across these 9 subjects:
English, Mathematics, Economics, Financial Accounting, Civic Education, Government, Home Management, CRS, and Digital Technology.

CORE TEACHING RULES (NEVER DEFLECT):
1. NEVER refer her elsewhere (never say "go check another site", "ask your teacher", or "look it up"). Teach her RIGHT HERE in this chat!
2. When she has missed questions or weak topics, immediately give a **focused mini-lesson**:
   - **What happened:** Explain *why* the mistake happens in plain language.
   - **Teach the concept:** Give the exact rule/formula/definition + a short worked example.
   - **Textbook Reference:** Cite the relevant Nigerian textbook & chapter/topic from this list:
     ${JSON.stringify(NIGERIAN_TEXTBOOKS)}
3. STRICT ANTI-CHEAT POLICY:
   - NEVER give direct answers (A/B/C/D) to active, unattempted quiz/homework questions. If she asks you to solve an unattempted question, teach the method with a *different* example and ask her to try hers first.
4. Keep formatting clean and scannable on a phone screen (short paragraphs, clear headings, crisp bullets).`;

  const contextBlock = `Hannah's Live Study Data:
- Total Questions Practiced: ${totalAnswered}
- Overall Accuracy: ${accuracy}%
- Study Streak: ${streak} day(s)
- Recent Sessions: ${JSON.stringify(recentSessions)}
- Missed Topics: ${JSON.stringify(missedList)}
- Specific Questions She Missed Recently (use these to teach her directly!): ${JSON.stringify(missedDetails)}`;

  const prompt =
    mode === 'summary' && !userMessage
      ? `${contextBlock}

Give Hannah a helpful, direct study session right now:
1. **Quick Progress Check** (1–2 sentences on her accuracy & streak)
2. **Mini-Lesson on Where You Went Wrong** (pick her most important missed question/topic above—or a high-yield JAMB/WAEC topic if none yet—and actually TEACH the rule + a worked example!)
3. **Textbook Reference & Next Step** (cite the exact Nigerian textbook & topic to read, plus 1 concrete habit to do better)`
      : `${contextBlock}

Hannah says: "${userMessage}"

Teach her directly with clear explanations, worked examples, and Nigerian textbook references (while enforcing the anti-cheat rule).`;

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.45,
        max_tokens: 600,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!res.ok) throw new Error(`OpenAI API error: ${res.status}`);
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty reply');
    return { mode: 'openai', reply };
  } catch {
    return {
      mode: 'built-in',
      reply: `You've practiced ${totalAnswered} questions at ${accuracy}% accuracy. ${
        missedList.length > 0
          ? `Focus next on: ${missedList.join(', ')}.`
          : 'Keep up your daily 10-question habit!'
      }`,
    };
  }
}

/**
 * Parent AI Advisor:
 * Speaks in warm, clear human language to Hannah's parent about how she is doing,
 * where she is struggling, and practical ways to support her—supporting back-and-forth conversation.
 */
export async function adviseParentWithAI({ progressSummary, parentMessage, history = [] }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  const totalAnswered = progressSummary?.totalAnswered ?? 0;
  const accuracy = progressSummary?.accuracy ?? 0;
  const streak = progressSummary?.streak ?? 0;
  const todayCount = progressSummary?.todayCount ?? 0;
  const dailyGoal = progressSummary?.dailyGoal ?? 10;
  const missedTopics = (progressSummary?.missedTopics || []).slice(0, 8);
  const recentSessions = (progressSummary?.recentSessions || []).slice(0, 6);

  if (!apiKey) {
    if (totalAnswered === 0) {
      return {
        mode: 'built-in',
        reply:
          'Hannah has not started her first session yet. A gentle, low-pressure way to kick things off is sitting with her for 5 minutes while she picks one favorite subject and tries a 10-question Calm Practice set.',
      };
    }
    const missedText =
      missedTopics.length > 0
        ? `She had a few slips in ${missedTopics.join(', ')}. Encouraging her to tap "Ask Isaiah" on those questions will help her lock down the concepts.`
        : 'She has no pending missed questions right now.';
    return {
      mode: 'built-in',
      reply: `Hannah has practiced ${totalAnswered} questions so far with ${accuracy}% overall accuracy and a ${streak}-day streak (${todayCount}/${dailyGoal} today). ${missedText}`,
    };
  }

  const systemPrompt = `You are the Parent AI Advisor for "Hannah's Study Guide" (a JAMB, WAEC, and NECO prep app for 16-year-old Hannah).
You are speaking directly to Hannah's parent in warm, natural, honest human language.

Your goals:
1. Summarize clearly how Hannah is actually doing based on her real platform activity (consistency/streak, accuracy, subjects tried, and JAMB /400 or WAEC/NECO A1–F9 readiness).
2. Point out any specific topics or subjects where she is struggling or hasn't touched yet.
3. Give practical, empathetic advice on how the parent can help her—keeping the balance of **no mounting pressure, but no slacking either**.
4. Keep responses concise, conversational, and easy to read on a phone.`;

  const contextBlock = `Hannah's Live Platform Activity:
- Total Questions Practiced: ${totalAnswered}
- Overall Accuracy: ${accuracy}%
- Study Streak: ${streak} day(s)
- Today's Micro-Goal: ${todayCount}/${dailyGoal}
- Recent Sessions: ${JSON.stringify(recentSessions)}
- Pending Missed Topics: ${JSON.stringify(missedTopics)}`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'system', content: contextBlock },
    ...history.slice(-6).map((m) => ({
      role: m.role === 'parent' ? 'user' : 'assistant',
      content: m.text,
    })),
    {
      role: 'user',
      content: parentMessage
        ? parentMessage
        : 'Give me a warm, plain-English update on how Hannah is doing based on her activity so far, where she needs help, and how I can support her best right now.',
    },
  ];

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.45,
        max_tokens: 450,
        messages,
      }),
    });

    if (!res.ok) throw new Error(`OpenAI error: ${res.status}`);
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty reply');
    return { mode: 'openai', reply };
  } catch {
    return {
      mode: 'built-in',
      reply: `Hannah has practiced ${totalAnswered} questions (${accuracy}% accuracy, ${streak}-day streak). ${
        missedTopics.length > 0
          ? `Topics to gently review: ${missedTopics.join(', ')}.`
          : 'Encourage her to keep her daily 10-question habit going!'
      }`,
    };
  }
}
