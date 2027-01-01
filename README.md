# Ammar Odeh – Portfolio

Single-page portfolio built with React 19, Vite, React Router, TypeScript and Tailwind CSS.
It builds to static files: there is no server, database, login or API.

## Development

Requires Node.js 22.22 or newer (24 recommended).

```sh
npm install
npm run dev        # http://localhost:5173
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

## Structure

```
index.html            Page shell, title and meta tags
public/               Files copied as they are (images, .htaccess)
src/main.tsx          Entry point
src/router.tsx        Routes
src/pages/            One component per route, plus the 404/error page
src/components/       Page sections, and ui/ building blocks
src/data/             Projects, navigation and grid content
```

To add a page, create it in `src/pages/` and add it to `children` in `src/router.tsx`.

See [DEPLOYMENT.md](DEPLOYMENT.md) for GitHub and Hostinger setup.
