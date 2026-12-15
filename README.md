# By Sarath — Interactive Portfolio

Independent web design and development by Sarathchandra Babu.

A spatial digital showroom rather than a conventional scrolling landing page. Built in React, TypeScript, Vite and GSAP, using an ivory, charcoal and electric-blue identity.

## Features

- Four navigable views: Studio, Work, Services and Contact.
- Desktop project canvas with draggable windows, reset control and an alternative index layout.
- Responsive mobile project index and floating navigation dock.
- Project detail dialogs with direct links and optional embedded live previews.
- Interactive services explorer and a project brief form.
- Reduced-motion-aware transitions.

The project covers are original typographic artwork, not screenshots. Embedded previews depend on the linked site's framing policy; a direct website link is always available.

## Local development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Deploy to the existing Vercel project `by-sarath-portfolio` using Vite, build command `npm run build` and output `dist`. Commit changes to GitHub first, then deploy the same source independently to Vercel. Do not change bysarath.in DNS or custom domains.

## Contact

Set `VITE_CONTACT_EMAIL` and optionally `VITE_WHATSAPP_NUMBER` (international digits only) at build time to enable direct enquiries. Until configured, the form prepares a copyable project brief and does not claim to have sent an enquiry. No backend or analytics scripts are included.

## SEO

The production build pre-renders Studio (`/`), Work (`/work`), Services (`/services`) and Contact (`/contact`) to real HTML before React hydration. Each page includes unique title/description, canonical and social metadata, and Person/WebSite/WebPage JSON-LD. The build also generates `robots.txt` and `sitemap.xml`. Old hash URLs are migrated in the browser. `VITE_SITE_URL` defaults to the existing Vercel origin; update it when the approved custom domain changes, rebuild and submit the sitemap to Google Search Console. Search rankings and indexing are not guaranteed.
