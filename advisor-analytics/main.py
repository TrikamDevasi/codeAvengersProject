"""
main.py — Entry point for the advisor-analytics Flask service.
Run with:
    flask --app main run --port 8000        (dev)
    gunicorn -w 4 -b 0.0.0.0:8000 main:app  (prod)
"""

from dotenv import load_dotenv
load_dotenv()

from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
