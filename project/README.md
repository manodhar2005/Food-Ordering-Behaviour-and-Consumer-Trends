# Food Ordering Behaviour and Consumer Trends

A structured analytics study of online food ordering behaviour, built on a
50,000-record dataset spanning cuisines, cities, meal types, mood, hunger
level, and delivery outcomes. The project combines a Flask web application,
an embedded Tableau dashboard, and a Tableau Story to present the analysis
in a single, decision-ready view.

**Live dataset stats:** 50,000 records · 19 features · no missing values · no duplicate records

---

## Project Structure

```
project/
│
├── app.py                 # Flask application and routes
├── requirements.txt       # Python dependencies
│
├── templates/
│   ├── layout.html         # Base template (navbar, footer, shared head)
│   ├── index.html          # Home: hero, overview, objectives, dataset, technology
│   ├── dashboard.html       # Embedded Tableau dashboard
│   ├── story.html          # Embedded Tableau story
│   └── insights.html       # Key insights and recommendations
│
└── static/
    ├── css/
    │   └── style.css       # Design system and styling
    ├── js/
    │   └── main.js         # Navbar scroll state, animated counters, footer year
    ├── images/
    └── vendor/
```

## Tech Stack

| Layer       | Technology              |
|-------------|--------------------------|
| Backend     | Python, Flask            |
| Frontend    | HTML5, CSS3, Bootstrap 5, JavaScript |
| Visualization | Tableau (Dashboard + Story, embedded via Tableau JS Embedding API v3) |
| Data        | CSV, 50,000 records, 19 features |

## Getting Started

### Prerequisites

- Python 3.10 or later
- pip

### Installation

```bash
# Clone the repository
git clone https://github.com/manodhar2005/Food-Ordering-Behaviour-and-Consumer-Trends.git
cd Food-Ordering-Behaviour-and-Consumer-Trends/project

# Install dependencies
pip install -r requirements.txt

# Run the application
python app.py
```

The app will be available at:

```
http://127.0.0.1:5000
```

## Pages

| Route         | Description                                              |
|---------------|------------------------------------------------------------|
| `/`           | Home — hero, project overview, objectives, dataset summary, technology stack |
| `/dashboard`  | Interactive Tableau dashboard embedded in the page |
| `/story`      | Tableau Story walkthrough of the dataset |
| `/insights`   | Key insights, business recommendations, and conclusion |

## Dataset Overview

The dataset captures order-level and behavioural context for each transaction:

`Order ID` · `User ID` · `Age` · `City` · `Order Time` · `Day Type` ·
`Cuisine` · `Meal Type` · `Restaurant Type` · `Order Value` ·
`Discount Applied` · `Delivery Fee` · `Time Taken to Order` ·
`Rating Given` · `Repeat Order` · `Mood` · `Hunger Level` · `Company` ·
`Rainy Weather`

## Tableau Resources

- **Dashboard:** [View on Tableau Public](https://public.tableau.com/views/FoodOrderingBehaviourandConsumerTrends/Dashboard1?publish=yes)
- **Story:** [View on Tableau Public](https://public.tableau.com/views/FoodOrderingBehaviourandConsumerTrends_/Story1?publish=yes)

## Key Insights

The analysis covers:

- Customer preferences across age, city, and company type
- Cuisine and meal-type trends
- Order value and discount behaviour
- Delivery performance and weather impact
- Customer ratings and satisfaction drivers
- Repeat ordering and retention patterns
- Business recommendations based on the above

See the [`/insights`](#pages) page for the full breakdown.

## License

This project is for academic and internship demonstration purposes.
