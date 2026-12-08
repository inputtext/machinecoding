# StudyCircle — landing page

StudyCircle is the working name for a small AI-powered college collaboration platform. This repository starts with the responsive landing page and its interactive study-map preview.

The visual direction takes inspiration from the supplied reference: soft lavender surroundings, pastel feature tiles, rounded white surfaces, dark outlines, offset shadows and a playful study map.

## Current milestone

- Responsive React landing page
- Reusable feature tiles and brand component
- Interactive subject map with selectable topics and search
- Clerk sign-up/sign-in gate with a StudyCircle-themed authentication screen
- Clerk user profile menu and sign-out controls
- Protected dashboard and AI assistant access
- Clerk session token verification in Express
- AI chat panel with suggested questions and multi-turn chat
- Express API proxy for Groq chat completions
- Backend-only Groq API key handling
- Per-IP chat rate limiting
- GSAP entrance and scroll animations
- Reduced-motion support

Users must create an account or sign in with Clerk before entering the dashboard. The current AI assistant is a general study helper; it does not yet read uploaded documents. Real-time study-room messaging, uploads, document-aware answers and learning analytics will be developed in later milestones.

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

## Environment variables

### 1. Clerk frontend key

Copy the client template:

```powershell
Copy-Item client/.env.example client/.env
```

In Clerk Dashboard → API keys, copy the **Publishable key** and place it in `client/.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
```

### 2. Clerk backend keys

Open `server/.env` (create it from `server/.env.example` if needed) and add both Clerk keys from the same Clerk application:

```env
CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
CLERK_SECRET_KEY=sk_test_your_secret_key
```

The publishable key is used by the browser and backend SDK. The secret key must stay on the server and must never use a `VITE_` prefix.

### 3. Keep your existing Groq settings

Keep your existing Groq settings in `server/.env`:

```env
GROQ_API_KEY=your_actual_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
PORT=5000
```

Use development keys from your Clerk development instance while working locally. The real `client/.env` and `server/.env` files are ignored by Git. Do not commit or share either file.

Restart the dev server after adding or changing environment variables.

### AI chat API

The browser sends chat history and its Clerk session token to `POST /api/ai/chat`. Express verifies the session with Clerk, validates the message list, applies a small per-IP rate limit, and calls Groq from the server. Neither the Clerk secret key nor Groq API key is sent to the browser.

The current assistant is a general study helper. It does not yet have access to uploaded documents; document-aware answers will be added with the materials/RAG milestone.

## Project structure

~~~text
machinecoding/
├── client/
│   ├── index.html
│   └── src/
│       ├── components/
│       │   ├── AIAssistant.jsx
│       │   ├── AuthScreen.jsx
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
- **client/src/components/AuthScreen.jsx** — signed-out experience with Clerk sign-in and sign-up.
- **client/src/components/AIAssistant.jsx** — chat panel, message history, loading states and authenticated request handling.
- **client/src/App.jsx** — authentication gate, page layout, navigation and GSAP animation timeline.
- **server/src/routes/ai.routes.js** — Clerk-protected AI endpoint validation and rate limiting.
- **server/src/services/groq.service.js** — server-side Groq request and error handling.
- **server/src/server.js** — Express server, environment loading and Vite integration.
- **client/src/styles.css** — colour palette, spacing, responsive layout, shadows and component styling.

## Animation notes

GSAP animates the initial page entrance and reveals the lower feature cards when they enter the viewport. The animation setup lives in App.jsx. It is wrapped in a GSAP context so animations are cleaned up when the component unmounts, and it respects the user's reduced-motion preference.

## Next milestones

1. Add Socket.IO messaging and live room presence for authenticated study-room members.
2. Add persistent study rooms and member management.
3. Add PDF uploads, text extraction and document chunking.
4. Add retrieval-augmented answers so the AI can cite uploaded study material.
5. Add learning activity and progress tracking.
