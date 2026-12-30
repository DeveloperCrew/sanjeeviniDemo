# Sanjeevani

A single-page Next.js and TypeScript clinic demo. The interface uses Carrow Health's layout and Everwell's hero. Clinic details, rates and translations come from the Aarohi sample.

## Run locally

Use Node.js 24 and npm. Run `npm ci` and then `npm run dev`. Open the local URL printed by Next.js.

- `npm run typecheck` checks TypeScript.
- `npm run build` builds the production site.
- `npm start` serves a completed build.

## Edit the site

- `app/content.ts` holds the English, Marathi and Hindi text, the rates and the treatment-to-rate mapping.
- `app/clinic.tsx` handles language, rate lookup and the active dialog. The main website always uses the prices in `app/content.ts`.
- `app/ui.tsx`, `app/care.tsx`, `app/visit.tsx` and `app/dialogs.tsx` contain the page components.
- `public/images` and `public/fonts` contain locally served assets.

Open `/?lang=mr`, `/?lang=hi` or `/?lang=en` to choose a language. The pharmacy licence at `/#licence` is an illustrative sample.

The [clinic editor](clinic-editor/README.md) runs as an independent Next.js project on port 3011. Its demo changes stay separate from this site.

## Demo limitations

All clinic details are examples. The map is illustrative and directions open a Pune search. The Call control displays a placeholder. Booking prepares a message for WhatsApp's recipient picker. There is no connected clinic account, availability service or appointment database.

