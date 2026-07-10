"""app/models/fundModels.py — Pydantic-style dataclasses for fund data."""

from dataclasses import dataclass, field
from typing import Optional


@dataclass
class Fund:
    scheme_code: str
    name: str
    category: str           # e.g. "Equity - Large Cap"
    amc_name: str
    nav: float              # latest NAV
    cagr_1y: Optional[float] = None
    cagr_3y: Optional[float] = None
    cagr_5y: Optional[float] = None
    expense_ratio: Optional[float] = None
    min_sip: Optional[float] = 500.0
    risk_level: Optional[str] = None  # Low / Moderate / High / Very High


@dataclass
class FundRecommendation:
    fund: Fund
    score: float            # composite score 0–100
    rationale: str
    suggested_allocation: float  # percentage of total investment
