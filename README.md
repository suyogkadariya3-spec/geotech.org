# Geo-tech Consult & Research Centre (P) Ltd. — Website

Static website (HTML, CSS, JavaScript). No backend, no build step, no paid domain required.

## Pages
| File | Page |
|------|------|
| `index.html` | Home |
| `about.html` | About Us (includes Er. Rajan Kadariya's profile) |
| `services.html` | Our Services |
| `projects.html` | Our Projects |
| `team.html` | Our Team |
| `contact.html` | Contact Us (enquiry form, map, visiting card) |
| `404.html` | Custom "not found" page |

## Folder structure
```
index.html, about.html, services.html, projects.html, team.html, contact.html, 404.html
css/style.css
js/main.js
assets/   logo, favicons, visiting card, vCard (.vcf)
```

## Deploy on GitHub Pages (free)
1. Create a new repository on GitHub (e.g. `geotech-website`).
2. Upload **all files and folders from this directory** to the repository root (so `index.html` is at the top level). Make sure `.nojekyll` is included.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Source: Deploy from a branch**, Branch: `main`, Folder: `/ (root)`, then **Save**.
5. After about a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

Tip: naming the repository `<your-username>.github.io` serves the site at `https://<your-username>.github.io/`.

All links are relative, so the site works on both project sites and user sites.

## Things to update later
- **Er. Rajan's profile** (`about.html`, section `#director`): add university names, graduation years, professional registration number and notable projects. Look for `<!-- EDIT: ... -->` comments.
- **Projects** (`projects.html`): the cards currently describe project *types*. Replace with real project names, locations and photos.
- **Team** (`team.html`): add other team members (copy a `.person` card).
- **Map**: the OpenStreetMap embed points to the New Baneshwor area; adjust the coordinates in `contact.html` for the exact office.
- **Sitemap**: after you know your final URL, replace the placeholder in `sitemap.xml`.

## Contact form
Without a backend, the form opens the visitor's email app with the message pre-filled (a `mailto:` link to `geotech.engg1@gmail.com`). To receive submissions directly, you can later connect a free form service such as Formspree or Web3Forms.

## Fonts
Sora and Inter load from Google Fonts. If offline or blocked, the site falls back to system fonts automatically.
