# Framework Kitchen

A free recipe app built around cooking frameworks. No accounts, no server, no cost.

## Put it online for free (GitHub Pages)
1. Make a free GitHub account and create a new **public** repository.
2. Upload every file in this folder (index.html, data.js, sw.js, manifest.webmanifest, both icons).
3. Repository **Settings > Pages**: set Source to "Deploy from a branch", branch **main**, folder **/ (root)**, then Save.
4. After a minute your app is live at `https://YOURNAME.github.io/REPO-NAME/`. Send that link to friends and family.

## Install on Android
Open the link in Chrome, tap the menu (three dots), then **Install app** or **Add to Home screen**.

## Add or edit frameworks and ingredients
Open `data.js`; the comments at the top explain the format. Every ingredient is one line in `ingredients` (id, name, category, alternative names including Arabic). A framework slot lists ingredient ids, so Egg or Onion exist once and every framework shares them. Keep the commas, then upload the file again. Anything you add inside the app with the + button is saved on your device only.

## Your data
Recipes, photos, plans, ticked ingredients and your own added options live on each device only. Use **Recipes > Export backup** now and then, and **Import backup** to restore on a new phone.
