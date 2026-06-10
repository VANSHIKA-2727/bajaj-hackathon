# Graph Hierarchy Analyzer

Production-ready full-stack application for the **SIT Full Stack Engineering Challenge**.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons |
| Backend | Next.js API Route (`POST /api/graph`) |
| Deployment | Vercel |

## Project Structure

```
├── app/
│   ├── api/graph/route.ts    # REST API endpoint
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── hero-section.tsx
│   ├── hierarchy-viewer.tsx
│   ├── input-section.tsx
│   ├── results-section.tsx
│   └── summary-cards.tsx
├── lib/
│   ├── validator.ts
│   ├── graph.ts
│   ├── cycle.ts
│   ├── treeBuilder.ts
│   ├── depth.ts
│   ├── graphProcessor.ts
│   └── __tests__/graph.test.ts
├── types/graph.ts
└── hooks/use-toast.ts
```

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

### Build for Production

```bash
npm run build
npm start
```

### Run Tests

```bash
npm test
```

## API

### `POST /api/graph`

**Request:**
```json
{
  "edges": ["A->B", "A->C", "B->D"]
}
```

**Response:**
```json
{
  "user_id": "REPLACE_ME",
  "email_id": "REPLACE_ME",
  "enrollment_number": "REPLACE_ME",
  "hierarchies": [
    {
      "root": "A",
      "tree": { "B": { "D": {} }, "C": {} },
      "has_cycle": false,
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

### cURL Example

```bash
curl -X POST http://localhost:3000/api/graph \
  -H "Content-Type: application/json" \
  -d '{"edges": ["A->B", "A->C", "B->D"]}'
```

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Deploy — no environment variables required

## Before Submission

Update credentials in `lib/graphProcessor.ts`:

- `user_id`
- `email_id`
- `enrollment_number`

## Screenshots

> Add screenshots after deployment.

## License

MIT
