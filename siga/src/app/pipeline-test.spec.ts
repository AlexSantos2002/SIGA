import { describe, it, expect } from 'vitest';

describe('CI Pipeline Test', () => {
  it('should intentionally fail', () => {
    expect(1 + 1).toBe(3);
  });
});