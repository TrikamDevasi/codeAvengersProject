// ReportDisplay.jsx
// Displays a generated mutual fund recommendation report

import React from 'react';
import { formatINR, formatPercent } from '../utils/helpers';
import Disclaimer from './Disclaimer';
import '../styles/components.css';

/**
 * @param {{ report: object | null }} props
 */
export default function ReportDisplay({ report }) {
  if (!report) return null;

  const { summary, recommendations = [], riskProfile, horizon, generatedAt } = report;

  return (
    <div className="report-card animate-fade-in">
      <h2 style={{ marginBottom: '0.25rem' }}>Your Investment Report</h2>
      {generatedAt && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted, #6b7280)', marginBottom: '1rem' }}>
          Generated: {new Date(generatedAt).toLocaleString('en-IN')}
        </p>
      )}

      {summary && (
        <section style={{ marginBottom: '1rem' }}>
          <p className="report-section-title">Summary</p>
          <p>{summary}</p>
        </section>
      )}

      {recommendations.length > 0 && (
        <section style={{ marginBottom: '1rem' }}>
          <p className="report-section-title">Recommended Funds</p>
          {recommendations.map((fund, i) => (
            <div key={i} style={{ marginBottom: '0.75rem', paddingLeft: '0.75rem', borderLeft: '3px solid var(--primary, #6366f1)' }}>
              <strong>{fund.name}</strong>
              {fund.category && <span style={{ marginLeft: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted, #6b7280)' }}>({fund.category})</span>}
              {fund.cagr && <p style={{ margin: '0.25rem 0', fontSize: '0.85rem' }}>3-yr CAGR: {formatPercent(fund.cagr)}</p>}
              {fund.minInvestment && <p style={{ margin: 0, fontSize: '0.85rem' }}>Min SIP: {formatINR(fund.minInvestment)}</p>}
            </div>
          ))}
        </section>
      )}

      <Disclaimer compact />
    </div>
  );
}
