// VoiceButton.jsx
// Mic button that triggers speech recognition

import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import '../styles/components.css';

/**
 * @param {{ onResult: (transcript: string) => void }} props
 */
export default function VoiceButton({ onResult }) {
  const { isListening, startListening, stopListening, isSupported } =
    useSpeechRecognition({ onResult });

  if (!isSupported) return null;

  const handleClick = () => (isListening ? stopListening() : startListening());

  return (
    <button
      type="button"
      id="voice-btn"
      className={`voice-btn${isListening ? ' voice-btn--active' : ''}`}
      onClick={handleClick}
      aria-label={isListening ? 'Stop listening' : 'Start voice input'}
      title={isListening ? 'Stop' : 'Speak'}
    >
      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
    </button>
  );
}
