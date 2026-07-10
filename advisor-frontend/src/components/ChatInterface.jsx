// ChatInterface.jsx
// Main chat UI — wraps MessageList, input box, and VoiceButton

import React, { useState, useRef, useEffect } from 'react';
import MessageList from './MessageList';
import VoiceButton from './VoiceButton';
import { useConversation } from '../hooks/useConversation';
import '../styles/components.css';

export default function ChatInterface() {
  const { messages, isLoading, sendMessage } = useConversation();
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    await sendMessage(text);
  };

  const handleVoiceResult = (transcript) => {
    setInput(transcript);
    inputRef.current?.focus();
  };

  return (
    <div className="chat-container">
      <MessageList messages={messages} isLoading={isLoading} />
      <form className="chat-input-row" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="chat-input"
          type="text"
          placeholder="Ask about mutual funds…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />
        <VoiceButton onResult={handleVoiceResult} />
        <button type="submit" disabled={isLoading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
