# PulpRouteTech Website — Build Package

This directory is the handoff package for building the site with a coding agent
in automation mode (Claude Code, Cursor Agent, etc.).

## What's here
- `frontend/` — Vite + React + Tailwind scaffold (package.json + folder structure only, no code yet)
- `backend/` — Node + Express scaffold with 3 stub routes (demo request, contact, waitlist) and .env.example
- `AGENT_PROMPT.md` — the complete, multi-step prompt to paste into your coding agent. Start here.

## How to use
1. Unzip / copy this whole folder into your coding agent's workspace.
2. Open `AGENT_PROMPT.md`, paste its full contents as the task to the agent.
3. Let it run Steps 1-6 in order, reviewing the status summary after each step.
4. `cd backend && cp .env.example .env` and fill in real values before Step 5 needs them.
