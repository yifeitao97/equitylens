# EquityLens

AI-assisted equity research platform built as a portfolio-grade full-stack project.

## Current MVP

- Next.js 16 + React + TypeScript frontend
- ASP.NET Core (.NET 10) REST API
- Deterministic DuPont and valuation calculations in C#
- PostgreSQL container ready for persistence work
- Docker Compose local development
- GitHub Actions CI
- Sample data for AAPL, MSFT, NVDA and TSLA

## Architecture

```text
Browser
  |
  v
Next.js / React / TypeScript
  |
  v
ASP.NET Core REST API
  |
  +--> Financial Analysis Service
  |
  +--> PostgreSQL (next milestone)
  |
  +--> Financial Data Provider (next milestone)
  |
  +--> LLM Analysis Layer (later milestone)
```

## Run locally with Docker

Prerequisites: Docker Desktop with Docker Compose enabled.

```bash
cp .env.example .env
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend health: http://localhost:5000/health

Try tickers: `AAPL`, `MSFT`, `NVDA`, `TSLA`.

Stop:

```bash
docker compose down
```

Remove local database volume too:

```bash
docker compose down -v
```

## GitHub first push

Create an empty GitHub repository named `equitylens` without adding a README, .gitignore, or licence. Then in this project directory:

```bash
git init
git add .
git commit -m "feat: bootstrap EquityLens full-stack MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/equitylens.git
git push -u origin main
```

If GitHub asks you to authenticate, use GitHub CLI (`gh auth login`) or Git Credential Manager rather than putting a password in the command.

## Roadmap

### Milestone 1 — Real financial data
- Choose provider
- Company/profile endpoint
- Income statement, balance sheet and cash flow ingestion
- PostgreSQL persistence
- Ratio engine tests

### Milestone 2 — Analysis UX
- Historical financial charts
- Five-year DuPont trends
- Peer comparison
- Better loading/error states

### Milestone 3 — AI layer
- Structured LLM output
- Porter Five Forces
- Financial interpretation
- Risk analysis
- Grounding and citations

### Milestone 4 — Engineering depth
- Redis caching
- Background jobs
- Authentication
- Saved reports/watchlists
- Integration/unit/E2E tests
- Observability

### Milestone 5 — Deployment
- AWS deployment
- CI/CD
- Custom domain
- Production secrets management

## Important design principle

LLMs do not calculate core financial metrics. Numerical ratios are produced by deterministic C# services. The LLM receives structured calculated metrics and source context only for interpretation and narrative generation.
