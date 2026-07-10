import React from 'react';
  
  const Helpers = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Helpers;
  // helpers.js
// General-purpose utility helpers

/**
 * Formats a number as Indian Rupee currency string.
 * @param {number} amount
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a decimal as a percentage string.
 * @param {number} value - e.g. 0.085
 * @param {number} digits - decimal places
 */
export function formatPercent(value, digits = 2) {
  return `${(value * 100).toFixed(digits)}%`;
}

/**
 * Truncates a string to a max length, appending '…' if needed.
 * @param {string} str
 * @param {number} max
 */
export function truncate(str, max = 80) {
  return str.length > max ? `${str.slice(0, max)}…` : str;
}

/**
 * Returns a debounced version of a function.
 * @param {Function} fn
 * @param {number} delay - ms
 */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Capitalises the first letter of a string.
 * @param {string} str
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Returns relative time string (e.g. "2 hours ago").
 * @param {string|Date} date
 */
export function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const intervals = [
    [31536000, 'year'], [2592000, 'month'], [86400, 'day'],
    [3600, 'hour'], [60, 'minute'], [1, 'second'],
  ];
  for (const [secs, label] of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) return `${count} ${label}${count !== 1 ? 's' : ''} ago`;
  }
  return 'just now';
}
