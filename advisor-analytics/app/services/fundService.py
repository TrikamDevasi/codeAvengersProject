"""
app/services/fundService.py

Fetches mutual fund data from the mfapi.in public API.
Falls back to an empty list if the API is unavailable.
"""

import requests
from typing import List, Optional
from app.models.fundModels import Fund

MFAPI_BASE = "https://api.mfapi.in"

# Simple in-memory cache so we don't hammer the API on every request
_cache: dict[str, list] = {}

CATEGORY_MAP = {
    "conservative": ["Debt", "Liquid", "Overnight", "Ultra Short Duration"],
    "moderate":     ["Hybrid", "Balanced Advantage", "Multi Asset"],
    "aggressive":   ["Equity", "Small Cap", "Mid Cap", "Flexi Cap"],
}


class FundService:
    def get_all_funds(self) -> list:
        if "all" not in _cache:
            try:
                resp = requests.get(f"{MFAPI_BASE}/mf", timeout=10)
                _cache["all"] = resp.json() if resp.ok else []
            except Exception:
                _cache["all"] = []
        return _cache["all"]

    def get_fund_by_code(self, scheme_code: str) -> Optional[dict]:
        try:
            resp = requests.get(f"{MFAPI_BASE}/mf/{scheme_code}", timeout=10)
            return resp.json() if resp.ok else None
        except Exception:
            return None

    def get_eligible_funds(self, risk_profile: str, horizon: str) -> List[Fund]:
        """
        Returns a list of Fund objects matching the risk profile.
        NOTE: This is a stub — plug in real filtering logic as needed.
        """
        categories = CATEGORY_MAP.get(risk_profile, CATEGORY_MAP["moderate"])
        all_funds = self.get_all_funds()

        matched = [
            f for f in all_funds
            if any(cat.lower() in f.get("schemeName", "").lower() for cat in categories)
        ][:20]  # limit for speed

        return [
            Fund(
                scheme_code=str(f.get("schemeCode", "")),
                name=f.get("schemeName", ""),
                category=risk_profile,
                amc_name=f.get("fundHouse", ""),
                nav=0.0,
                cagr_3y=None,
                expense_ratio=None,
            )
            for f in matched
        ]
