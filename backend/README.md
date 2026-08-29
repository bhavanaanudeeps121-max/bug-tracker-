# Bug Log

## What It Is
A web app to log bugs I hit while learning, along with the error message and how I fixed them, so I can search back through them later.

## The Problem It Solves
While learning to code I kept re-debugging errors I'd already solved before, because I had no record of what the error was or how I fixed it. This app logs every bug with its exact error message and solution so I can search my own history instead of re-Googling the same fix twice.

## What I Intentionally Excluded
- **User authentication**: Adding login would require sessions or JWT tokens, which meaningfully increases complexity for an MVP that only I use.
- **Tagging/categorization by language filter UI**: The `language` field is stored and displayed, but there's no filter/search UI yet — with a small number of entries, scanning the list is faster to build and just as usable for now.

## Tech Stack
- Backend: Node.js + Express + SQLite (better-sqlite3)
- Frontend: Vanilla JS (no framework)
- Deployed: Render (backend) + Netlify (frontend)

## Live Deployment
**Frontend:** https://admirable-alpaca-649393.netlify.app
**Backend:** https://bug-tracker-backend-apks.onrender.com


## Submission Notes
This branch (crud-ship) contains the final, tested version of the CRUD app for submission.