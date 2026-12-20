import { describe, expect, it } from 'vitest';
import { DEFAULT_ACCESSIBILITY_PREFERENCES } from '@gov-portal/shared';
import { parseStoredPreferences } from '../components/AccessibilityProvider';

describe('Accessibility preference parsing', () => {
  it('returns defaults when storage is empty or invalid JSON', () => {
    expect(parseStoredPreferences(null)).toEqual(DEFAULT_ACCESSIBILITY_PREFERENCES);
    expect(parseStoredPreferences('{bad json')).toEqual(DEFAULT_ACCESSIBILITY_PREFERENCES);
  });

  it('returns defaults when stored values fail schema validation', () => {
    expect(
      parseStoredPreferences(JSON.stringify({ view: 'ultra-bright', textSize: 'giant' })),
    ).toEqual(DEFAULT_ACCESSIBILITY_PREFERENCES);
  });

  it('preserves valid accessibility preferences matching first.html modes', () => {
    const valid = {
      view: 'high-contrast',
      textSize: 'large',
      colors: 'color-friendly',
      captions: true,
    };
    expect(parseStoredPreferences(JSON.stringify(valid))).toEqual(valid);
  });
});
