MovieFlix
MovieFlix is a minimal movie discovery app built with React. Search for movies in real time, browse popular titles with category filters, and pull up detailed info for anything that catches your eye — all powered by the TMDB API.

No login walls, no ads, no "are you still watching?" — just movies.

Tech Stack
React 18 — UI
Bun — server
Vite — build tooling
React Router — client-side routing
TailwindCSS & shadcn/ui — styling
TMDB API — movie data
Getting Started
Clone the repo and install dependencies:

git clone https://github.com/Arhaan-dev/MovieFlix.gitcd MovieFlixnpm install
Start the dev server:

npm run dev
That's it — the app should be live at http://localhost:5173.

TMDB API
All movie data comes from TMDB. Getting a key is painless:

Create a free account at themoviedb.org
Head to Settings → API and copy your key (issued instantly, no waiting around)
Drop it into a .env file in the project root:
REACT_APP_TMDB_API_KEY=your_api_key_here

Made By Arhaan-dev
If it helped you find something worth watching, a star would make my day.
