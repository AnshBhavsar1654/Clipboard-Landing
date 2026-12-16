# ClipBoardSync website

The product site and Windows download page for [ClipBoardSync](https://github.com/AnshBhavsar1654/Clipboard-Sync), built with Next.js App Router, TypeScript, Tailwind CSS v4, Inter, Geist Mono and Phosphor icons.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before shipping.

## Deployment

The site can run on Vercel or any Next.js host that supports server-side revalidation. Set `NEXT_PUBLIC_SITE_URL` if deploying to a domain other than `https://clipsync.app`. That setting determines metadata, sitemap and robots URLs. `NEXT_PUBLIC_GITHUB_REPO` is optional and defaults to the official `AnshBhavsar1654/Clipboard-Sync` repository.

The homepage reads GitHub’s latest public release. The changelog fetches up to ten public releases. Both requests revalidate hourly. If GitHub is unavailable, the site can link visitors to the public releases page without displaying an unverified version or executable.

Attach `ClipBoardSync-Setup-<version>.exe` for the installer and `ClipBoardSync.exe` for the portable application when publishing a release. The site renders each independently and displays a SHA-256 checksum when the GitHub asset API publishes a digest. No tokens or manual asset URLs are needed.

## Design and product imagery

See [DESIGN.md](./DESIGN.md) for composition and copy guidelines. See [the screenshot guide](./PRODUCT-SCREENSHOTS.md) for the asset inventory and capture steps. The Windows and phone screenshots use the real ClipBoardSync interfaces with sample data. The transfer demo is a separate, in-browser simulation.
