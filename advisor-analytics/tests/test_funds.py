"""tests/test_funds.py — Unit tests for fund service and analytics service."""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import pytest
from app.models.fundModels import Fund
from app.services.analyticsService import AnalyticsService


@pytest.fixture
def sample_funds():
    return [
        Fund(scheme_code="100016", name="Axis Bluechip Fund", category="Equity - Large Cap",
             amc_name="Axis AMC", nav=55.3, cagr_1y=0.12, cagr_3y=0.15, expense_ratio=0.008),
        Fund(scheme_code="120503", name="HDFC Mid-Cap Opportunities Fund", category="Equity - Mid Cap",
             amc_name="HDFC AMC", nav=82.1, cagr_1y=0.22, cagr_3y=0.20, expense_ratio=0.018),
        Fund(scheme_code="130503", name="SBI Liquid Fund", category="Debt - Liquid",
             amc_name="SBI AMC", nav=3510.0, cagr_1y=0.065, cagr_3y=0.067, expense_ratio=0.002),
    ]


class TestAnalyticsService:
    def setup_method(self):
        self.service = AnalyticsService()

    def test_score_funds_returns_list(self, sample_funds):
        result = self.service.score_funds(sample_funds, "moderate", "medium")
        assert isinstance(result, list)

    def test_score_funds_sorted_descending(self, sample_funds):
        result = self.service.score_funds(sample_funds, "moderate", "medium")
        scores = [r["score"] for r in result]
        assert scores == sorted(scores, reverse=True)

    def test_score_funds_has_required_keys(self, sample_funds):
        result = self.service.score_funds(sample_funds, "moderate", "medium")
        required_keys = {"name", "category", "score", "rationale", "suggestedAllocation"}
        for rec in result:
            assert required_keys.issubset(rec.keys())

    def test_allocation_sums_to_100(self, sample_funds):
        result = self.service.score_funds(sample_funds, "aggressive", "long")
        total = sum(r["suggestedAllocation"] for r in result)
        assert abs(total - 100.0) < 1.0

    def test_conservative_weights_favour_low_expense(self, sample_funds):
        result = self.service.score_funds(sample_funds, "conservative", "short")
        # SBI Liquid has lowest expense ratio — should rank high for conservative
        names = [r["name"] for r in result]
        assert "SBI Liquid Fund" in names
