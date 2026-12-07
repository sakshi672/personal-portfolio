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

To add a project, append an object to `projects` with a unique slug, title, category, description and status. Optional fields include `discipline` (`graphic`, `product`, or `development`), `hero`, `heroVideo`, `gallery`, `overview`, `brief`, `problem`, `research`, `moodboard`, `exploration`, `typography`, `palette`, `process`, `finalDesigns`, `prototypeUrl`, `liveUrl`, `implementation`, `learnings`, and `credits`. Empty sections stay hidden. Media entries require `src`, descriptive `alt`, `width`, and `height`; put licensed files in `public/` and record their sources in `credits`.

## Contact

The contact form is visibly disabled because no submission provider or real email address was supplied. Add verified email and social URLs to `site.ts`. To enable submission, configure a form provider that accepts a multipart `POST` (for example, a Formspree endpoint) and set `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.env.local` or the hosting build environment. Rebuild after setting it. The UI reports success only after the endpoint returns a successful response; test delivery before publishing. The endpoint is public in the static bundle, so do not put secrets in this variable.

## Playground

Six working studies live in `src/components/Experience.tsx` and `src/components/MoreExperiments.tsx`: liquid type, a material switcher, colour compositions, draggable gravity shapes, generative canvas art, and scroll controlled kinetic type. The gravity shapes also move with arrow keys. The material scene uses a lightweight CSS fallback on small touch screens, reduced motion devices, and browsers without WebGL.

## Artwork collections

The Wordmark Archive (`/work/wordmark-archive/`) and The Poster Club (`/work/poster-club/`) contain 30 original studies each. Edit the concepts and SVG treatments in `src/art/wordmarks.ts` and `src/art/posters.ts`, then run `npm run art:build` to refresh the static gallery images in `public/art/`. `npm run build` runs this generation automatically. Detail views generate their variations from the same source and offer SVG and high resolution PNG downloads in the browser. Six posters have optional motion previews; downloaded files are static. Run `node scripts/verify-art.mjs` to validate all SVGs and create contact sheets in ignored `out/art-review/`.

## Assets and licensing

No third-party visual assets are bundled. The site uses system fonts and geometry generated at runtime. The code's library dependencies retain their respective licenses in `node_modules`.

## Verification

See `TESTING.md` for build, visual and accessibility checks and known limits.
