# StudyCircle — landing page

StudyCircle is the working name for a small AI-powered college collaboration platform. This repository starts with the responsive landing page and its interactive study-map preview.

The visual direction takes inspiration from the supplied reference: soft lavender surroundings, pastel feature tiles, rounded white surfaces, dark outlines, offset shadows and a playful study map.

## Current milestone

- Responsive React landing page
- Reusable feature tiles and brand component
- Interactive subject map with selectable topics and search
- Public AI chat panel with suggested questions and multi-turn chat
- Express API proxy for Groq chat completions
- Backend-only Groq API key handling
- Per-IP chat rate limiting
- GSAP entrance and scroll animations
- Reduced-motion support

No login is required to use the AI chat. Study-room collaboration, uploads, document-aware answers and learning analytics will be developed in later milestones. The current AI chat answers general questions and does not yet read uploaded study materials.

## Tech

- React 19
- Vite 8
- GSAP 3 with ScrollTrigger
- Lucide React
- Plain CSS design tokens and components

## Run locally

Use Node.js 20.19+.

~~~bash
git clone -b feature/landing-page https://github.com/inputtext/machinecoding.git
cd machinecoding
npm install
npm run dev
~~~

The Express server serves the Vite app and API from one origin. Open http://localhost:5000 unless you have changed `PORT` in your environment file.

Create a production build:

~~~bash
npm run build
npm run preview
~~~

## Backend environment variables

The Groq API key belongs on the backend only. Do not put it in the React client or name it with a `VITE_` prefix.

The server loads either the project-root `.env` or `server/.env`. If you already created the root `.env`, you can keep the key there. Otherwise, on Windows PowerShell run:

```powershell
Copy-Item server/.env.example server/.env
```

Then open the environment file you chose and set:

```env
GROQ_API_KEY=your_actual_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
PORT=5000
```

The committed `server/.env.example` is only a template. Your real `.env` is ignored by Git and must never be committed or shared. Restart the dev server after changing environment variables.

### AI chat API

The browser sends chat history to `POST /api/ai/chat`. Express validates the message list, applies a small per-IP rate limit, and calls Groq from the server. The API key is never sent to the browser.

The current assistant is a general study helper. It does not yet have access to uploaded documents; document-aware answers will be added with the materials/RAG milestone.

## Project structure

~~~text
machinecoding/
├── client/
│   ├── index.html
│   └── src/
│       ├── components/
│       │   ├── AIAssistant.jsx
│       │   ├── FeatureTile.jsx
│       │   ├── Logo.jsx
│       │   └── StudyMap.jsx
│       ├── data/studyData.js
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── server/
│   ├── src/
│   │   ├── routes/ai.routes.js
│   │   ├── services/groq.service.js
│   │   └── server.js
│   └── .env.example
├── package.json
└── README.md
~~~

## Where to make changes

- **client/src/data/studyData.js** — edit feature tiles, example members, subjects and shared materials.
- **client/src/components/StudyMap.jsx** — map nodes, search and selected-subject details.
- **client/src/components/AIAssistant.jsx** — chat panel, message history, loading states and request handling.
- **client/src/App.jsx** — page layout, navigation, assistant open/close controls and GSAP animation timeline.
- **server/src/routes/ai.routes.js** — public AI endpoint validation and rate limiting.
- **server/src/services/groq.service.js** — server-side Groq request and error handling.
- **server/src/server.js** — Express server, environment loading and Vite integration.
- **client/src/styles.css** — colour palette, spacing, responsive layout, shadows and component styling.

## Animation notes

GSAP animates the initial page entrance and reveals the lower feature cards when they enter the viewport. The animation setup lives in App.jsx. It is wrapped in a GSAP context so animations are cleaned up when the component unmounts, and it respects the user's reduced-motion preference.

## Next milestones

1. Add Socket.IO messaging and live room presence without requiring login for the first demo.
2. Add optional accounts and persistent study rooms.
3. Add PDF uploads, text extraction and document chunking.
4. Add retrieval-augmented answers so the AI can cite uploaded study material.
5. Add learning activity and progress tracking.
