"""
analytics.py — Top-level analytics orchestration helpers.

Used by routes and services to run end-to-end fund analysis pipelines.
"""

from app.services.analyticsService import AnalyticsService
from app.services.fundService import FundService


def run_recommendation_pipeline(risk_profile: str, horizon: str, amount: float) -> dict:
    """
    Full pipeline: fetch eligible funds → score → return top recommendations.

    Args:
        risk_profile: 'conservative' | 'moderate' | 'aggressive'
        horizon:      'short' | 'medium' | 'long'
        amount:       monthly SIP amount in INR

    Returns:
        dict with 'recommendations' list and 'metadata'
    """
    fund_service = FundService()
    analytics_service = AnalyticsService()

    funds = fund_service.get_eligible_funds(risk_profile, horizon)
    scored = analytics_service.score_funds(funds, risk_profile, horizon)

    return {
        "recommendations": scored[:5],
        "metadata": {
            "risk_profile": risk_profile,
            "horizon": horizon,
            "amount": amount,
        },
    }
