import { describe, expect, it } from 'vitest';
import { getBirthQuarter } from '../src/index.js';

describe('getBirthQuarter', () => {
  it('returns the quarter for each part of the year', () => {
    expect(getBirthQuarter('29901150101234')).toBe(1);
    expect(getBirthQuarter('29905150101234')).toBe(2);
    expect(getBirthQuarter('29908150101234')).toBe(3);
    expect(getBirthQuarter('29911150101234')).toBe(4);
  });

  it('returns null for invalid IDs', () => {
    expect(getBirthQuarter('invalid')).toBeNull();
    expect(getBirthQuarter('')).toBeNull();
  });
});
