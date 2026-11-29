# Testing and performance report

The site is designed for desktop, tablet and mobile. Key checks: navigation and focus states, reduced motion, WebGL fallback, material buttons, colour palette buttons, project statuses, and case-study routing.

No Lighthouse score is claimed without a measured audit. The 3D scene loads dynamically, uses adaptive device pixel ratio, procedural geometry and no texture downloads. Static export keeps the content usable on simple hosting. The contact form remains disabled until a provider is configured.

Verification on 29 November 2026: `npm run typecheck` passed; `npm run build` passed and generated the homepage plus seven project routes. HTTP checks returned 200 for `/` and `/work/portfolio/` using the exported files. Browser visual inspection could not run because the browser access host was unavailable, so desktop and mobile layout still need visual review in a browser.
