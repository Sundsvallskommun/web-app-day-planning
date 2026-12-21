import { describe, expect, it } from 'vitest';

import { getUserInitials } from './user-initials';

describe('getUserInitials', () => {
  it('uses the first and last name', () => {
    expect(getUserInitials('Test Mellan Testsson')).toBe('TT');
  });

  it('handles a single name and an empty name', () => {
    expect(getUserInitials('test')).toBe('T');
    expect(getUserInitials('  ')).toBe('');
  });
});
