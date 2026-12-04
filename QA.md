# Delivery verification

Checked on 4 December 2026.

## Build and code

- Production build: passed (`npm run build`).
- Strict TypeScript checks: passed (`npm run typecheck`).
- Enquiry tests: 5 passed (`npm test`).
- Source formatted with Prettier.
- Static export contains the homepage, privacy page, custom 404 and local assets.

## Browser checks

The production export was served locally and checked in Chromium.

| CSS viewport width | Horizontal page overflow | Square UI corners |
| --- | --- | --- |
| 320 px | None | Confirmed |
| 375 px | None | Confirmed |
| 768 px | None | Confirmed |
| 1024 px | None | Confirmed |
| 1440 px | None | Confirmed |
| 1920 px | None | Confirmed |

These were browser viewport checks using same-origin frames, not physical-device or cross-browser lab tests.

Verified interactions:

- Mobile navigation opens and closes after selecting a section.
- Product detail dialogs open, receive focus and close with Escape.
- Solution tabs switch with pointer and arrow-key input.
- A solution call to action preselects the matching enquiry interest.
- FAQs expand.
- Required-field validation displays errors and focuses the first invalid field.
- A valid enquiry produces a local text brief without claiming it was sent.
- Copy action reports success; download produces a text file.
- Privacy navigation and the return-home link work.

Reduced-motion handling is implemented in Framer Motion configuration, the hero animation and the CSS media query. Content is server-rendered and remains visible before motion initialization.

## Configuration remaining

A verified public contact email, final domain and official external product/social links were not supplied. The default enquiry builder supports copying and downloading. Add your email in `.env.local` to enable email drafts, then rebuild. No backend email delivery, customer database, payment processing or product authentication is included.

The source ZIP excludes dependencies, build caches, secrets and the temporary responsive QA harness.
