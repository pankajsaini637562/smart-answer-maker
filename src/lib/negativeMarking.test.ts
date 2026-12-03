import { describe, it, expect } from 'vitest';
import { calculateNetScore } from './negativeMarking';
const base = { marksPerCorrect: 4, marksPerWrong: 1, totalQuestions: 180 };
describe('calculateNetScore', () => {
  it('applies +4/-1', () => { const r = calculateNetScore({ ...base, correct: 140, wrong: 25 }); expect(r.net).toBe(535); expect(r.lost).toBe(125); expect(r.maxScore).toBe(720); expect(r.unattempted).toBe(15); });
  it('rejects more answers than questions', () => { expect(calculateNetScore({ ...base, correct: 170, wrong: 20 }).error).toBeDefined(); });
  it('rejects negatives', () => { expect(calculateNetScore({ ...base, correct: -1, wrong: 0 }).error).toBeDefined(); });
});
