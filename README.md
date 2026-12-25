# InvisiReel

InvisiReel is an open-source experiment by Raghvendra Singh: a React frontend prototype for a faceless video creator. The app includes marketing pages, Supabase authentication, and signed-in screens for creating, listing, editing, and reviewing videos.

This is an interactive UI prototype. Video generation is simulated in the browser. There is no backend renderer, payment processor, or live YouTube upload. The public demo labels those limits in the interface so visitors can tell real screens from simulated results.

## Features

- Marketing homepage with a local sample clip and prototype framing
- Local demo session with sample dashboard data when Supabase is not configured
- Email and password sign-up, login, and logout through Supabase Auth when those environment variables are set
- Multi-step create flow for title, script, voice, style, and background music
- Dashboard that lists demo videos from local storage, or a signed-in user's videos from Supabase
- Template gallery with search and category filters
- Sample pricing page UI for Free, Starter, and Pro plans, with no checkout
- Analytics page with sample chart data
- Profile page for prototype settings, plus Supabase user metadata when auth is connected
- Video editor UI for trim, text overlays, music, and filters

Client helpers for ElevenLabs, Pexels, and YouTube live in `src/lib/api.js`. The current pages do not call those helpers. Voices, templates, and music options on the create page are mock data. Generation waits a few seconds and shows public sample footage. Download, YouTube upload, and video export show prototype notices.

## Tech stack

- [React 19](https://react.dev/) with [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) for auth and the `videos` table
- [Lucide](https://lucide.dev/) icons
- Axios (used by the unused API helpers)

## Local setup

### Prerequisites

- Node.js 20.19 or later (Vite 7 requirement)
- npm
- A [Supabase](https://supabase.com/) project if you want auth and dashboard data

### Install and run

1. Clone the repository

   ```bash
   git clone https://github.com/raghvendra1985/invisireel.git
   cd invisireel
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Create a local environment file from the example

   ```bash
   cp .env.example .env
   ```

   Fill in the values described in [`.env.example`](.env.example). Do not commit `.env`.

   | Variable | Required | Purpose |
   | --- | --- | --- |
   | `VITE_SUPABASE_URL` | For auth and data | Supabase project URL |
   | `VITE_SUPABASE_ANON_KEY` | For auth and data | Supabase anon public key |
   | `VITE_ELEVENLABS_API_KEY` | No | Placeholder for the ElevenLabs helper |
   | `VITE_PEXELS_API_KEY` | No | Placeholder for the Pexels helper |
   | `VITE_YOUTUBE_API_KEY` | No | Placeholder for the YouTube helper |

   If the Supabase values are missing or still set to the placeholders, the app runs as a public prototype. Visitors can start a local demo session and click through the create flow, dashboard, analytics, profile, and editor with sample data.

4. Enable email auth in Supabase and create a `videos` table if you want the dashboard and create flow to persist records. A minimal schema:

   ```sql
   create table videos (
     id uuid default gen_random_uuid() primary key,
     user_id uuid references auth.users(id) on delete cascade,
     title text not null,
     description text,
     script text,
     voice_id text,
     template text,
     background_music text,
     status text default 'pending',
     video_url text,
     thumbnail_url text,
     views integer default 0,
     trim_start numeric,
     trim_end numeric,
     text_overlays jsonb,
     music_volume numeric,
     filters jsonb,
     created_at timestamptz default now(),
     updated_at timestamptz default now()
   );
   ```

   Enable Row Level Security and allow users to read and write only their own rows.

5. Start the development server

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173).

### Other commands

```bash
npm run lint      # ESLint
npm run build     # Production build
npm run preview   # Preview the production build
```

More Supabase notes are in [SETUP.md](SETUP.md).

## Project structure

```
src/
├── components/          # Shared UI
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── PrototypeBanner.jsx
│   ├── AuthGate.jsx
│   └── LoadingSpinner.jsx
├── pages/
│   ├── Home.jsx         # Marketing homepage
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── CreateVideo.jsx  # Multi-step create flow
│   ├── VideoEditor.jsx
│   ├── Analytics.jsx
│   ├── Profile.jsx
│   ├── Templates.jsx
│   └── Pricing.jsx
├── lib/
│   ├── supabase.js      # Supabase client and plan constants
│   ├── config.js        # Prototype config and sample media URLs
│   ├── demoStore.js     # Local demo session and sample videos
│   └── api.js           # ElevenLabs, Pexels, and YouTube helpers
├── context/
│   └── SessionContext.jsx
├── App.jsx              # Routes and prototype chrome
└── main.jsx
public/_redirects        # Netlify SPA fallback
```

## Deployment

The production build is a static SPA (`npm run build`). `public/_redirects` supports Netlify client-side routing. Set the same `VITE_*` variables in the host's environment settings before building, because Vite inlines them at build time.

A public demo can ship without Supabase. In that case the UI stays framed as a prototype and uses the local demo session.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the [MIT License](LICENSE). Copyright 2026 Raghvendra Singh.
