"""app/__init__.py — Flask application factory."""

from flask import Flask
from flask_cors import CORS
from app.routes import analytics as analytics_bp, funds as funds_bp


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)

    app.register_blueprint(analytics_bp.bp, url_prefix="/api/analytics")
    app.register_blueprint(funds_bp.bp,     url_prefix="/api/funds")

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app
