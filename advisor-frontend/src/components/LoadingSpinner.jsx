// LoadingSpinner.jsx
// Reusable loading spinner with optional message

import React from 'react';
import '../styles/components.css';

/**
 * @param {{ message?: string, size?: 'sm' | 'md' | 'lg' }} props
 */
export default function LoadingSpinner({ message = '', size = 'md' }) {
  const sizeMap = { sm: '1rem', md: '1.5rem', lg: '2.5rem' };

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      role="status"
      aria-label={message || 'Loading…'}
    >
      <span
        className="spinner"
        style={{ width: sizeMap[size], height: sizeMap[size] }}
      />
      {message && (
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted, #6b7280)' }}>
          {message}
        </span>
      )}
    </div>
  );
}
