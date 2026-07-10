import React from 'react';
  
  const Constants = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Constants;
  // constants.js
// App-wide constants

export const APP_NAME = 'AI Mutual Fund Advisor';

export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/signin',
  SIGN_UP: '/signup',
  DASHBOARD: '/dashboard',
  ASSESSMENT: '/assessment',
  PROCESSING: '/processing',
  REPORT: '/report',
  DISCLAIMER: '/disclaimer',
};

export const API_TIMEOUT_MS = 30_000;

export const MESSAGE_ROLES = {
  USER: 'user',
  ASSISTANT: 'assistant',
  SYSTEM: 'system',
};

export const RISK_PROFILES = {
  CONSERVATIVE: 'conservative',
  MODERATE: 'moderate',
  AGGRESSIVE: 'aggressive',
};

export const INVESTMENT_HORIZONS = {
  SHORT: 'short',   // < 3 years
  MEDIUM: 'medium', // 3–7 years
  LONG: 'long',     // > 7 years
};
