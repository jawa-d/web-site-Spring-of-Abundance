# Rabee Al-Kawthar

A single-page corporate website with Arabic at `/` and English at `/en`. Both versions share the same components and use their own language, text direction, and metadata.

## Local development

Use Node.js 24 LTS and npm. The same Node.js major is pinned for Vercel builds.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Company details and copy

- Edit the proposed English company name, registered capital, location and contact details in `config/company.ts`.
- Add verified email, telephone and WhatsApp details to the same file. Use international phone format with a leading plus sign and country code. Empty or invalid contact entries stay hidden.
- Edit corporate messaging and business activities in `messages/ar.ts` and `messages/en.ts`.
- Images in `public/images` illustrate company activities. The official company mark is in `public/logo/official.png`.
- Confirm the supplied legal name, registered capital, headquarters, and listed business activities against the company registration documents before publishing. The English name is a proposed translation.

## Vercel deployment

1. Import this repository as a Next.js project in Vercel.
2. Set `SITE_URL` to the verified HTTPS origin in the Production environment. Copy `.env.example` to `.env.local` to test the same configuration locally.
3. Deploy with the default Next.js build and visit both language URLs. Verify `/robots.txt`, `/sitemap.xml`, and the canonical and language-alternate tags on both pages.

`SITE_URL` accepts an HTTPS origin without a path, query, or fragment. Pages are marked `noindex, nofollow` and the sitemap stays empty when the origin is missing or the build targets Vercel Preview. Set the production domain before building for public indexing.

The production Content Security Policy limits resources to this origin. Inline scripts and styles are permitted to support Next.js static hydration and image sizing.
