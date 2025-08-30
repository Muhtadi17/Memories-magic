# Memories & Magic (Vite + React)

A ready-to-deploy photobooth website. Uses Tailwind via CDN for zero-config styling, so no PostCSS setup needed.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build
```bash
npm run build
```
Outputs to `dist/`

## Deploy to Netlify
- New Site from Git → pick this repo
- Build command: `npm run build`
- Publish directory: `dist`

## Customize
- Replace the Google Form URL in `src/Website.jsx` (search for `your-google-form`).
- If you add Google Calendar embed later, paste the iframe in the Booking section.
- Update contact info and social links in the footer.
- To enable the thank-you modal flow, set your Google Form confirmation link to `https://YOUR-DOMAIN/?thankyou=1`.
