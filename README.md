# Andres L. Marin — personal website

This repository holds the source of the personal website of Andres L. Marin.
The site is plain HTML, CSS and JavaScript. It has no build step.

## Files

- `index.html` — the page skeleton.
- `data.js` — all the content: bio, news, publications, talks, education, experience and teaching.
- `main.js` — the script that writes the content of `data.js` into the page.
- `styles.css` — the layout, the type and the colors.
- `network.js` — the animated network in the background. It uses the Holme–Kim model with communities for the graph, a force-directed layout, and a noisy voter model for the node colors.
- `assets/img/` — the photo and the icon.

## Change the content

1. Open `data.js`.
2. Edit the text in the section that you want to change.
3. Keep the newest item at the top of each list.

The prose fields accept three marks:

- `**text**` makes bold text.
- `*text*` makes italic text.
- `[text](https://url)` makes a link.

An empty `url` hides that link.

## See the site on your computer

Run a local web server in the repository folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

## Publish the site

The site has two hosts. Both publish the `main` branch.

### Netlify: <https://anderslaverdemarin.org>

- The file `netlify.toml` tells Netlify to copy the site files into `public/` and to publish that folder.
- Git ignores `public/`, because Netlify makes it on each build.
- The settings in `netlify.toml` replace the build settings in the Netlify dashboard.
- Netlify DNS holds the DNS records of the domain.

### GitHub Pages: <https://andreslaverdemarin.github.io/my-website/>

The workflow `.github/workflows/deploy.yml` publishes the site to GitHub Pages.
It starts on each push to the `main` branch.

In the GitHub repository settings, set **Pages → Source** to **GitHub Actions**.

## Design

- The layout follows [biojameskim.me](https://www.biojameskim.me/).
- The type follows [miwi343.github.io](https://miwi343.github.io/).
  It uses the system monospace fonts: Monaco, SF Mono and Menlo, then Consolas or Liberation Mono.
