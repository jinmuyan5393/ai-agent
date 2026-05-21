# Game Rental Agent

## Local setup

1. `pnpm install`
2. Copy `.env.example` to `.env`
3. Start MySQL and Redis
4. Run `pnpm --filter @agent/server dev`
5. Run `pnpm --filter @agent/web dev`

## MVP verification

- Visit `/chat` and confirm the multimodal composer renders
- Visit `/support` and confirm operator notes render
- POST a dispute message to `/chat/messages` and confirm a handoff response returns
- GET `/handoffs` after a dispute flow and confirm the summary is listed
- Run `pnpm --filter @agent/server test && pnpm --filter @agent/web test`

## Current MVP limitation

- Conversation and handoff records are stored in process memory for local verification.
- MySQL and Redis are represented as infrastructure seams, not full runtime persistence yet.
