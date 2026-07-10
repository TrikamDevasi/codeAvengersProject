import React from 'react';
  
  const ConversationService = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default ConversationService;
  // conversationService.js
// Service layer for conversation-related API calls

import apiFetch from './api';

export const conversationService = {
  /**
   * Start a new conversation session.
   * @returns {Promise<{conversationId: string}>}
   */
  startConversation: () => apiFetch('/conversations', { method: 'POST' }),

  /**
   * Send a message in an existing conversation.
   * @param {string} conversationId
   * @param {string} message
   */
  sendMessage: (conversationId, message) =>
    apiFetch(`/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),

  /**
   * Fetch all messages in a conversation.
   * @param {string} conversationId
   */
  getMessages: (conversationId) =>
    apiFetch(`/conversations/${conversationId}/messages`),

  /**
   * Delete a conversation by ID.
   * @param {string} conversationId
   */
  deleteConversation: (conversationId) =>
    apiFetch(`/conversations/${conversationId}`, { method: 'DELETE' }),
};
