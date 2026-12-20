import { describe, expect, it } from 'vitest';
import { filterSchemes, MOCK_SCHEMES } from '../lib/mock-schemes';

describe('Schemes directory filtering', () => {
  it('returns all sample schemes when no filters are applied', () => {
    expect(filterSchemes(MOCK_SCHEMES, {})).toHaveLength(MOCK_SCHEMES.length);
  });

  it('matches schemes by keyword across title, benefits, and department', () => {
    const matches = filterSchemes(MOCK_SCHEMES, { query: 'scholarship' });
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every((item) => item.category === 'student')).toBe(true);
  });

  it('combines category and department level filters', () => {
    const matches = filterSchemes(MOCK_SCHEMES, {
      category: 'farmer',
      level: 'state',
    });
    expect(matches).toHaveLength(1);
    expect(matches[0]?.id).toBe('sch-crop-insurance');
  });

  it('returns an empty list when query has no matches', () => {
    const matches = filterSchemes(MOCK_SCHEMES, { query: 'nonexistent-keyword-xyz' });
    expect(matches).toEqual([]);
  });
});
