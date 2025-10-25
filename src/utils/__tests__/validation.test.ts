import { validateEmail, validatePassword, validateTaskTitle, getErrorMessage } from '../validation';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('should return true for valid email', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user@domain.co')).toBe(true);
    });

    it('should return false for invalid email', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should return true for password with 6+ characters', () => {
      expect(validatePassword('123456')).toBe(true);
      expect(validatePassword('password123')).toBe(true);
    });

    it('should return false for password with less than 6 characters', () => {
      expect(validatePassword('12345')).toBe(false);
      expect(validatePassword('')).toBe(false);
    });
  });

  describe('validateTaskTitle', () => {
    it('should return true for non-empty title', () => {
      expect(validateTaskTitle('My Task')).toBe(true);
      expect(validateTaskTitle('A')).toBe(true);
    });

    it('should return false for empty or whitespace-only title', () => {
      expect(validateTaskTitle('')).toBe(false);
      expect(validateTaskTitle('   ')).toBe(false);
    });
  });

  describe('getErrorMessage', () => {
    it('should return error message for invalid email', () => {
      expect(getErrorMessage('email', 'invalid')).toBe('Please enter a valid email address');
    });

    it('should return error message for invalid password', () => {
      expect(getErrorMessage('password', '123')).toBe('Password must be at least 6 characters');
    });

    it('should return error message for empty title', () => {
      expect(getErrorMessage('title', '')).toBe('Title is required');
    });

    it('should return empty string for valid inputs', () => {
      expect(getErrorMessage('email', 'test@example.com')).toBe('');
      expect(getErrorMessage('password', '123456')).toBe('');
      expect(getErrorMessage('title', 'Valid Title')).toBe('');
    });
  });
});
