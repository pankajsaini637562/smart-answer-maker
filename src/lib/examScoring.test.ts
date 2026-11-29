import { describe, expect, it } from 'vitest';
import { calculateAccuracy } from './examScoring';

describe('personal OMR accuracy', () => {
  it('counts unanswered questions in the total', () => {
    expect(calculateAccuracy(5, 10)).toBe(50);
  });

  it('rounds a partly completed three-question result', () => {
    expect(calculateAccuracy(1, 3)).toBe(33);
  });

  it('returns zero for an empty sheet', () => {
    expect(calculateAccuracy(0, 0)).toBe(0);
  });
});
