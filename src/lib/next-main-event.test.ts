import { describe, expect, it } from 'vitest';
import { daysUntilNextMainEvent, isNextMainEventAhead } from './next-main-event';

describe('next main event', () => {
  it('counts calendar days', () => {
    expect(daysUntilNextMainEvent(new Date(2027, 8, 10, 23, 30))).toBe(1);
    expect(daysUntilNextMainEvent(new Date(2026, 11, 23, 9, 0))).toBe(262);
  });
  it('ends with the first event day', () => {
    expect(isNextMainEventAhead(new Date('2027-09-10T21:59:00Z'))).toBe(true);
    expect(isNextMainEventAhead(new Date('2027-09-10T22:00:00Z'))).toBe(false);
  });
});
