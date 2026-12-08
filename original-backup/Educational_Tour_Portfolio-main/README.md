# Vintro — Educational Tour Portfolio

A three-day educational tour portfolio built with React and Vite, with an optional Node.js/Express API.

## Run locally

```sh
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`). The itinerary is bundled into the frontend from `server/data.js`, so it works without an API server.

## Static hosting

```sh
npm run build
```

For Render Static Sites, use `npm install && npm run build` as the build command and `dist` as the publish directory. Add a rewrite from `/*` to `/index.html` so the client-side routes work when opened directly.

## Production

```powershell
npm run build
$env:NODE_ENV = "production"
npm start
```

Set `NODE_ENV=production` to have Express serve the built frontend and API together. The server listens on port `3001` by default; set `PORT` to use another port.

## Customize the template

- Update the tour name, dates, visit locations, descriptions, map coordinates, and photo-slot counts in `server/data.js`.
- The overview is at `/`; the three day pages are `/day/1`, `/day/2`, and `/day/3`; the conclusion is at `/conclusion`.
- The itinerary is served by `GET /api/itinerary`; `GET /api/health` is a health check.
- Day pages show an interactive OpenStreetMap with numbered stops. Select a marker to jump to that stop's card; marker coordinates are approximate and can be edited in `server/data.js`.
- Visit photos belong in `public/images` and are listed in each visit's `photos` array in `server/data.js`. Visit videos belong in `public/videos` and are listed in that visit's `videos` array.
