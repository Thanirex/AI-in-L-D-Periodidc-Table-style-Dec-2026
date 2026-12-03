# The Periodic Table of AI in L&D

An interactive periodic table of **73 verified, real-world enterprise AI deployments** across Learning & Development — organized into 6 categories:

- **Agentic Workflows** (12)
- **Voice & Roleplay** (11)
- **Coaching & Skills** (13)
- **Assessment & QA** (12)
- **GenAI Video & Animation** (15)
- **GenAI Visuals & Audio** (10)

Click any element tile to view the full L&D workflow, verified impact metric, and primary source link. Filter by AI Type, click category headers, or search across companies and use cases.

## How It Was Built (Multi-Agent Workflow)

This dataset and web app were built using a 3-phase multi-agent swarm:

1. **Parallel Web Research (6 Research Agents — Gemini 4 Hydrogen):**
   Six specialized subagents ran simultaneously — one per L&D category — researching documented enterprise case studies, engineering write-ups, and public announcements, collecting **83 raw company deployments** into structured JSON chunks.
2. **Audit, Deduplication & Verification (Verifier Agent — Gemini 4 Neon):**
   A dedicated verifier agent audited every entry against strict inclusion rules (named enterprise only, concrete L&D workflow, documented impact metric, direct `https://` source link), **rejected 10 entries** (2 duplicates, 3 missing impact metrics, 2 vendor/commercial launch claims, 3 bare homepage URLs), assigned sequential atomic numbers `1–73` and 73 unique 2-letter symbols, and validated the merged `data/ld_ai_cases.json` schema via Node.js.
3. **Interactive App Build (Coordinator — Gemini 4 Neon):**
   Built and type-checked the React + TypeScript + Tailwind CSS periodic table UI directly from `data/ld_ai_cases.json` and packaged it for Vercel deployment.

## Inspiration & Credits

This project was inspired by the format and visual design of **The Periodic Table of AI in HR** by **Mary Kate Stimmler**, shared in [this LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7533186870441078784/). Full credit for the original concept and editorial layout inspiration goes to her work.

## Author

Built by **Thaneesh Varma** — [LinkedIn](https://www.linkedin.com/in/thaneeshvarma/)

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS v4 + Lucide Icons
- Static JSON dataset (`data/ld_ai_cases.json`)

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

This repository is pre-configured for Vercel (`vercel.json`):

1. Push this folder to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel will automatically detect Vite, run `npm run build`, and serve `dist/`.
