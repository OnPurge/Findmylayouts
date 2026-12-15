# findmylayouts.com

Portfolio site for Yash Goswami. Plain HTML, CSS and a little JavaScript, so it runs on GitHub Pages with no build step.

```
index.html            Home (pitch, featured case study, about)
tracer/index.html     OAMRS TRACER case study (the 6 parts of the brief)
404.html              Not-found page
CNAME                 www.findmylayouts.com (tells GitHub Pages your domain)
assets/css/site.css   All styles
assets/js/site.js     Reading progress, "On this page" highlight, image zoom, fade-ins
assets/img/           Screens, Tracy poses, poster, social image (WebP and JPG)
assets/video/         Concept film, 720p (the survey numbers card is replaced with themes)
assets/fonts/         IBM Plex Sans and Serif (self-hosted, OFL licence)
```

## Before you publish (please check)

1. **Film audio.** The on-screen survey numbers are replaced with themes ("Most members…", "Many members…"). I could not listen to the soundtrack. If a character says the percentages out loud, mute or re-record that line before publishing, or ask Christina to approve it.
2. **Figma prototypes.** In Figma, open the OAMRS file > Share > set link access to "Anyone with the link can view". Then open both prototype links in a private window to confirm they work without logging in.
3. **Contact links.** Add your email and LinkedIn in the footer of `index.html` (there is a commented example) and, if you like, in `tracer/index.html`.
4. **Your claims.** Read "My role" once more and confirm every "I" statement.

## Put it on GitHub Pages (about 10 minutes)

1. Sign in to GitHub and create a new **public** repository, for example `findmylayouts`. Leave it empty (no README).
2. On the repository page choose **Add file > Upload files**. Unzip `findmylayouts-site.zip` on your computer, open the folder, and drag **everything inside it** (including `CNAME` and `.nojekyll`; on Windows turn on "Show hidden items" to see `.nojekyll`) into the upload area. Commit.
3. Go to **Settings > Pages**. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then Save. After a minute your site is live at `https://YOUR-USERNAME.github.io/findmylayouts/`.
4. Still in Settings > Pages, under **Custom domain**, enter `www.findmylayouts.com` and Save.
5. At the company where you bought the domain, open the DNS settings and add:

| Type | Host / Name | Value |
|---|---|---|
| CNAME | `www` | `YOUR-USERNAME.github.io` |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

   Optional AAAA records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`. Remove any old "parking" A or CNAME records for `@` and `www`. With both set up, `findmylayouts.com` redirects to `www.findmylayouts.com`.
6. Wait for DNS (minutes to a few hours). When GitHub shows the domain check as successful, tick **Enforce HTTPS**.
7. Recommended: verify the domain in your GitHub account settings (Settings > Pages > Add a domain), which protects it from takeover.

## Editing later

- Text lives in the two `index.html` files. Search for the sentence you want to change.
- To swap a screen, export it from Figma as WebP or PNG with the same file name into `assets/img/`.
- To check a change locally, open a terminal in this folder and run `python -m http.server`, then visit `http://localhost:8000`.

Values inside screens are sample data. OAMRS survey results are shared as themes only, at OAMRS's request.
