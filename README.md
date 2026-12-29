# Gowtham K. | Content strategy

Single-page Next.js App Router portfolio with TypeScript, Tailwind CSS, Motion and local fonts. Use Node 22 or 24 and npm.

- Run `npm ci` and `npm run dev`. The development server uses port 3000.
- Check with `npm run lint`, `npx tsc --noEmit` and `npm run build`. Run `npm start` for the production build.
- Edit copy, framework and Angle Lab examples in `src/data/copy.ts`. The inline case study and section layout live in `src/app/page.tsx`.
- Edit the projects array in `src/data/projects.ts`. Add originals under `public/images` and set slides to objects like `{src:"/images/cover.webp",alt:"Description of the slide"}`. Replace placeholder descriptions and update the archive note when originals arrive. The first slide of the first project also appears in featured work.
- Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local or Vercel and add verified profile URLs to profiles in projects.ts. Leave aosNote empty until approved. Public variables are visible to visitors.
- Import this repository into Vercel with the Next.js preset and root directory unchanged. Set NEXT_PUBLIC_SITE_URL to the full production origin without a trailing slash for canonical and sitemap URLs. Otherwise the Vercel production domain is used when available. Rebuild after changing variables. The social card is public/share.png.
