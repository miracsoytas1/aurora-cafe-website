# Aurora Café

Aurora Café is a premium, editorial-style single-page café website built with Astro 7, TypeScript, Tailwind CSS 4, reusable Astro components, and direct Lucide icon imports.

## What’s Included

- Warm, modern café design with a calm European feel
- Data-driven content in `src/data/business.ts`
- Centralized theme tokens in `src/data/theme.ts`
- Reusable Astro sections for menu, gallery, booking, contact and legal pages
- Static output ready for Vercel
- Local SVG artwork stored in `public/images`
- Accessible mobile navigation and gallery lightbox

## Tech Stack

- Astro 7
- TypeScript
- Tailwind CSS 4
- `@tailwindcss/vite`
- `@lucide/astro`
- No React

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Local development URL:

```bash
http://localhost:4321
```

## Build

```bash
npm run build
```

## Preview the Production Build

```bash
npm run preview
```

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repository in Vercel.
3. Leave the framework preset as Astro.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Set any optional environment variables from `.env.example` in the Vercel project settings.

## Edit Business Content

All café-specific content lives in:

```bash
src/data/business.ts
```

Edit this file to change:

- Business name, tagline and description
- Address, phone number and email
- Opening hours
- Announcement bar copy
- Navigation links
- Hero content
- Menu categories and items
- Featured products
- About copy and brand values
- Benefits
- Brunch feature content
- Gallery images and captions
- Testimonials
- Booking settings
- Social links
- SEO metadata
- Legal display details
- Map URLs
- Analytics configuration
- Conversion labels

## Edit Theme Values

Theme tokens are centralized in:

```bash
src/data/theme.ts
```

Update this file to change:

- Brand colors
- Font families
- Border radii
- Shadows
- Motion easing

The values are exposed to CSS custom properties through `src/layouts/BaseLayout.astro`.

## Replace Images

Local artwork lives in:

```bash
public/images
```

Recommended sizes:

- Hero: `1600x1100`
- About: `1600x1100`
- Featured cards: `1400x1000`
- Brunch feature: `1600x1100`
- Gallery images: `1600x1100`
- Open Graph image: `1200x630`
- Favicon: `64x64` or SVG

If you replace the SVG artwork with JPG/PNG files, update the paths in `src/data/business.ts`.

## Configure Booking

Booking settings are stored in `src/data/business.ts` under `booking`.

Supported values:

- External reservation URL
- Phone link
- Email link
- Booking form copy

The booking section currently uses a demo form with frontend validation. To connect a real booking provider, update the form action or replace the CTA links with your preferred service.

## Configure Forms

The booking and contact forms are demo forms that rely on the shared frontend handler in:

```bash
src/scripts/site.ts
```

They include:

- Required field validation
- Accessible labels
- Success messaging
- Honeypot protection

Before production use, connect a real form service such as Formspree or your preferred backend endpoint and update the relevant `action` values in the components.

## Configure Analytics

Optional analytics settings live in `src/data/business.ts` under `analytics`.

Supported environment variable:

- `PUBLIC_ANALYTICS_ID`

The template does not install an analytics package. Add your preferred script or provider if you need tracking.

## Replace Legal Copy

The legal pages are:

- `src/pages/privacy.astro`
- `src/pages/terms.astro`

Both pages contain demo copy only. Replace them with legally reviewed text before launch.

## Update SEO Metadata

SEO settings live in `src/data/business.ts` under `seo`.

The base metadata is rendered in:

```bash
src/layouts/BaseLayout.astro
```

Included SEO features:

- Page title
- Meta description
- Canonical URL
- Open Graph tags
- Twitter card tags
- JSON-LD structured data
- Favicon
- Robots metadata

Static search files are stored in `public/robots.txt` and `public/sitemap.xml`.

## Environment Variables

Copy `.env.example` to `.env` if you want local overrides.

Available variables:

- `PUBLIC_SITE_URL`
- `PUBLIC_BOOKING_URL`
- `PUBLIC_CONTACT_FORM_ENDPOINT`
- `PUBLIC_ANALYTICS_ID`

## Adapt the Template for a Real Café

1. Replace the demo images with real café photography or branded illustration.
2. Update `src/data/business.ts` with the client’s exact details.
3. Review the legal pages with a lawyer or trusted legal source.
4. Connect a real contact or booking provider.
5. Set the production site URL in `PUBLIC_SITE_URL`.
6. Re-run the build and check the final deployment on Vercel.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
