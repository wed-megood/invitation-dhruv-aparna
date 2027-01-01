# Aparna & Dhruv | Wedding Invitation

Static site (HTML, CSS, vanilla JavaScript). No build step.

## Structure
- `index.html`
- `css/styles.css`
- `js/script.js`
- `assets/` (favicons, `images/`)
- `.nojekyll`

## Deploy on GitHub Pages
1. Unzip the project.
2. On github.com, create a new **public** repository, e.g. `aparna-dhruv-wedding`.
3. Choose **Add file > Upload files**. Drag in the *contents* of the folder (so `index.html` sits at the top level), then **Commit changes**.
4. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and **Save**.
5. After a few minutes the site is at `https://YOUR-USERNAME.github.io/aparna-dhruv-wedding/`.
6. If `.nojekyll` is hidden on your computer and does not upload, the site still works.

## Before sharing
- Tap every **Get directions** and **Call** button on a phone.
- For a WhatsApp link preview, change `og:image` in `index.html` to the full address: `https://YOUR-USERNAME.github.io/REPO/assets/images/share-preview.jpg`.
- A public site exposes the family phone numbers and home address to anyone with the link.

Fonts (Cormorant Garamond and Pinyon Script) load from Google Fonts.
