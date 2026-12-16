# AgriSea

AgriSea is a static web application built with HTML, CSS, and JavaScript. It does not need a package install or build step.

## Run locally

Open `index.html` in a browser.

Account, product, and order data are stored in the browser. They are not synchronized between devices. Checkout and payment are not processed by a backend.

## Deploy with Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import `Simbis/agrisea`.
3. Keep the framework preset as **Other** and leave the build command and output directory unset.
4. Deploy. Future pushes to the connected branch will trigger deployments.

## Open in Antigravity

Clone `https://github.com/Simbis/agrisea` from Antigravity's Git/GitHub workflow, or open the cloned folder in Antigravity.

## GitHub setup

Create an empty public repository at `https://github.com/Simbis/agrisea` (do not initialize it with another README), then, from this project folder, run:

```powershell
git init
git branch -M main
git add .
git commit -m "Initial AgriSea project"
git remote add origin https://github.com/Simbis/agrisea.git
git push -u origin main
```
