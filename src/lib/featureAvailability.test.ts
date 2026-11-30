import { describe, expect, it } from 'vitest';
import { isDisabledFeaturePath } from './featureAvailability';

describe('disabled app features', () => {
  it('blocks CBT registration, exams, results and verification', () => {
    for (const path of ['/cbt', '/cbt/login', '/cbt/register', '/cbt/attempt/123', '/cbt/result/123', '/cbt/verify/123']) {
      expect(isDisabledFeaturePath(path)).toBe(true);
    }
  });
  it('blocks courses and learning pages', () => {
    for (const path of ['/courses', '/courses/123', '/courses/123/learn']) expect(isDisabledFeaturePath(path)).toBe(true);
  });
  it('blocks study materials and purchased library pages', () => {
    for (const path of ['/materials', '/materials/123', '/library']) expect(isDisabledFeaturePath(path)).toBe(true);
  });
  it('blocks selling and administration pages', () => {
    for (const path of ['/instructor', '/admin', '/admin/cbt', '/admin/cbt/students']) expect(isDisabledFeaturePath(path)).toBe(true);
  });
  it('keeps personal OMR, profiles, invitations and chat available', () => {
    for (const path of ['/', '/app', '/create', '/sheets', '/exam/123', '/result/123', '/history', '/analytics', '/profile', '/auth', '/refer', '/chat', '/leaderboard', '/free-neet-omr-sheet-pdf']) {
      expect(isDisabledFeaturePath(path)).toBe(false);
    }
  });
  it('handles query strings, casing and exact path boundaries', () => {
    expect(isDisabledFeaturePath('/COURSES/123?next=/app')).toBe(true);
    expect(isDisabledFeaturePath('/materials#catalog')).toBe(true);
    expect(isDisabledFeaturePath('/courses-guide')).toBe(false);
  });
});