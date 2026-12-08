/**
 * Official Nigerian Exam Grading Engine for JAMB (UTME), WAEC (WASSCE), and NECO (SSCE).
 */

export function gradeWaecNecoPercentage(percentage) {
  if (percentage >= 75) return { grade: 'A1', label: 'Distinction (Excellent)', passedForUni: true, status: 'pass' };
  if (percentage >= 70) return { grade: 'B2', label: 'Distinction (Very Good)', passedForUni: true, status: 'pass' };
  if (percentage >= 65) return { grade: 'B3', label: 'Upper Credit (Good)', passedForUni: true, status: 'pass' };
  if (percentage >= 60) return { grade: 'C4', label: 'Credit Pass', passedForUni: true, status: 'pass' };
  if (percentage >= 55) return { grade: 'C5', label: 'Credit Pass', passedForUni: true, status: 'pass' };
  if (percentage >= 50) return { grade: 'C6', label: 'Minimum Credit Pass', passedForUni: true, status: 'pass' };
  if (percentage >= 45) return { grade: 'D7', label: 'Ordinary Pass (Not a Uni Credit)', passedForUni: false, status: 'borderline' };
  if (percentage >= 40) return { grade: 'E8', label: 'Ordinary Pass (Not a Uni Credit)', passedForUni: false, status: 'borderline' };
  return { grade: 'F9', label: 'Needs Review', passedForUni: false, status: 'review' };
}

export function gradeJambPercentage(percentage) {
  const projectedScore = Math.round((percentage / 100) * 400);
  if (projectedScore >= 250) {
    return {
      projectedScore,
      label: 'Competitive University Pace',
      passedForUni: true,
      status: 'pass',
      verdict: `${projectedScore}/400 pace — Outstanding! Strong territory for competitive courses.`,
    };
  }
  if (projectedScore >= 200) {
    return {
      projectedScore,
      label: 'Solid University Pace',
      passedForUni: true,
      status: 'pass',
      verdict: `${projectedScore}/400 pace — Great job! Above most university cut-offs.`,
    };
  }
  if (projectedScore >= 150) {
    return {
      projectedScore,
      label: 'National Minimum Floor',
      passedForUni: true,
      status: 'borderline',
      verdict: `${projectedScore}/400 pace — Meets the 150 minimum floor, let's aim for 200+!`,
    };
  }
  return {
    projectedScore,
    label: 'Below University Cut-Off',
    passedForUni: false,
    status: 'review',
    verdict: `${projectedScore}/400 pace — Not at the 150 university floor yet. Let's review the missed questions together!`,
  };
}

export function evaluateSession({ exam, correctCount, totalCount }) {
  const safeTotal = Math.max(1, totalCount);
  const percentage = Math.round((correctCount / safeTotal) * 100);

  if (exam === 'jamb') {
    return {
      exam,
      correctCount,
      totalCount: safeTotal,
      percentage,
      ...gradeJambPercentage(percentage),
    };
  }

  const waecNeco = gradeWaecNecoPercentage(percentage);
  const verdict = waecNeco.passedForUni
    ? `${waecNeco.grade} (${percentage}%) — Credit Pass! Accepted for university admission.`
    : waecNeco.status === 'borderline'
      ? `${waecNeco.grade} (${percentage}%) — Ordinary Pass. Remember: universities require at least C6 (50%+), so you're super close!`
      : `${waecNeco.grade} (${percentage}%) — Let's go through the tricky ones with your tutor and try again.`;

  return {
    exam,
    correctCount,
    totalCount: safeTotal,
    percentage,
    ...waecNeco,
    verdict,
  };
}
