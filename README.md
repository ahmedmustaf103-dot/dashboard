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

## Publish to GitHub

1. Install [GitHub CLI](https://cli.github.com) (`brew install gh` on macOS).
2. Log in once: `gh auth login`
3. From the repo root: `./scripts/publish-github.sh`  
   Optional: `./scripts/publish-github.sh my-repo-name`  
   Creates a **public** repo, sets `origin`, and pushes `main`.

**Manual push** (empty repo: [ahmedmustaf103-dot/dashboard](https://github.com/ahmedmustaf103-dot/dashboard)):

```bash
git remote add origin https://github.com/ahmedmustaf103-dot/dashboard.git
git push -u origin main
```

If `origin` already exists: `git remote set-url origin https://github.com/ahmedmustaf103-dot/dashboard.git` then push. Profile: [github.com/ahmedmustaf103-dot](https://github.com/ahmedmustaf103-dot).

## License

Private / portfolio use unless you add a license file.
