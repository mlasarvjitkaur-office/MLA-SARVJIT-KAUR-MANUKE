# Sarvjit Kaur Manuke — Static Website

Static, mobile-first home page built with plain HTML, CSS, and JavaScript.
Punjabi (Gurmukhi) is the default language; use the header toggle to switch
to English. The chosen language is stored in the browser and applied across
all pages.

## Project structure

```text
/
├── index.html
├── about.html
├── works.html
├── media.html
├── events.html
├── grievances.html
├── contact.html
├── privacy.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── app.js
    ├── pages.js
    └── data/
        ├── events.js
        ├── leaders.js
        ├── news.js
        ├── reels.js
        ├── videos.js
        └── works.js
```

Open `index.html` directly in a browser or serve this folder with any static
file server. There is no build step.

## Editing content

The editable data is kept in the commented files under `js/data/`. Replace
placeholder entries with verified information and supplied media only:

- `videos.js`: approved video titles and links.
- `events.js`: confirmed event dates, titles, details, and photo paths.
- `works.js`: development categories and verified work details.
- `leaders.js`: approved names, roles, photographs, and social links.
- `news.js`: future news and press release entries.
- `reels.js`: Instagram Reels titles, approved reel URLs, and supplied thumbnail paths.

Contact, social, membership, and donation links are placeholders until their
official details are provided. No photos, screenshots, video IDs, or contact
details were present in the initial project materials.

## Deploy for free

### GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose the repository's default branch and `/ (root)`.
5. Save and wait for GitHub to publish the site.

### Netlify

Create a Netlify account, choose **Add new site → Deploy manually**, and
upload this project folder. The publish directory is the project root.
Alternatively, connect the GitHub repository and leave the build command blank.

### Cloudflare Pages

Create a Pages project, connect the GitHub repository, set the build command
to blank, and set the output directory to `/`. Cloudflare will publish the
static files directly.
