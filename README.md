# AI Qualitative Interviewer

A `Next.js` web application for 1-on-1 qualitative marketing research interviews, with a project manager admin dashboard, respondent waiting room, AI-moderated interview room, transcript review, and Supabase/OpenAI integration points.

## What This App Includes

- PM-facing admin dashboard for project setup
- Discussion guide editor with trigger phrase support
- Stimulus library support for images and short video
- Waiting room questionnaire builder
- Text-chat interview flow
- Voice interview bootstrap for OpenAI Realtime sessions
- Transcript review and export routes
- Supabase schema and RLS policies for single-PM ownership
- Vitest coverage for core interview logic

## Tech Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS`
- `Supabase`
- `OpenAI`
- `Vitest`

## Key Routes

### Product pages

- `/`
- `/admin/projects`
- `/admin/projects/[projectId]`
- `/admin/projects/[projectId]/sandbox`
- `/admin/projects/[projectId]/sessions/[sessionId]`
- `/interview/[sessionToken]/waiting-room`
- `/interview/[sessionToken]/room`

### API routes

- `/api/projects`
- `/api/projects/[projectId]`
- `/api/projects/[projectId]/stimuli`
- `/api/interview/start`
- `/api/interview/[sessionToken]/message`
- `/api/interview/[sessionToken]/realtime-secret`
- `/api/interview/[sessionToken]/events`
- `/api/projects/[projectId]/sessions/[sessionId]/export`

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

- `http://localhost:3000`
- `http://localhost:3000/admin/projects`
- `http://localhost:3000/interview/demo-session/waiting-room`
- `http://localhost:3000/interview/demo-session/room`

## Environment Variables

Create `.env.local` from `.env.example`.

Required values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
OPENAI_REALTIME_MODEL=gpt-realtime
OPENAI_TEXT_MODEL=gpt-5
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Notes:

- `.env.local` should not be committed
- `.env.example` is safe to commit
- without real credentials, the app can still render demo-backed flows

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm test
```

## Testing

Run quality checks:

```bash
npm run lint
npm test
npm run build
```

Current automated coverage includes:

- discussion guide parsing
- stimulus triggering rules
- transcript export formatting

## Supabase Setup

Database and storage scaffolding lives in:

- `supabase/migrations/001_auth_and_profiles.sql`
- `supabase/migrations/002_projects.sql`
- `supabase/migrations/003_stimuli.sql`
- `supabase/migrations/004_waiting_room.sql`
- `supabase/migrations/005_sessions.sql`
- `supabase/migrations/006_transcripts.sql`

Highlights:

- single-PM project ownership model
- row-level security for project data
- private `project-stimuli` storage bucket
- session, transcript, and event tables for interviews

## OpenAI Integration

The app is structured to support:

- `Responses API` for text moderation
- `Realtime API` for voice session bootstrap

Core implementation files:

- `lib/ai/moderator-prompt.ts`
- `lib/ai/discussion-guide-parser.ts`
- `lib/ai/stimulus-engine.ts`
- `lib/ai/session-memory.ts`
- `lib/ai/respond.ts`

## Project Structure

```text
app/
components/
evals/
lib/
supabase/
tests/
```

## Current Status

This repository contains a functional MVP scaffold with:

- production build passing
- lint passing
- tests passing
- GitHub remote configured and initial app pushed

The next practical steps are:

- connect real Supabase credentials
- apply the SQL migrations
- connect OpenAI keys
- optionally deploy to Vercel
