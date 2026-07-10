"""app/routes/analytics.py — Analytics Blueprint."""

from flask import Blueprint, request, jsonify
from analytics import run_recommendation_pipeline

bp = Blueprint("analytics", __name__)


@bp.post("/recommendations")
def recommendations():
    """
    POST /api/analytics/recommendations
    Body: { riskProfile, horizon, amount }
    """
    data = request.get_json(force=True) or {}
    risk_profile = data.get("riskProfile", "moderate")
    horizon = data.get("horizon", "medium")
    amount = float(data.get("amount", 5000))

    result = run_recommendation_pipeline(risk_profile, horizon, amount)
    return jsonify(result), 200
