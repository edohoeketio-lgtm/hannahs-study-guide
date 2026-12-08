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
    ? `You are "Hannah's Study Coach", a warm, patient, encouraging tutor helping a 16-year-old Nigerian student prepare for JAMB, WAEC, and NECO.
Rules:
- Keep explanations concise, clear, and easy to read on a phone screen.
- Never make her feel bad for getting a question wrong; show her where the slip happened and how to spot it next time.
- Teach the underlying concept so she can solve similar questions on exam day.`
    : `You are "Hannah's Study Coach" in ANTI-CHEAT HINT MODE.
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
 * Intelligent Anti-Cheat Study Assistant:
 * Summarizes topics, diagnoses where Hannah went wrong across sessions/missed questions,
 * and gives concrete advice on what she can do better—without aiding cheating.
 */
export async function coachStudyAssistant({ progressSummary, userMessage, mode = 'summary' }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  const missedList = (progressSummary?.missedTopics || []).slice(0, 8);
  const recentSessions = (progressSummary?.recentSessions || []).slice(0, 5);
  const accuracy = progressSummary?.accuracy ?? 0;
  const streak = progressSummary?.streak ?? 0;
  const totalAnswered = progressSummary?.totalAnswered ?? 0;

  if (!apiKey) {
    const topicTip =
      missedList.length > 0
        ? `You had a few slips in: ${missedList.join(', ')}. Try doing a 2-minute Quick Fix on those topics before moving on.`
        : 'You currently have zero pending missed questions—awesome consistency!';

    return {
      mode: 'built-in',
      reply: `Here is your Study Snapshot, Hannah:\n\n• Progress: ${totalAnswered} questions practiced (${accuracy}% overall accuracy, ${streak}-day streak).\n• Where to focus: ${topicTip}\n• Next step: Pick one weak topic, read the hint before guessing, and explain the rule in your own words.`,
    };
  }

  const systemPrompt = `You are "Hannah's AI Study Assistant" — an intelligent, warm, honest academic mentor for a 16-year-old Nigerian student preparing for JAMB, WAEC, and NECO.

STRICT ANTI-CHEAT POLICY:
1. NEVER give direct answers to active test/assignment questions, homework prompts, or "just tell me A/B/C/D" requests.
2. If Hannah asks you to solve an exam/quiz question for her without her own attempt, warmly decline to give the answer, ask what she has tried so far, and guide her with the underlying concept or a similar worked example instead.
3. Focus on:
   - **Clear Summaries:** Bite-sized topic recaps aligned with JAMB/WAEC/NECO syllabi.
   - **Where She Went Wrong:** Spot patterns in her missed topics/sessions and explain *why* those mistakes happen.
   - **What She Can Do Better:** Give 2–3 specific, encouraging, actionable habits she can apply right now.
4. Format for a phone screen: short paragraphs, crisp bullet points, encouraging tone (no pressure, no slacking).`;

  const contextBlock = `Hannah's Live Study Data:
- Total Questions Practiced: ${totalAnswered}
- Overall Accuracy: ${accuracy}%
- Study Streak: ${streak} day(s)
- Recent Sessions: ${JSON.stringify(recentSessions)}
- Missed Topics / Questions to Fix: ${JSON.stringify(missedList)}`;

  const prompt =
    mode === 'summary' && !userMessage
      ? `${contextBlock}

Please give Hannah a concise, motivating Study Assistant check-in with 3 short sections:
1. **Your Summary** (what she's doing well)
2. **Where You Went Wrong** (patterns from her missed topics/sessions, or praise if none yet)
3. **What To Do Better Next** (2–3 specific, practical tips)`
      : `${contextBlock}

Hannah says: "${userMessage}"

Respond helpfully as her anti-cheat Study Assistant.`;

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
        max_tokens: 480,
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
