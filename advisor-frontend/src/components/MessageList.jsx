// MessageList.jsx
// Renders the scrollable list of conversation messages

import React, { useEffect, useRef } from 'react';
import LoadingSpinner from './LoadingSpinner';
import '../styles/components.css';

/**
 * @param {{ messages: Array<{role: string, content: string}>, isLoading: boolean }} props
 */
export default function MessageList({ messages = [], isLoading = false }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="chat-messages">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`message message--${msg.role === 'user' ? 'user' : 'assistant'} animate-fade-in-up`}
        >
          {msg.content}
        </div>
      ))}
      {isLoading && (
        <div className="message message--assistant">
          <LoadingSpinner size="sm" />
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
