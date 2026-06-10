# Graph Analyzer — Frontend

Next.js 15 UI for the SIT Graph Hierarchy Analyzer.

## Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open **http://localhost:3000**

> Start the [backend](../backend) on port 4000 before analyzing graphs.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:4000` |

## Deploy (Vercel)

1. Import the `frontend` folder as a Vercel project
2. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL
3. Deploy
