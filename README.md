# The Periodic Table of AI in L&D

An interactive periodic table of **73 verified, real-world enterprise AI deployments** across Learning & Development — organized into 6 categories:

- **Agentic Workflows** (12)
- **Voice & Roleplay** (11)
- **Coaching & Skills** (13)
- **Assessment & QA** (12)
- **GenAI Video & Animation** (15)
- **GenAI Visuals & Audio** (10)

Click any element tile to view the full L&D workflow, verified impact metric, and primary source link. Filter by AI Type, click category headers, or search across companies and use cases.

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
