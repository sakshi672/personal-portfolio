# Testing and performance report

The site is designed for desktop, tablet and mobile. Key checks: navigation and focus states, reduced motion, WebGL fallback, material buttons, colour palette buttons, project statuses, and case-study routing.

No Lighthouse score is claimed without a measured audit. The 3D scene loads dynamically, uses adaptive device pixel ratio, procedural geometry and no texture downloads. Static export keeps the content usable on simple hosting. The contact form remains disabled until a provider is configured.

Verification on 29 November 2026: `npm run typecheck` passed; `npm run build` passed and generated the homepage plus seven project routes. The updated static server returned HTTP 200 for `/` and `/work/portfolio/`. Browser visual inspection was retried but the browser access host remains unavailable, so desktop and mobile layout, pointer interactions, keyboard flow, and a measured Lighthouse audit still need browser review. Contact delivery needs a real provider endpoint before it can be tested.

Collection verification on 7 December 2026: `npm run art:build` generated 30 wordmarks and 30 posters. `node scripts/verify-art.mjs` rasterized all 60 SVGs and produced visual contact sheets. The two collection routes returned HTTP 200 in the local production server. The browser access host remained unavailable, so filter, modal, download, motion, responsive, and keyboard behavior still need an in-browser pass. No Lighthouse score is claimed for these routes.
