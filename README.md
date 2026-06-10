# Bajaj Hackathon — Graph Hierarchy Analyzer

Full-stack graph processing application for the **SIT Full Stack Engineering Challenge**.

## Project Structure

```
bajaj-hackathon/
├── backend/          # Express.js REST API (POST /api/graph)
├── frontend/         # Next.js 15 UI
└── README.md
```

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Runs at **http://localhost:4000**

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000**

## API

```bash
curl -X POST http://localhost:4000/api/graph \
  -H "Content-Type: application/json" \
  -d '{"edges": ["A->B", "A->C", "B->D"]}'
```

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Express.js, TypeScript |
| Deployment | Vercel |

## Deployment

Deploy **backend** and **frontend** as separate Vercel projects (or backend on Render/Railway).

Set `NEXT_PUBLIC_API_URL` in the frontend to your backend URL.

## Before Submission

Update credentials in `backend/src/lib/graphProcessor.ts`:

- `user_id`
- `email_id`
- `enrollment_number`

## License

MIT
