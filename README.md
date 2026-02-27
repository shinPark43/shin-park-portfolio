# Shinhyuk Park — Portfolio

Personal portfolio website showcasing AI research, knowledge graph systems, personal full-stack projects, and an interactive AI agent interface.

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | Next.js 15 + TypeScript | SSG/SSR, file-based routing, API routes |
| Styling | Tailwind CSS v4 | Utility-first styling, responsive design |
| Animation | Framer Motion | Page transitions, scroll animations |
| AI Chatbot | Vercel AI SDK | Streaming chat UI with LLM integration |
| Content | MDX / TypeScript data files | Structured project & experience data |
| Deployment | Vercel | Frontend + serverless functions, free tier |

## Features

- **Work Experience** — Timeline of professional roles and responsibilities
- **Research** — AI research publications, projects, and contributions
- **Personal Projects** — Full-stack projects with live demos and source links
- **AI Chatbot** — Interactive agent that answers questions about my background (planned)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── data/             # Portfolio content (experience, projects, research)
└── lib/              # Utilities and AI SDK configuration
public/               # Static assets (images, resume, etc.)
```

## Deployment

Deployed on [Vercel](https://vercel.com). Every push to `main` triggers an automatic production deployment.

## License

See [LICENSE](./LICENSE) for details.
