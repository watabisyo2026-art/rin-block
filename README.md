# RIN BLOCK

A responsive React block-stacking game with a landing ghost, one-use-per-piece hold, keyboard/touch controls, and an optional Supabase top-10 leaderboard.

## Run locally

```bash
npm install
npm start
```

Without environment variables the game runs in **local/demo mode** and never attempts a leaderboard request.

## Controls

- **← / →** move
- **↑** rotate
- **↓** soft drop
- **Space** hard drop
- **C or Shift** hold (once per falling piece)
- On-screen **HOLD** and **DROP** controls are available for touch devices.

## Supabase leaderboard

1. Run `supabase/migrations/202608260001_create_rin_block_scores.sql` against your Supabase project (or use `supabase db push`).
2. Add `rin_block` to **Project Settings → API → Exposed schemas** so PostgREST can serve it.
3. Copy `.env.example` to `.env.local` and set the public project URL and anon key.
4. Restart the development server.

The migration creates validated score fields, a ranking index, grants, and row-level-security policies that permit anonymous reads and validated inserts only. Do not put a service-role key in the React app.

## Verify

```bash
CI=true npm test -- --runInBand
npm run build
```

## Attribution and license

RIN BLOCK is based on Marcelo Carvalho's [React Tetris](https://github.com/mpirescarvalho/react-tetris). Original project attribution is retained here and in the repository history. See [LICENSE](LICENSE) for licensing terms.
