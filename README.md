# Lucky Yay! (`luckyyay.vercel.app`) — Vercel + Google Form Setup

## 1. Add Your Product & Event Images
Copy your image files (`Yay pin_2.jpeg`, `opening cover.jpeg`, `pink two piece.jpeg`, `pink hoodie.jpeg`, `vest green.jpeg`, `pink vesttt.jpeg`) into the `public/` folder so Vercel serves them cleanly.

## 2. Connect Your Google Form
1. Open your Google Form -> click **Send** -> click the **`<>` (Embed HTML)** icon -> copy the `src="https://docs.google.com/forms/d/e/..."` URL (or full iframe).
2. Open `public/index.html` and replace `YOUR_GOOGLE_FORM_EMBED_URL_HERE` with your Google Form embed URL.

## 3. Push to GitHub for Automatic Vercel Deployment
Run these commands in your project folder:
```bash
git add .
git commit -m "Update Lucky Yay site with Google Form"
git push origin main
```
Vercel automatically detects the push and updates your live website within ~30 seconds.
