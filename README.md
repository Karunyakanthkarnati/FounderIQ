# AI Startup Idea Validator

An AI-powered platform that evaluates startup ideas using market research, competitor analysis, and feasibility metrics. Built with Next.js, FastAPI, Gemini 1.5 Pro, and Firecrawl.

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Next.js    │────▶│   FastAPI    │────▶│  PostgreSQL  │
│  Frontend    │◀────│   Backend    │◀────│  Database    │
└─────────────┘     └──────┬──────┘     └─────────────┘
                           │
                    ┌──────┴──────┐
                    │             │
              ┌─────▼─────┐ ┌────▼──────┐
              │  Gemini    │ │ Firecrawl  │
              │  1.5 Pro   │ │ Web Search │
              └───────────┘ └───────────┘
```

## Features

- **Startup Analysis**: Enter an idea + problem statement → get a comprehensive report
- **Market Analysis**: TAM/SAM/SOM calculation, CAGR, market trends
- **Competitor Analysis**: Identifies top competitors with pricing, features, and funding
- **Unit Economics**: CAC, LTV, LTV/CAC ratio with interpretation
- **SDG Impact**: Maps to UN Sustainable Development Goals
- **Development Effort**: Complexity score, timeline, team, and cost estimates
- **Go-To-Market Strategy**: Channels, pricing, distribution, partnerships
- **Risk Analysis**: Technical, market, regulatory, competition risks
- **Startup Score**: Weighted 0-10 score with category breakdown
- **Follow-up Chat**: Ask questions about your analyzed idea
- **Visual Dashboard**: Charts, gauges, color-coded indicators

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | Next.js 14, React, TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Backend | Python FastAPI |
| AI Model | Google Gemini 1.5 Pro |
| Web Search | Firecrawl API |
| Database | PostgreSQL (async) |
| ORM | SQLAlchemy 2.0 |

## Prerequisites

- **Node.js** 18+
- **Python** 3.10+
- **PostgreSQL** 14+
- **Gemini API Key** – [Get one here](https://aistudio.google.com/app/apikey)
- **Firecrawl API Key** – [Get one here](https://firecrawl.dev)

## Quick Start

### 1. Clone & Setup Environment

```bash
cd hackathon_genai

# Backend
cd backend
cp .env.example .env
# Edit .env with your API keys and database URL
```

### 2. Create PostgreSQL Database

```bash
createdb startup_validator
# Or via psql:
# CREATE DATABASE startup_validator;
```

### 3. Start Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Linux/Mac
# venv\Scripts\activate         # Windows

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 4. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

### 5. Open the App

Visit **http://localhost:3000**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analyze` | Analyze a startup idea |
| GET | `/api/ideas` | List all analyzed ideas |
| GET | `/api/ideas/{id}` | Get full report for an idea |
| DELETE | `/api/ideas/{id}` | Delete an idea |
| POST | `/api/chat` | Send follow-up question |
| GET | `/api/chat/{id}` | Get chat history |

## Environment Variables

Create `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
FIRECRAWL_API_KEY=your_firecrawl_api_key
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/startup_validator
```

## Project Structure

```
hackathon_genai/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── config.py            # Settings & environment
│   │   ├── database.py          # Async SQLAlchemy setup
│   │   ├── models.py            # Database models
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── routes.py            # API endpoints
│   │   ├── prompts.py           # Gemini prompt templates
│   │   └── services/
│   │       ├── gemini_service.py    # Gemini AI integration
│   │       ├── firecrawl_service.py # Web research
│   │       └── analysis_service.py  # Orchestrator
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── IdeaForm.tsx
│   │   │   ├── LoadingState.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ChatPanel.tsx
│   │   │   ├── sections/
│   │   │   │   ├── OverviewSection.tsx
│   │   │   │   ├── MarketSection.tsx
│   │   │   │   ├── CompetitorsSection.tsx
│   │   │   │   ├── SolutionsSection.tsx
│   │   │   │   ├── UnitEconomicsSection.tsx
│   │   │   │   ├── SDGSection.tsx
│   │   │   │   ├── DevelopmentSection.tsx
│   │   │   │   ├── GTMSection.tsx
│   │   │   │   ├── RiskSection.tsx
│   │   │   │   └── ScoreSection.tsx
│   │   │   └── charts/
│   │   │       ├── TAMSAMSOMChart.tsx
│   │   │       ├── LTVvsCAChart.tsx
│   │   │       ├── StartupScoreGauge.tsx
│   │   │       └── TimelineChart.tsx
│   │   └── lib/
│   │       ├── types.ts
│   │       ├── api.ts
│   │       └── utils.ts
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
└── README.md
```

## How It Works

1. **User submits** a startup idea + problem statement
2. **Gemini extracts** structured information (industry, target users, tech type, etc.)
3. **Firecrawl performs** 4-5 targeted web searches for market intelligence
4. **Gemini analyzes** all data and produces a comprehensive JSON report
5. **Frontend renders** the report as an interactive dashboard with charts
6. **User can chat** with AI for follow-up questions about the analysis

## Scoring Formula

```
Startup Score = (Market Size × 0.20) + (Market Growth × 0.15) +
                (Competition × 0.15) + (Feasibility × 0.20) +
                (ROI Potential × 0.20) + (Risk × 0.10)
```

Each sub-score is rated 0-10. Final score is out of 10.

## License

MIT
