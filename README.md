# FutureCV AI

**Build Your Future Before You Live It** — AI-powered resumes, dream careers, and futuristic portfolios.

## Features

- Cinematic landing page with glassmorphism UI
- Supabase auth (email/password + Google) with demo mode fallback
- 7-step resume builder with auto-save
- 5 resume templates + color/font customization
- OpenRouter AI: bio writer, resume enhancer, dream career generator, career analysis
- Live preview with zoom
- PDF export (A4, html2pdf.js)
- Dark/light mode
- Bonus: AI voice narration, career timeline, share link UI

## Quick Start

```bash
npm install
cp .env.example .env
# Add VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_OPENROUTER_API_KEY
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Demo Mode

Without `.env`, the app runs in **demo mode**:
- Click **Try Demo Mode** on login/signup
- AI uses built-in mock responses (configure OpenRouter for live AI)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key |
| `VITE_OPENROUTER_API_KEY` | OpenRouter API key |
| `VITE_OPENROUTER_MODEL` | Model id (default: `openai/gpt-4o-mini`) |

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Enable Google provider under Authentication → Providers
4. Create Storage bucket `uploads` (public) for profile images
5. Add redirect URL: `http://localhost:5173/dashboard`

## Project Structure

```
src/
  api/           # API helpers (extend as needed)
  components/    # UI, layout, builder, resume
  context/       # Theme, Auth, Resume state
  hooks/         # Custom hooks
  pages/         # Route pages
  services/      # Supabase, OpenRouter, PDF
  templates/     # Resume template components
  utils/         # Constants, scoring, storage
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build

## Tech Stack

React 18 · Vite 6 · Tailwind CSS · Framer Motion · React Router 7 · Supabase · OpenRouter · html2pdf.js · Lucide React
