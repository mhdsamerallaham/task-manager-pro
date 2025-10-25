export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateTaskTitle = (title: string): boolean => {
  return title.trim().length > 0;
};

export const getErrorMessage = (field: string, value: string): string => {
  if (field === 'email' && !validateEmail(value)) {
    return 'Please enter a valid email address';
  }
  if (field === 'password' && !validatePassword(value)) {
    return 'Password must be at least 6 characters';
  }
  if (field === 'title' && !validateTaskTitle(value)) {
    return 'Title is required';
  }
  return '';
};
