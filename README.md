# Nafisa & AbdulAzeez — The Groom's Night

A mobile-first wedding celebration game for 5–10 friends, designed for a 30-minute session. Created by **SHITTU QUADRI ADESHINA**.

## Included
- Host room and six-character join code
- Six themed rounds: groom quiz, speed quiz, Islamic values, couple predictions, brotherhood, final blessings
- Countdown, answer feedback, points and leaderboard
- Responsive Android/iPhone-friendly layout
- Supabase Realtime channel starter for presence and game events
- Demo/preview mode when Supabase is not configured

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Install dependencies and start Vite:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown by Vite.

## Enable live multiplayer
1. Create a project at https://supabase.com.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Add them to `.env`:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

4. Restart the dev server and open the deployed site on each player's phone.

**Important:** The included Realtime wiring is a starter implementation. Before using it for a public event, complete server-side host authorization, private-channel policies, robust room-state persistence and cross-device testing. Never expose a Supabase `service_role` key in frontend code.

## Build
```bash
npm run build
```
The production site is generated in `dist/`.

## Deploy
Import the repository into Vercel or Netlify, set the two `VITE_SUPABASE_*` environment variables, and deploy. Configure the site to serve `index.html` for SPA routes.

## Game schedule (30 minutes)
- 2 min — welcome and registration
- 5 min — The Groom's Secret File
- 5 min — Fastest Finger
- 5 min — Islamic Values Challenge
- 4 min — Nafisa or AbdulAzeez?
- 5 min — Brotherhood Challenge
- 4 min — Final Blessing and awards

## Content note
Islamic quiz items are general educational prompts, not religious rulings. Keep all dares respectful, voluntary and suitable for the gathering.
