# StudyCircle — landing page

StudyCircle is the working name for a small AI-powered college collaboration platform. This repository starts with the responsive landing page and its interactive study-map preview.

The visual direction takes inspiration from the supplied reference: soft lavender surroundings, pastel feature tiles, rounded white surfaces, dark outlines, offset shadows and a playful study map.

## Current milestone

- Responsive React landing page
- Reusable feature tiles and brand component
- Interactive subject map with selectable topics
- Subject search
- Shared-material preview
- GSAP entrance and scroll animations
- Reduced-motion support

The backend is not connected yet. Authentication, real-time study rooms, persistent material uploads, Groq-powered answers and learning analytics are later milestones. Buttons that depend on those services are clearly marked as preview interactions.

## Tech

- React 19
- Vite 8
- GSAP 3 with ScrollTrigger
- Lucide React
- Plain CSS design tokens and components

## Run locally

Use Node.js 20.19+.

~~~bash
git clone https://github.com/inputtext/machinecoding.git
cd machinecoding
git checkout feature/landing-page
npm install
npm run dev
~~~

Open the local URL printed by Vite, usually http://localhost:5173.

Create a production build:

~~~bash
npm run build
npm run preview
~~~

## Backend environment variables

The Groq API key belongs on the backend only. Do not put it in the React client or name it with a `VITE_` prefix.

On Windows PowerShell, create your local environment file:

```powershell
Copy-Item server/.env.example server/.env
```

Then open `server/.env` and replace the placeholder:

```env
GROQ_API_KEY=your_actual_groq_api_key
```

The committed `server/.env.example` is only a template. The real `server/.env` is ignored by Git and must never be committed or shared.

The Express backend has not been added yet, so this variable is prepared for the backend milestone and is not read by the current frontend-only landing page.

## Project structure

~~~text
machinecoding/
├── client/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── FeatureTile.jsx
│       │   ├── Logo.jsx
│       │   └── StudyMap.jsx
│       ├── data/
│       │   └── studyData.js
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── package.json
└── README.md
~~~

## Where to make changes

- **client/src/data/studyData.js** — edit feature tiles, example members, subjects and shared materials.
- **client/src/components/StudyMap.jsx** — map nodes, search and selected-subject details.
- **client/src/App.jsx** — page layout, navigation and GSAP animation timeline.
- **client/src/styles.css** — colour palette, spacing, responsive layout, shadows and component styling.

## Animation notes

GSAP animates the initial page entrance and reveals the lower feature cards when they enter the viewport. The animation setup lives in App.jsx. It is wrapped in a GSAP context so animations are cleaned up when the component unmounts, and it respects the user's reduced-motion preference.

## Next milestones

1. Add the Express API and MongoDB models.
2. Add authentication and protected study rooms.
3. Add Socket.IO messaging and live room presence.
4. Add PDF uploads, text extraction and document chunking.
5. Add retrieval-augmented answers using Groq for generation.
6. Add learning activity and progress tracking.
