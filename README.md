# Sanjeevani

A single-page Next.js and TypeScript clinic demo. The interface uses Carrow Health's layout and Everwell's hero. Clinic details, rates and translations come from the Aarohi sample.

## Run locally

Use Node.js 24 and npm. Run `npm ci` and then `npm run dev`. Open the local URL printed by Next.js.

- `npm run typecheck` checks TypeScript.
- `npm run build` builds the production site.
- `npm start` serves a completed build.

## Edit the site

- `app/page.tsx` reads the requested language. `app/_components/clinic-home.tsx` sets the order of the sections.
- `app/_components/` contains the sections, dialogs and shared controls.
- `app/_data/locales/` contains the English, Marathi and Hindi text, including doctor profiles.
- `app/_data/rates.ts` holds prices and multilingual rate descriptions. Each treatment in `app/_data/services.ts` links to its rates, doctor and image.
- `app/_data/clinic.ts` sets the map destination, doctor photos and consultation types.
- `app/_lib/` handles clinic time, language preferences and shared booking state.
- `app/globals.css` sets the stylesheet order. Shared styles live in `app/_styles/base.css` alongside the section stylesheets.
- `public/images` and `public/fonts` contain locally served assets.

Open `/?lang=mr`, `/?lang=hi` or `/?lang=en` to choose a language. The pharmacy licence at `/#licence` is an illustrative sample.

The standalone clinic editor is a separate project, excluded from this repository.

## Demo limitations

All clinic details are examples. The map is illustrative and directions open a Pune search. The Call control displays a placeholder. Booking prepares a message for WhatsApp's recipient picker. There is no connected clinic account, availability service or appointment database.

