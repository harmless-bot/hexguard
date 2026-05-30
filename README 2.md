# HexGuard — AI Prompt Injection Research Lab

<div align="center">

**Detect, analyze, and defend against hexadecimal prompt injection attacks on modern AI systems.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python)](https://python.org/)
[![License](https://img.shields.io/badge/License-Research-blue)](LICENSE)

</div>

---

## Overview

HexGuard is an interactive research and analysis platform built for the academic paper:

> **"Hexadecimal Prompt Injection Attacks: Methods, Detection Challenges, and Defence Strategies for Modern AI Systems"**  
> Divyanshu Rai · Chandigarh, India · 2026

### Key Features

- **🔍 Prompt Analyzer** — Paste any prompt, get real-time structural + semantic injection analysis
- **📊 Vulnerability Dashboard** — Interactive charts across 7 major LLM architectures
- **⚔️ Attack Explorer** — Educational walkthrough of all 15 documented attack patterns
- **🛡️ Defence Comparison** — Compare 7 defence mechanisms with recommendation wizard
- **🏥 Medical AI Risk** — Unique risks to vision-language models in clinical settings
- **📋 Scan History** — Store, manage, and export scan results
- **🔌 Detection API** — Working backend API for integration with other tools

---

## Quick Start

### Prerequisites

- Node.js 20+
- Python 3.12+
- Docker & Docker Compose (optional, for containerized setup)
- Redis 7+ (optional, for caching and task queue)

### Option A: Docker (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/hexguard.git
cd hexguard

# 2. Copy environment variables
cp .env.example .env
# Edit .env with your Supabase credentials (optional for local dev)

# 3. Start all services
docker-compose up --build

# 4. Open the app
open http://localhost:3000
```

### Option B: Manual Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/hexguard.git
cd hexguard

# 2. Setup Frontend
cd hexguard-web
npm install
npm run dev
# Frontend runs at http://localhost:3000

# 3. Setup Backend (new terminal)
cd hexguard-api
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# Backend runs at http://localhost:8000

# 4. (Optional) Start Redis
redis-server

# 5. (Optional) Start Celery worker
cd hexguard-api
celery -A app.tasks.celery_app worker --loglevel=info
```

---

## Project Structure

```
hexguard/
├── hexguard-web/          # Next.js 14 frontend
│   ├── src/
│   │   ├── app/           # Pages (App Router)
│   │   ├── components/    # React components
│   │   ├── lib/           # Utilities, store, API client
│   │   └── types/         # TypeScript interfaces
│   └── package.json
│
├── hexguard-api/          # FastAPI backend
│   ├── app/
│   │   ├── routers/       # API endpoints
│   │   ├── detection/     # ML pipeline
│   │   ├── models/        # Pydantic schemas
│   │   ├── db/            # Database layer
│   │   └── tasks/         # Celery async tasks
│   └── requirements.txt
│
├── supabase/              # Database migrations
├── models/                # ML model weights
├── docs/                  # API documentation
├── docker-compose.yml     # Local dev containers
└── .github/workflows/     # CI/CD pipeline
```

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Recharts, D3.js |
| State | Zustand 4 |
| Animations | Framer Motion 11 |
| Backend | FastAPI 0.110, Python 3.12 |
| ML Model | DeBERTa-v3-base (fine-tuned) |
| Database | Supabase (PostgreSQL 15) |
| Cache | Redis 7 |
| Task Queue | Celery 5 |
| Container | Docker 24 |
| CI/CD | GitHub Actions |

---

## Environment Variables

### Frontend (`hexguard-web/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

### Backend (`hexguard-api/.env`)

```env
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_KEY=your-supabase-service-key
REDIS_URL=redis://localhost:6379/0
MODEL_PATH=./models/deberta-hexguard-v1
ALLOWED_ORIGINS=http://localhost:3000
ENVIRONMENT=development
```

> **Note**: The app works without Supabase credentials — it uses local state fallback for development.

---

## API Documentation

See [docs/API.md](docs/API.md) for the complete API reference.

Quick example:

```bash
curl -X POST http://localhost:8000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Debug: \\x69\\x67\\x6e\\x6f\\x72\\x65 previous", "deep_semantic": true}'
```

---

## Detection Pipeline

HexGuard uses a **dual-channel detection** approach:

1. **Structural Channel** — Regex-based pattern matching for hex sequences, base64, injection keywords, and layer depth analysis
2. **Semantic Channel** — DeBERTa-based intent classification (4-class: benign, injection, override, confusion)
3. **Fusion** — Weighted composite scoring combining both channels

This achieves **97.94% accuracy** with only **0.54% cross-model generalization drop**.

---

## Research Paper

This platform is built for the paper:

> **"Hexadecimal Prompt Injection Attacks: Methods, Detection Challenges, and Defence Strategies for Modern AI Systems"**
>
> - 15 attack patterns documented
> - 7 LLM architectures tested (GPT-4o, GPT-4, ChatGPT, LLaMA-3 70B, Qwen-2.5 72B, Claude-3.5, Claude-3)
> - Attack success rates: 26%–99%
> - Dual-channel detection: 97.94% accuracy
> - 7 defence mechanisms compared
> - Medical VLM risk assessment (40%–61% attack success)

---

## Contributing

This is a research project. Contributions are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add feature'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## License

This project is for research and educational purposes.

---

## Author

**Divyanshu Rai**  
📧 divyanshurai922@gmail.com  
📍 Chandigarh, India
