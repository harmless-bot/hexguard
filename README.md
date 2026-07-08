# HexGuard

Full-stack web application for hexadecimal data conversion, payload inspection, and heuristic string analysis.

## Features

- Hexadecimal string encoding and decoding routes
- Heuristic payload inspection and statistical metrics
- Attack pattern simulation endpoint

## Tech Stack

- Node.js / Express
- JavaScript
- React / Vite

## Project Structure

- `backend/routes/` - API endpoints (`encode.js`, `decode.js`, `analyze.js`, `simulate.js`, `stats.js`)
- `frontend/` - Single-page React interface

## Installation

### Prerequisites

- Node.js 18+

### Setup

```bash
git clone https://github.com/harmless-bot/hexguard.git
cd hexguard
cd backend && npm install
cd ../frontend && npm install
```

## Usage

Start both backend server and frontend development client:

```bash
# In terminal 1
cd backend && node server.js

# In terminal 2
cd frontend && npm run dev
```

## API

- `POST /encode` - Converts UTF-8 string payload to hexadecimal representation
- `POST /decode` - Decodes hexadecimal input to raw text
- `POST /analyze` - Evaluates input entropy and character distribution

## Scripts

- `npm run dev` (frontend) - Launch local UI development server

## Contributing

Include unit tests for any added parser logic.

## License

MIT License.
