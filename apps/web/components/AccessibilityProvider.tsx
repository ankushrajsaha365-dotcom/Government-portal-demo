'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AccessibilityPreferences,
  AccessibilityPreferencesSchema,
  DEFAULT_ACCESSIBILITY_PREFERENCES,
} from '@gov-portal/shared';

const STORAGE_KEY = 'govPortalPreferences';

interface AccessibilityContextValue {
  preferences: AccessibilityPreferences;
  toggleView: () => void;
  toggleTextSize: () => void;
  toggleColors: () => void;
  toggleCaptions: () => void;
  setPreferences: (prefs: AccessibilityPreferences) => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function applyAccessibilityAttributes(prefs: AccessibilityPreferences): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-view', prefs.view);
  root.setAttribute('data-text-size', prefs.textSize);
  root.setAttribute('data-color-mode', prefs.colors);
  root.setAttribute('data-captions', String(prefs.captions));
}

export function parseStoredPreferences(raw: string | null): AccessibilityPreferences {
  if (!raw) return DEFAULT_ACCESSIBILITY_PREFERENCES;
  try {
    const parsed = JSON.parse(raw);
    const result = AccessibilityPreferencesSchema.safeParse(parsed);
    return result.success ? result.data : DEFAULT_ACCESSIBILITY_PREFERENCES;
  } catch {
    return DEFAULT_ACCESSIBILITY_PREFERENCES;
  }
}

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferencesState] = useState<AccessibilityPreferences>(
    DEFAULT_ACCESSIBILITY_PREFERENCES,
  );

  useEffect(() => {
    const restored = parseStoredPreferences(window.localStorage.getItem(STORAGE_KEY));
    setPreferencesState(restored);
    applyAccessibilityAttributes(restored);
  }, []);

  const updatePreferences = (next: AccessibilityPreferences) => {
    setPreferencesState(next);
    applyAccessibilityAttributes(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  const value: AccessibilityContextValue = {
    preferences,
    setPreferences: updatePreferences,
    toggleView: () =>
      updatePreferences({
        ...preferences,
        view: preferences.view === 'high-contrast' ? 'standard' : 'high-contrast',
      }),
    toggleTextSize: () =>
      updatePreferences({
        ...preferences,
        textSize: preferences.textSize === 'large' ? 'normal' : 'large',
      }),
    toggleColors: () =>
      updatePreferences({
        ...preferences,
        colors: preferences.colors === 'color-friendly' ? 'standard' : 'color-friendly',
      }),
    toggleCaptions: () =>
      updatePreferences({
        ...preferences,
        captions: !preferences.captions,
      }),
  };

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
