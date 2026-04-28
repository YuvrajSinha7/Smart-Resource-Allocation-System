import { signToken, verifyToken } from '../lib/auth';

describe('Auth Utility', () => {
  const payload = { id: '123', role: 'Volunteer', name: 'Test User' };

  test('should sign a valid token', () => {
    const token = signToken(payload);
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(20);
  });

  test('should verify a valid token', () => {
    const token = signToken(payload);
    const decoded: any = verifyToken(token);
    expect(decoded.id).toBe(payload.id);
    expect(decoded.role).toBe(payload.role);
    expect(decoded.name).toBe(payload.name);
  });

  test('should return null for invalid token', () => {
    const result = verifyToken('invalid.token.here');
    expect(result).toBeNull();
  });
});
