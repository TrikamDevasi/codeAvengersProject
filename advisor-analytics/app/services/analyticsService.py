"""app/services/analyticsService.py — Fund scoring and analytics logic."""

from typing import List
from app.models.fundModels import Fund, FundRecommendation


class AnalyticsService:
    """
    Scores and ranks funds based on a weighted composite metric.
    Weights are adjusted per risk profile and investment horizon.
    """

    WEIGHTS = {
        "conservative": {"cagr_3y": 0.3, "expense_ratio": 0.4, "cagr_1y": 0.3},
        "moderate":     {"cagr_3y": 0.5, "expense_ratio": 0.2, "cagr_1y": 0.3},
        "aggressive":   {"cagr_3y": 0.6, "expense_ratio": 0.1, "cagr_1y": 0.3},
    }

    def score_funds(
        self, funds: List[Fund], risk_profile: str, horizon: str
    ) -> List[dict]:
        """
        Score each fund and return a sorted list of recommendation dicts.
        """
        weights = self.WEIGHTS.get(risk_profile, self.WEIGHTS["moderate"])
        scored = []
        for fund in funds:
            score = (
                (fund.cagr_3y or 0) * weights["cagr_3y"]
                + (fund.cagr_1y or 0) * weights["cagr_1y"]
                - (fund.expense_ratio or 0) * weights["expense_ratio"] * 100
            )
            scored.append(
                FundRecommendation(
                    fund=fund,
                    score=round(score, 2),
                    rationale=self._build_rationale(fund, risk_profile),
                    suggested_allocation=0.0,  # computed after sorting
                )
            )

        scored.sort(key=lambda r: r.score, reverse=True)
        # Assign equal allocation across top 5
        top = scored[:5]
        for rec in top:
            rec.suggested_allocation = round(100 / len(top), 1)

        return [self._rec_to_dict(r) for r in top]

    @staticmethod
    def _build_rationale(fund: Fund, risk_profile: str) -> str:
        return (
            f"{fund.name} suits a {risk_profile} investor with a "
            f"3-year CAGR of {fund.cagr_3y or 'N/A'}% and expense ratio of "
            f"{fund.expense_ratio or 'N/A'}%."
        )

    @staticmethod
    def _rec_to_dict(rec: FundRecommendation) -> dict:
        return {
            "schemeCode": rec.fund.scheme_code,
            "name": rec.fund.name,
            "category": rec.fund.category,
            "amcName": rec.fund.amc_name,
            "cagr3y": rec.fund.cagr_3y,
            "expenseRatio": rec.fund.expense_ratio,
            "minSip": rec.fund.min_sip,
            "score": rec.score,
            "rationale": rec.rationale,
            "suggestedAllocation": rec.suggested_allocation,
        }
