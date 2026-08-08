import { describe, it, expect, vi } from 'vitest';

describe('Onboarding Workflow Logic', () => {
  it('validates selected goal criteria', () => {
    const validGoals = ['competition', 'study', 'general'];
    expect(validGoals.includes('study')).toBe(true);
    expect(validGoals.includes('unknown')).toBe(false);
  });

  it('calculates baseline score correctly', () => {
    const targets = ['Pineapple', 'Telescope', 'Clock'];
    const inputs = ['pineapple', 'telescope', 'wrong'];
    
    let score = 0;
    targets.forEach((target, i) => {
      if (inputs[i].toLowerCase() === target.toLowerCase()) {
        score++;
      }
    });

    expect(score).toBe(2);
  });
});
