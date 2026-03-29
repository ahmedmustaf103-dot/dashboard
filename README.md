# Pulse — dashboard demo

Personal-finance style **dashboard UI** built with **React 18**, **TypeScript**, and **Vite**. Data is loaded from static JSON under `public/api/v1/` (same-origin `fetch`), with loading and error states. Charts use **Chart.js** via **react-chartjs-2**.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # optional: serve dist/
```

## Stack

- React + TypeScript + Vite
- Chart.js + react-chartjs-2
- Custom CSS (design tokens in `src/styles/tokens.css`)

## License

Private / portfolio use unless you add a license file.
