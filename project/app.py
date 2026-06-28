"""
Food Ordering Behaviour and Consumer Trends — Analytics Project Website
Flask application entry point.
"""

from flask import Flask, render_template

app = Flask(__name__)

# ---------------------------------------------------------------------------
# Project / dataset metadata
# Centralised here so every template can pull consistent figures without
# duplicating numbers across HTML files.
# ---------------------------------------------------------------------------
PROJECT_CONTEXT = {
    "project_title": "Food Ordering Behaviour and Consumer Trends",
    "project_subtitle": "A Structured Analysis of Choices and Habits",
    "dataset_records": 50000,
    "dataset_features": 19,
    "tableau_dashboard_url": (
        "https://public.tableau.com/views/"
        "FoodOrderingBehaviourandConsumerTrends/Dashboard1?publish=yes"
    ),
    "tableau_story_url": (
        "https://public.tableau.com/views/"
        "FoodOrderingBehaviourandConsumerTrends_/Story1?publish=yes"
    ),
}


@app.context_processor
def inject_project_context():
    """Make PROJECT_CONTEXT available to every template automatically."""
    return PROJECT_CONTEXT


@app.route("/")
def home():
    """Landing page: hero, project overview, objectives, dataset, technology."""
    return render_template("index.html", active_page="home")


@app.route("/dashboard")
def dashboard():
    """Embedded Tableau dashboard page."""
    return render_template("dashboard.html", active_page="dashboard")


@app.route("/story")
def story():
    """Embedded Tableau story page."""
    return render_template("story.html", active_page="story")


@app.route("/insights")
def insights():
    """Key insights and business recommendations page."""
    return render_template("insights.html", active_page="insights")


if __name__ == "__main__":
    app.run(debug=True)
