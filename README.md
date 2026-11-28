# Armaan Singh's portfolio

This static page uses plain HTML and CSS. It needs no framework, JavaScript, or build step.

Open `index.html` in a browser to view the page.

All project data lives in `index.html`, inside the `project-grid` element.
Edit each card there to change its name, description, category, or repository link.
The descriptions match the public GitHub repositories as of 2026-11-28.
Edit `styles.css` to change the layout and colors.

The LinkedIn links use `#linkedin` until the final URL is available.
The domain text does not configure hosting or DNS.

Run the container checks:

```sh
hc-sandbox build
hc-sandbox up
hc-sandbox test
```

Caddy serves the page on port 8080. The container copies only the two site files.
The browser checks save screenshots in `.hc-sandbox/out/`.
Run `hc-sandbox down` to stop the container.
