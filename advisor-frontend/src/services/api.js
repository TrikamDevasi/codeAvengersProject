import React from 'react';
  
  const Api = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Api;
  // api.js
// Base Axios/fetch configuration for all API calls

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with JSON handling and error propagation.
 * @param {string} endpoint - API endpoint path (e.g. '/conversations')
 * @param {RequestInit} options - fetch options
 */
export async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message ?? `HTTP ${response.status}`);
  }

  return response.json();
}

export default apiFetch;
