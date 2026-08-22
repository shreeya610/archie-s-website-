# Archie's — Fast Food Concept Site

A concept/demo fast-food ordering website UI, inspired by classic QSR branding (not affiliated with or operated by McDonald's Corporation — see the footer disclaimer in the app).

Built with React, Tailwind CSS v4, Vite, and lucide-react icons.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # serves the production build locally so you can check it
```

The production files land in `dist/`.

## Project structure

```
├── index.html          # HTML entry point
├── src/
│   ├── main.jsx         # React entry point
│   ├── App.jsx          # The entire site (components, data, styling)
│   └── index.css        # Tailwind import
├── vite.config.js       # Vite + React + Tailwind plugin config
└── package.json
```

Everything — components, sample menu data, and the design system — lives in `src/App.jsx` in one file, matching how it was generated as a single-file artifact.
