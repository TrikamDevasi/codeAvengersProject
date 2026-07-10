// Disclaimer.jsx
// Renders a legal disclaimer banner for the AI advisor

import React from 'react';
import '../styles/components.css';

/**
 * @param {{ compact?: boolean }} props
 */
export default function Disclaimer({ compact = false }) {
  return (
    <div className={`disclaimer-banner${compact ? ' disclaimer-banner--compact' : ''}`}>
      <strong>Disclaimer:</strong>{' '}
      The recommendations provided by this AI Mutual Fund Advisor are for informational
      purposes only and do not constitute financial advice. Past performance is not
      indicative of future results. Please consult a SEBI-registered investment advisor
      before making any investment decisions.
    </div>
  );
}
