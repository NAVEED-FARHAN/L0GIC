# Puzzle Library MVP

## Local Setup
1. Copy `.env.example` to `.env` in backend/
2. Run: `docker-compose up --build`
3. In new terminal: `docker-compose exec backend npm run migrate`
4. Visit: http://localhost:3000

## Deploy
- Frontend: Push `frontend/` to Vercel/GitHub Pages
- Backend: Push to Render/Railway (set env vars)
- Database: Provision Postgres, run migrations

## Add New Puzzle
1. Create `games/<slug>/game.json`
2. Add to `games/manifest.json`
3. Validate: `ajv validate -s games/game.schema.json -d "games/<slug>/game.json"`
