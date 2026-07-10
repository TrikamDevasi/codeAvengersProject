"""app/utils/helpers.py — Shared utility functions for the analytics service."""

from typing import Optional


def safe_float(value, default: float = 0.0) -> float:
    """Convert a value to float, returning default on failure."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def clamp(value: float, min_val: float, max_val: float) -> float:
    """Clamp a value between min and max."""
    return max(min_val, min(value, max_val))


def annualise_return(total_return: float, years: float) -> Optional[float]:
    """
    Convert total return to CAGR.
    total_return: e.g. 0.35 for 35% total gain
    years: investment duration
    """
    if years <= 0:
        return None
    return (1 + total_return) ** (1 / years) - 1


def format_inr(amount: float) -> str:
    """Format a number as Indian Rupee string."""
    return f"₹{amount:,.0f}"


def risk_label(risk_profile: str) -> str:
    labels = {
        "conservative": "Low Risk",
        "moderate": "Moderate Risk",
        "aggressive": "High Risk",
    }
    return labels.get(risk_profile, risk_profile.title())
