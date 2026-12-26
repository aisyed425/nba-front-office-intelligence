# System Architecture

## 1. Project Overview

NBA Front Office Intelligence is a full-stack basketball analytics platform designed to help users evaluate NBA players through statistical analysis, data visualization, and machine learning.

The application follows a client-server architecture, with a Next.js frontend communicating with a Python FastAPI backend through REST API endpoints.

## 2. Technology Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | Next.js, React, TypeScript | User interface and navigation |
| Styling | Tailwind CSS | Responsive dashboard design |
| Visualization | Recharts | Statistical charts and comparisons |
| Backend | Python, FastAPI | REST API and data processing |
| Data Processing | Pandas, NumPy | Cleaning and transforming NBA statistics |
| Machine Learning | Scikit-learn, PyTorch (planned) | Player analysis and predictive modelling |
| Database | PostgreSQL (planned) | Persistent data storage |
| AI Integration | OpenAI API (planned) | Natural-language basketball analysis |

## 3. High-Level Architecture

The application is organized into four main layers:

1. **Frontend:** Displays NBA statistics, player profiles, comparisons, and visualizations.
2. **Backend API:** Receives frontend requests, processes data, and returns structured responses.
3. **Data Layer:** Stores and processes NBA player statistics.
4. **Analytics and Intelligence:** Will provide machine learning models, player similarity analysis, predictions, and AI-powered scouting.

### Request Flow

1. A user interacts with the Next.js frontend.
2. The frontend sends an HTTP request to the FastAPI backend.
3. FastAPI retrieves or processes the relevant player data.
4. The backend returns a JSON response.
5. The frontend renders the results through tables, cards, and charts.

## 4. Backend Structure

The backend is built using FastAPI and currently exposes the following endpoints:

| Endpoint | Description |
|---|---|
| `GET /` | API health check |
| `GET /players` | Retrieve players with optional search, team, and limit filters |
| `GET /players/{player_id}` | Retrieve an individual player's profile |
| `GET /players/compare` | Compare two players across selected statistics |
| `GET /analytics/overview` | Retrieve league-wide overview statistics |
| `GET /analytics/leaderboards` | Retrieve statistical leaderboards |

The backend uses Pandas DataFrames to process player statistics and converts responses into JSON-compatible records.

## 5. Frontend Structure

The frontend uses Next.js App Router to organize the application's pages.

| Route | Purpose |
|---|---|
| `/` | League overview dashboard |
| `/players` | Player search and analytics |
| `/players/[playerId]` | Individual player profile |
| `/compare` | Side-by-side player comparison |

Recharts is used to visualize player production and shooting efficiency.

## 6. Data Pipeline

The current data pipeline consists of:

1. **Data Ingestion:** Retrieve NBA player statistics from an external dataset.
2. **Data Cleaning:** Process the raw CSV using Pandas.
3. **Data Storage:** Save the cleaned dataset in `data/processed/`.
4. **API Integration:** Load the processed dataset into the FastAPI backend.
5. **Frontend Delivery:** Return relevant statistics to the Next.js application.

Current dataset coverage is the 2025–26 NBA regular season. Its external source and completeness should be independently verified before treating it as an authoritative league dataset.

## 7. Planned Architecture Improvements

The following components are planned for future development:

- PostgreSQL integration for persistent and structured data storage.
- Multi-season NBA statistics and historical player tracking.
- Player similarity using normalized statistical features and cosine similarity.
- Player archetype discovery using K-Means clustering.
- Predictive models for player performance.
- Probabilistic NBA game simulations.
- AI-powered scouting using natural-language queries grounded in actual player statistics.

As these features are implemented, the architecture will evolve to support more sophisticated analytics and data workflows.