# Sanahaku: find the word, watch the moment 🇫🇮

**▶ Live demo: https://sanahaku.onrender.com** (hosted on Render's free tier, so the first load after it has been idle can take up to a minute)

Sanahaku helps people learn Finnish vocabulary in context. Search a Finnish word, and the app finds YouTube videos where it is actually spoken and jumps to that moment. You can also generate practice texts with AI and keep your own list of saved words.

A team project from the Software Engineering programme at Metropolia University of Applied Sciences.

## Features
- **Word search:** finds Finnish YouTube videos whose transcripts contain the word (YouTube Data API plus transcripts).
- **AI practice texts:** generates example texts with your words, using Google Gemini.
- **Saved words:** a personal word list. You can use it as a guest or with an account (JWT stored in an httpOnly cookie).
- **API docs:** Swagger UI at `/api-docs`.

## Tech stack
| Part | Tech |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB Atlas |
| External APIs | Google Gemini, YouTube Data API v3 |
| Tests | Vitest / Mocha + Supertest |

## Run locally
```bash
# backend/.env
MONGO_URI=...          # MongoDB connection string
JWT_SECRET=...         # any long random string
GEMINI_API_KEY=...     # Google AI Studio
API_KEY=...            # YouTube Data API v3

cd backend && npm install && npm run dev      # API on :4000
cd frontend && npm install && npm run dev     # app on :5173 (proxies /api to :4000)
```

## Deployment
One Render web service, defined in [`render.yaml`](render.yaml), runs everything. The React app is built into `backend/view`, and Express serves it next to the API. Because the frontend and API share one origin, the auth cookie works without any cross-site setup.

**Video search in the live demo:** YouTube blocks transcript downloads from cloud servers. Video results for the suggested words ("Kokeile näitä") are therefore pre-fetched from a regular connection with `backend/scripts/seed-searches.js` and cached in MongoDB. AI texts and saved words work for any word. Run locally, video search works for every word.

## Team
@gesk-u · @maria-mazaeva · @NikaDeg · @Bombum451

**My part (NikaDeg):** the AI word-info and example-sentence endpoints (Gemini), the Finnish voiceover, the Swagger API docs, the header, search box and suggested-words components, tests for word generation, and the Render deployment.

Mirrored from [gesk-u/WB_project_Metropolia](https://github.com/gesk-u/WB_project_Metropolia). The full commit history is kept.
