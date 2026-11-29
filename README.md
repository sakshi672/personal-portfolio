# Sakshi Gupta — A Mind in Motion

An evolving editorial portfolio built with Next.js App Router, TypeScript, React Three Fiber, Drei, GSAP and Tailwind CSS. All visual compositions are original CSS or procedural geometry. No external images, fonts, or 3D assets are used.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run typecheck` and `npm run build` before deployment. Use `npm run start` to serve the production export locally. The build creates a static `out/` directory that can be deployed to any static host. Set the host's output directory to `out` and build command to `npm run build`.

## Edit content

Update `src/content/site.ts` for personal details, links, palette, services, disciplines and projects. Only projects marked `Completed` appear in Selected Work. Planned concepts appear under Upcoming Experiments. The portfolio site itself is marked `Work in progress` until reviewed. Each project gets a page at `/work/[slug]`; the template only renders fields with content.

To add a project, append an object to `projects` with a unique slug, title, category, description and status. Add honest optional fields such as `overview`, `brief`, `process`, `implementation`, `learnings`, and `credits` when they exist. Update the template if a real project needs image or video sections.

## Contact

The contact form is visibly disabled because no submission provider or real email address was supplied. Add a verified email and social URLs to `site.ts`. To enable the form, connect a real provider and replace the submit handler in `ContactForm` in `src/components/Experience.tsx`; do not simply remove `disabled`.

## Assets and licensing

No third-party visual assets are bundled. The site uses system fonts and geometry generated at runtime. The code's library dependencies retain their respective licenses in `node_modules`.

## Verification

See `TESTING.md` for build, visual and accessibility checks and known limits.
