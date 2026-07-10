// useConversation.js
// Hook to manage conversation state and interactions with the backend

import { useState, useCallback } from 'react';

export function useConversation() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (message) => {
    // TODO: implement message sending via conversationService
    setIsLoading(true);
    setError(null);
    try {
      // placeholder
      setMessages((prev) => [...prev, { role: 'user', content: message }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearConversation = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearConversation };
}
