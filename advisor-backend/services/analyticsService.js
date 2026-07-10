// analyticsService.js
// Proxy/client to call the Python advisor-analytics service

const ANALYTICS_BASE = process.env.ANALYTICS_SERVICE_URL || 'http://localhost:8000';

/**
 * Fetch fund recommendations from the analytics service.
 * @param {{ riskProfile: string, horizon: string, amount: number }} params
 */
export async function getFundRecommendations(params) {
  const res = await fetch(`${ANALYTICS_BASE}/api/recommendations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Analytics service error ${res.status}: ${text}`);
  }

  return res.json();
}

/**
 * Fetch analytics/performance data for a list of fund scheme codes.
 * @param {string[]} schemeCodes
 */
export async function getFundAnalytics(schemeCodes) {
  const res = await fetch(`${ANALYTICS_BASE}/api/analytics`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ schemeCodes }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Analytics service error ${res.status}: ${text}`);
  }

  return res.json();
}
