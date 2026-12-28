# Les enfants de la différence de Soignies

Static website of the association, built with Nuxt, in French (default), Dutch and English.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install the dependencies |
| `npm run dev` | Start the development server |
| `npm run generate` | Build the static site into `.output/public` |
| `npm run lint` / `npm run lint:fix` | Lint and format |
| `npm run typecheck` | Check the types |

## Common changes

- **Floating words around the heart:** `features.wordCloud` in `app/app.config.ts`. Set it to `false` to remove them; the heart then grows to fill the space.
- **Statistics:** `umami.websiteId` in `app/app.config.ts`, see [docs/analytics.md](docs/analytics.md).
- **Texts:** `i18n/locales/{fr,nl,en}.json`. The three files must keep the same keys.
- **Email, IBAN, address, Facebook page:** `app/data/association.ts`. The QR code image `public/images/qr-don.png` contains the IBAN and must be regenerated if the account changes.
- **Photos:** `public/images`. They are free Unsplash photos, to be replaced by the association's own. Keep the file names, and update the `imageAlt` texts.
- **Colors, fonts, spacing:** `app/assets/css/tokens.css`. The dyslexia mode only overrides these tokens.

## Going live

The address `https://edsoignies.be` is set in `nuxt.config.ts` (`siteUrl`).

1. Run `npm run generate`. For a test version that search engines must not index, run `NUXT_SITE_ENV=staging npm run generate` instead.
2. Deploy with Firebase Hosting, already configured in `firebase.json`: `firebase deploy --only hosting --project <project-id>`.
