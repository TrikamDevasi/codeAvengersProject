import React from 'react';
  
  const Validators = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Validators;
  // validators.js
// Input validation utilities for forms and API data

/**
 * Returns true if the value is a valid email address.
 * @param {string} email
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Returns true if the password meets minimum requirements.
 * At least 8 characters, one uppercase, one digit.
 * @param {string} password
 */
export function isStrongPassword(password) {
  return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

/**
 * Returns true if the value is a positive number.
 * @param {*} value
 */
export function isPositiveNumber(value) {
  const n = Number(value);
  return !isNaN(n) && n > 0;
}

/**
 * Returns true if the string is non-empty after trimming.
 * @param {string} str
 */
export function isNonEmpty(str) {
  return typeof str === 'string' && str.trim().length > 0;
}

/**
 * Validate an assessment form payload.
 * @param {{ age: number, income: number, riskTolerance: string, horizon: string }} data
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateAssessment(data) {
  const errors = {};
  if (!isPositiveNumber(data.age) || data.age < 18 || data.age > 100) {
    errors.age = 'Age must be between 18 and 100.';
  }
  if (!isPositiveNumber(data.income)) {
    errors.income = 'Monthly income must be a positive number.';
  }
  if (!isNonEmpty(data.riskTolerance)) {
    errors.riskTolerance = 'Risk tolerance is required.';
  }
  if (!isNonEmpty(data.horizon)) {
    errors.horizon = 'Investment horizon is required.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
