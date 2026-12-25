import { describe, expect, it } from 'vitest';
import { validateLeadInput } from './leadValidator';

describe('validateLeadInput', () => {
  it('rejects empty name and email', () => {
    const result = validateLeadInput('', '');
    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
  });

  it('rejects whitespace-only and single-character names', () => {
    expect(validateLeadInput('   ', 'budi@mail.com').errors.name).toBeDefined();
    expect(validateLeadInput('A', 'budi@mail.com').errors.name).toBeDefined();
  });

  it('rejects invalid email formats', () => {
    expect(validateLeadInput('Budi Santoso', 'budimail.com').errors.email).toBeDefined();
    expect(validateLeadInput('Budi Santoso', 'budi@domain').errors.email).toBeDefined();
    expect(validateLeadInput('Budi Santoso', 'budi@domain.c').errors.email).toBeDefined();
  });

  it('trims outer spaces and accepts valid inputs', () => {
    const result = validateLeadInput('  Rusdi   Fadli  ', '  Rusdi@Example.COM  ');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.sanitized).toEqual({
      name: 'Rusdi Fadli',
      email: 'rusdi@example.com',
    });
  });
});
