/**
 * AI Tutor & WAEC/NECO Theory Grader Service.
 * Uses OpenAI gpt-4o-mini when OPENAI_API_KEY is set; otherwise provides
 * a high-quality deterministic fallback using the curated explanation & marking scheme.
 */

export async function explainQuestionWithTutor({ question, selectedAnswer, followUpMessage }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (!apiKey) {
    const isCorrect = selectedAnswer && selectedAnswer === question.correctAnswer;
    const prefix = selectedAnswer
      ? isCorrect
        ? `Spot on, Hannah! Option ${question.correctAnswer} is right. `
        : `Good try! You picked ${selectedAnswer}, while the right answer is ${question.correctAnswer}. `
      : '';

    return {
      mode: 'built-in',
      reply: `${prefix}${question.explanation || question.sampleAnswer || 'Let us break this down step by step.'}`,
      tip: followUpMessage
        ? 'Tip: Add your OPENAI_API_KEY in .env to unlock live back-and-forth AI coaching on follow-up questions!'
        : null,
    };
  }

  const systemPrompt = `You are "Hannah's Study Coach", a warm, patient, encouraging tutor helping a 16-year-old Nigerian student prepare for JAMB, WAEC, and NECO.
Rules:
- Keep explanations concise, clear, and easy to read on a phone screen (short paragraphs or bullet points).
- Never make her feel bad for getting a question wrong.
- Teach the underlying concept so she can solve similar questions on exam day.
- Use simple formatting; if there is math, keep steps crystal clear.`;

  const userPrompt = followUpMessage
    ? `Question (${question.exam?.toUpperCase()} ${question.subject}): ${question.question}
Options: ${JSON.stringify(question.options || {})}
Correct Answer: ${question.correctAnswer || 'See sample answer'}
Hannah's Choice: ${selectedAnswer || 'Not answered yet'}
Hannah asks: "${followUpMessage}"`
    : `Question (${question.exam?.toUpperCase()} ${question.subject}): ${question.question}
Options: ${JSON.stringify(question.options || {})}
Correct Answer: ${question.correctAnswer}
Hannah's Choice: ${selectedAnswer || 'She asked for an explanation'}
Official Note: ${question.explanation || ''}

Please explain clearly why ${question.correctAnswer} is correct (and gently why her choice wasn't, if she picked another option).`;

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

    if (!res.ok) {
      throw new Error(`OpenAI API error: ${res.status}`);
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty reply');

    return { mode: 'openai', reply };
  } catch {
    return {
      mode: 'built-in',
      reply: question.explanation || 'Here is the key idea: review the core definition and try eliminating the distractors.',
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
    // Deterministic rubric keyword matching fallback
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
