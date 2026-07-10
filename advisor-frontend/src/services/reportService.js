import React from 'react';
  
  const ReportService = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default ReportService;
  // reportService.js
// Service layer for report-related API calls

import apiFetch from './api';

export const reportService = {
  /**
   * Generate a report from a completed conversation.
   * @param {string} conversationId
   */
  generateReport: (conversationId) =>
    apiFetch('/reports', {
      method: 'POST',
      body: JSON.stringify({ conversationId }),
    }),

  /**
   * Fetch a report by ID.
   * @param {string} reportId
   */
  getReport: (reportId) => apiFetch(`/reports/${reportId}`),

  /**
   * Fetch all reports for the current user.
   */
  getUserReports: () => apiFetch('/reports'),

  /**
   * Delete a report by ID.
   * @param {string} reportId
   */
  deleteReport: (reportId) =>
    apiFetch(`/reports/${reportId}`, { method: 'DELETE' }),
};
