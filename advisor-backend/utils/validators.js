// validators.js
// Request body validation helpers for backend routes

/**
 * Validate user registration payload.
 * @param {{ name, email, password }} body
 */
export function validateRegister({ name, email, password }) {
  const errors = [];
  if (!name || name.trim().length < 2) errors.push('Name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required.');
  if (!password || password.length < 8) errors.push('Password must be at least 8 characters.');
  return errors;
}

/**
 * Validate login payload.
 * @param {{ email, password }} body
 */
export function validateLogin({ email, password }) {
  const errors = [];
  if (!email) errors.push('Email is required.');
  if (!password) errors.push('Password is required.');
  return errors;
}

/**
 * Validate send-message payload.
 * @param {{ message }} body
 */
export function validateMessage({ message }) {
  const errors = [];
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    errors.push('Message must be a non-empty string.');
  }
  return errors;
}
