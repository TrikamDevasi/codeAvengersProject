"""app/routes/funds.py — Funds Blueprint."""

from flask import Blueprint, jsonify
from app.services.fundService import FundService

bp = Blueprint("funds", __name__)
_service = FundService()


@bp.get("/")
def list_funds():
    """GET /api/funds — return all cached funds."""
    return jsonify(_service.get_all_funds()), 200


@bp.get("/<scheme_code>")
def get_fund(scheme_code: str):
    """GET /api/funds/<scheme_code> — return a single fund's details."""
    fund = _service.get_fund_by_code(scheme_code)
    if fund is None:
        return jsonify({"message": "Fund not found"}), 404
    return jsonify(fund), 200
