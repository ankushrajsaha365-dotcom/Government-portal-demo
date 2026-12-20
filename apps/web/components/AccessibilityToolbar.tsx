'use client';

import React from 'react';
import { useAccessibility } from './AccessibilityProvider';

export function AccessibilityToolbar() {
  const { preferences, toggleView, toggleTextSize, toggleColors, toggleCaptions } =
    useAccessibility();

  const items = [
    {
      label: preferences.view === 'high-contrast' ? 'High Contrast' : 'Standard View',
      active: preferences.view === 'high-contrast',
      onClick: toggleView,
      description: 'Toggle high-contrast display mode',
    },
    {
      label: preferences.textSize === 'large' ? 'A+ Large Text' : 'A Normal Text',
      active: preferences.textSize === 'large',
      onClick: toggleTextSize,
      description: 'Toggle enlarged font scale',
    },
    {
      label: preferences.colors === 'color-friendly' ? 'Color-Friendly' : 'Standard Colors',
      active: preferences.colors === 'color-friendly',
      onClick: toggleColors,
      description: 'Toggle color-blind friendly palette',
    },
    {
      label: preferences.captions ? 'Captions: On' : 'Captions: Off',
      active: preferences.captions,
      onClick: toggleCaptions,
      description: 'Toggle assistive helper captions',
    },
  ];

  return (
    <div
      role="region"
      aria-label="Accessibility preferences"
      className="bg-portal-surface-alt border-b border-portal-border px-4 py-1.5"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-portal-muted">
          Official Citizen Services Portal <span aria-hidden="true">•</span> Demo Environment
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-portal-heading mr-1">
            Accessibility:
          </span>
          {items.map((item) => (
            <button
              key={item.description}
              type="button"
              onClick={item.onClick}
              aria-pressed={item.active}
              title={item.description}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                item.active
                  ? 'bg-portal-primary text-portal-primary-fg border-portal-primary'
                  : 'bg-portal-surface text-portal-text border-portal-border hover:border-portal-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
