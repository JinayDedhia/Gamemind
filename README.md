# ◆ GameMind

> Track every game you've played. Discover what your taste actually says about you.

GameMind is a personal game tracker and taste analyser built with React + Tailwind. Log your games, rate them, track your hours — and let the app figure out what kind of gamer you really are.

**[Live Demo →](https://gamemind.vercel.app)** *(replace with your Vercel URL)*

---

## Features

- **Game Logger** — log any game with title, genre, platform, status, rating, hours, and notes
- **Game Status** — track games as Playing, Completed, Backlog, or Dropped
- **Smart Library** — search, filter by genre/platform/status, sort, and mark favourites
- **Taste Profile** — see your gamer style, top genre, avg rating, and total hours
- **Genre & Platform Charts** — visual breakdown of your library
- **Achievements** — 10 badges that unlock as you log more games
- **AI Recommendations** — Claude analyses your taste profile and explains exactly why you'd love each pick
- **Rule-based Picks** — 60+ game database for instant recommendations without an API key
- **Export / Import** — save your library as JSON and restore it anytime
- **localStorage persistence** — your data survives page refreshes

---

## Stack

- React 18
- Tailwind CSS
- Vite
- Anthropic Claude API (for AI recommendations)

---

## Getting Started

```bash
git clone https://github.com/JinayDedhia/gamemind
cd gamemind
npm install
npm run dev
```

### Enabling AI Recommendations (optional)

1. Get a free API key at [console.anthropic.com](https://console.anthropic.com)
2. Create a `.env` file in the project root:
```
VITE_ANTHROPIC_API_KEY=your_key_here
```
3. In `src/App.jsx`, update the fetch call inside `getAiRecommendations` to add the header:
```js
"x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
"anthropic-version": "2023-06-01",
"anthropic-dangerous-direct-browser-access": "true",
```

---

## Project Structure

```
src/
├── App.jsx              # All components
└── utils/
    └── recommender.js   # Taste profile + rule-based recommendation engine
```

---

## What I Learned

- React component architecture from scratch
- Tailwind CSS utility-first styling
- localStorage for client-side persistence
- Building a scoring/recommendation engine
- Git branching workflow (feature branches → PRs → main)
- Deploying a React app on Vercel via GitHub
- Integrating the Anthropic Claude API

---

*Built in May–June 2026*
