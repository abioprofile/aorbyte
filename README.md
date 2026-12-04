# Aorbyte Technologies

A responsive marketing website built with Next.js App Router, TypeScript, Framer Motion and Tailwind CSS. The design uses graphite, fluorescent lime, Manrope typography and square corners throughout the interface.

## Run locally

Install **Node.js 22.18 or newer** (Node.js 24 is recommended). Extract this folder, open a terminal in it, then run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser. Stop the server with `Ctrl+C`.

## Production build

```sh
npm run build
npm start
```

The project uses Next.js static export. `npm run build` writes the production website to `out/`; `npm start` serves it locally. The ZIP also includes the tested static export.

Serve `out/` over HTTP. Opening `out/index.html` directly with `file://` will not resolve the website's root-relative asset URLs.

## What is included

- Responsive homepage with mobile navigation.
- CSS-rendered NFC card concepts and locally bundled fonts.
- All five product offerings, with keyboard-accessible detail dialogs.
- Creator, business, school and property solution tabs, including arrow-key navigation.
- Framer Motion transitions and reduced-motion support.
- Native expandable FAQs.
- Validated enquiry builder with copy and text-file download.
- Optional email draft integration.
- Website privacy and custom 404 pages.
- Page metadata, favicon, source files, dependency lockfile and production export.
- Five unit tests covering enquiry validation, Unicode and email parameter encoding.

## Configure the contact email

No verified public email address was supplied. The default form **prepares an enquiry locally**; it does not send email or collect leads on a server. Visitors can copy or download the result.

Copy `.env.example` to `.env.local` and set:

```dotenv
NEXT_PUBLIC_CONTACT_EMAIL=your-real-public-email@your-domain.com
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

Use your actual values. These are public settings, not secrets. Restart the development server or rebuild after changing them.

With an email configured, the contact section displays the address and an **Open email draft** button. It opens the visitor's email app with the prepared enquiry; the visitor reviews and sends it. Direct server email delivery, CRM storage, payments and authentication are not part of this marketing website.

For direct form delivery later, integrate a form provider or remove static export and add a server route with validation, spam prevention and a mail provider. Do not put private API keys in `NEXT_PUBLIC_*` variables.

## Edit content and design

| File                                 | Purpose                                                                                 |
| ------------------------------------ | --------------------------------------------------------------------------------------- |
| `src/data/site.ts`                   | Company data, navigation, product descriptions, solution tabs, FAQs and enquiry options |
| `src/app/globals.css`                | Design tokens, components, square-edge styling and responsive breakpoints               |
| `src/app/page.tsx`                   | Homepage section order                                                                  |
| `src/app/layout.tsx`                 | Font loading, page metadata and motion configuration                                    |
| `src/components/hero.tsx`            | Hero copy and animated NFC card composition                                             |
| `src/components/brand.tsx`           | Editable wordmark, geometric mark and card visual                                       |
| `src/components/product-visuals.tsx` | Illustrative product and solution interfaces                                            |
| `src/components/contact.tsx`         | Enquiry form and client-side result actions                                             |
| `src/lib/enquiry.ts`                 | Validation, text generation and email draft formatting                                  |
| `src/app/privacy/page.tsx`           | Website data-handling explanation                                                       |

The shared `.page-container` sets the content width. CSS breakpoints cover small phones through wide desktops; grid and fluid type handle the space between them. Orbital lines are decorative ellipses; buttons, cards, menus, fields and panels have square corners.

Content comes from the supplied company brief. Enterprise platform features and Awallet payment capabilities are clearly marked as in development. The local chip-manufacturing ambition is described as a long-term vision. Product illustrations are concepts, not screenshots of operational software.

The geometric mark and wordmark are editable design concepts. Replace them with approved brand assets if needed. No customer logos, testimonials, revenue numbers, private operating details or unverified social links are included.

## Validation

```sh
npm run typecheck
npm test
npm run build
```

See `QA.md` for the checks performed on the delivered project.

## Deploy

**Vercel:** import this project, use the Next.js framework preset, add any public environment settings, and build with `npm run build`. No database or server secrets are required for the current website.

**Static hosting (Netlify, Cloudflare Pages or your own server):** use `npm ci && npm run build` as the build command and `out` as the publish directory. Serve the website at the root of its domain. Configure the host to serve directory `index.html` files and use `404.html` for missing pages. A subdirectory deployment requires an appropriate Next.js `basePath` and a fresh build.

The original reference website has not been modified or published over.

## Assets

The NFC cards, device concepts and chip artwork are built from CSS and Lucide icons, so they remain editable and scale cleanly. No external image service or remote font request is needed at runtime. Manrope is bundled through Fontsource under the SIL Open Font License; see `public/manrope-license.txt`.
