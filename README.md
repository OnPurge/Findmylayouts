# Yash Goswami · Portfolio

Personal portfolio with three pages: Home, About, and the OAMRS TRACER case study.
Plain HTML, CSS and JavaScript. There is nothing to install and no build step.

## Before you publish

Add the concept film as `assets/video/TRACER_1080.mp4`. GitHub rejects files over 100 MB, so compress it first if needed. Until then, the player shows a short message.

To change your links later, edit `js/config.js`. To update your resume, replace `assets/Yash-Goswami-Resume.pdf` and keep the same file name.

## Preview

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Publish with GitHub Pages

1. Create a repository and upload everything in this folder, keeping the structure.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Your site goes live at `https://<username>.github.io/<repository>/` after a minute or two.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Home |
| `about.html` | About |
| `case-study-tracer.html` | OAMRS TRACER case study |
| `css/style.css` | Fonts, colours, navigation, footer, Home and About |
| `css/case-study.css` | Case study styles |
| `js/config.js` | Email, LinkedIn, resume and film links |
| `js/main.js` | Fills links, plays the film, back to top |
| `assets/` | Images, fonts, film |

## Screen sizes

- 1264px and up: the Figma layout
- 1081px to 1263px: the solution diagram becomes two lists
- 761px to 1080px: tablet
- 760px and below: phone

IBM Plex Sans and IBM Plex Serif are used under the SIL Open Font License (`assets/fonts/OFL-LICENSE.txt`).
