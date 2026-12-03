export interface NetScoreInput { correct: number; wrong: number; marksPerCorrect: number; marksPerWrong: number; totalQuestions: number }
export interface NetScoreResult { net: number; lost: number; maxScore: number; unattempted: number; accuracy: number; error?: string }

export function calculateNetScore(i: NetScoreInput): NetScoreResult {
  const empty = { net: 0, lost: 0, maxScore: 0, unattempted: 0, accuracy: 0 };
  const vals = [i.correct, i.wrong, i.marksPerCorrect, i.marksPerWrong, i.totalQuestions];
  if (vals.some((v) => !Number.isFinite(v) || v < 0)) return { ...empty, error: 'Enter zero or a positive number in every box.' };
  if (i.correct + i.wrong > i.totalQuestions) return { ...empty, error: 'Correct plus wrong answers cannot be more than the total questions.' };
  const attempted = i.correct + i.wrong;
  return {
    net: i.correct * i.marksPerCorrect - i.wrong * i.marksPerWrong,
    lost: i.wrong * (i.marksPerCorrect + i.marksPerWrong),
    maxScore: i.totalQuestions * i.marksPerCorrect,
    unattempted: i.totalQuestions - attempted,
    accuracy: attempted ? Math.round((i.correct / attempted) * 100) : 0,
  };
}
