# Graph Analyzer — Backend

Express.js REST API for graph hierarchy processing.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/graph` | Process graph edges |
| `GET` | `/health` | Health check |

## Setup

```bash
cd backend
npm install
npm run dev
```

Server runs at **http://localhost:4000**

## Test

```bash
npm test
```

## API Example

```bash
curl -X POST http://localhost:4000/api/graph \
  -H "Content-Type: application/json" \
  -d '{"edges": ["A->B", "A->C", "B->D"]}'
```
