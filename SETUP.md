# InvisiReel setup

This guide covers Supabase configuration for local development. Start with the [README](README.md) for clone, install, and run steps.

## 1. Create a Supabase project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Open **Settings → API**
4. Copy the **Project URL** and the **anon public** key

## 2. Configure environment variables

1. Copy the example file:

   ```bash
   cp .env.example .env
   ```

2. Replace the placeholders in `.env`:

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Restart `npm run dev` after changing `.env`

Vite only exposes variables that start with `VITE_`. Never commit `.env`. It is listed in `.gitignore`.

The optional keys in `.env.example` (`VITE_ELEVENLABS_API_KEY`, `VITE_PEXELS_API_KEY`, `VITE_YOUTUBE_API_KEY`) are referenced by helpers in `src/lib/api.js`. The current UI does not call those helpers.

## 3. Enable email authentication

1. In the Supabase dashboard, open **Authentication → Providers**
2. Make sure **Email** is enabled

## 4. Create the videos table

The app does not create tables automatically. Run the SQL in the README, then enable Row Level Security so each user can access only their own videos.

## 5. Test the setup

1. Restart the development server
2. Register a new account
3. Confirm the verification email if your project requires it
4. Sign in and open the dashboard

## Troubleshooting

### "Supabase is not configured"

- Confirm `.env` exists and uses the names in `.env.example`
- Restart the development server after editing `.env`

### "Invalid API key"

- Copy the anon public key again from **Settings → API**
- Remove extra spaces or quotes in `.env`

### Network errors

- Check your internet connection
- Confirm the Supabase project is active and not paused

### Email not received

- Check spam
- Confirm email authentication is enabled
- Review the email templates in the Supabase dashboard

## Deployment

1. Add the same `VITE_*` variables in the host's environment settings
2. Rebuild after adding or changing them
3. Keep secrets out of the repository

The Supabase anon key is designed for client-side use, but it still belongs in environment variables, not in git.
