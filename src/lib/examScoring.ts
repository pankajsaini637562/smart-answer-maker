export function calculateAccuracy(correct: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  return Math.round((correct / totalQuestions) * 100);
}
