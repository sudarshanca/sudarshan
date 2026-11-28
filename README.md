# Sudarshan Reddy CA Portfolio

Portfolio for Sudarshan Reddy CA, a Full Stack Developer. Built with Next.js App Router, TypeScript, Tailwind CSS, and locally hosted Geist fonts. [Production site](https://sudarshanca.vercel.app)

## Local development

1. Use Node.js 20.9 or later and pnpm 10.28.2. Corepack can run the version pinned in `package.json`.
2. Run `pnpm install --frozen-lockfile` and `pnpm dev`.
3. Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` before deploying. Use `pnpm start` to serve the production build locally.

## Content and social images

- Edit the author details in `src/data/profile.json`, project entries in `src/data/projects.json`, and work and education information in `src/data/resume.tsx`.
- Keep existing project slugs stable. Each project record drives its detail route, metadata, structured data, and sitemap entry. Register new indexable top-level pages in `publicPages` in `src/lib/seo.ts` to share their metadata with the sitemap.
- Place project logos in `public/images/projects/` as WebP files and reference them from the project data. Project cards use the first four listed technologies unless `socialTechnologies` selects a different subset. Projects without a supplied logo use a type-only card.
- Run `pnpm generate:social` after updating the profile, project data, or monogram. The generator uses a local Chrome, Chromium, or Edge installation. Set `CHROMIUM_BIN` to its executable path if needed. Commit the resulting PNGs from `public/og/` and `public/icons/`. The production build checks the images and serves them as static files.

## Deployment and discovery

- `NEXT_PUBLIC_SITE_URL` is optional and defaults to `https://sudarshanca.vercel.app`. Use the public HTTPS origin when setting an override. Vercel preview deployments emit `noindex, nofollow` and retain production canonicals.
- Set `NEXT_PUBLIC_RESUME_URL` to the public location of the CV PDF to enable the CV links. You can use `/resume.pdf` after adding the actual PDF to `public/`.
- Add `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` if you choose HTML meta tag verification. After deploying the reviewed `develop` commit to production, verify the property and submit `https://sudarshanca.vercel.app/sitemap.xml` in Google Search Console and Bing Webmaster Tools. [Google Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start) · [Bing Webmaster Tools](https://www.bing.com/webmasters/)
- Check the homepage and project URLs in LinkedIn Post Inspector and Facebook Sharing Debugger after deployment. Refresh the scrape if a platform still shows a cached image. [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) · [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

[MIT License](LICENSE)
