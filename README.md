# Lucky Yay! (`luckyyay.vercel.app`) — Vercel + Google Form Setup

## What Changed
- All images from `pictures/` have been moved into `public/pictures/` so Vercel serves them live.
- No admin panel or Firebase login is included; orders and RSVPs go straight through your embedded Google Form.
- Updated theme colors to match the green/lime/gold GREENADES & I'm Lucky Yay! EP aesthetic.

## Connect Your Google Form
1. Open your Google Form -> click **Send** -> click the **`<>` (Embed HTML)** icon -> copy the `src="https://docs.google.com/forms/d/e/..."` URL.
2. Open `public/index.html` and replace `YOUR_GOOGLE_FORM_EMBED_URL_HERE` with your Google Form embed URL.

## Push to GitHub for Automatic Vercel Deployment
Upload the contents of this folder to your GitHub repository (`luckyyay/party`), or run:
```bash
git add .
git commit -m "Update Lucky Yay storefront with new assets"
git push origin main
```
