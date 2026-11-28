# Armaan Singh's site

The page shows `armaan singh` in beige sans-serif text on a black background.
It uses plain HTML and CSS without a build step.

Edit `public/index.html` to change the text.
Edit `public/styles.css` to change its appearance.

`render.yaml` defines a static site with an empty build command and `./public` as its publish path.
Automatic deployment is off. No deployment or DNS change occurs from editing these files.

Run the container checks:

```sh
hc-sandbox build
hc-sandbox up
hc-sandbox test
```

Caddy serves the page on port 8080.
The browser check saves a screenshot in `.hc-sandbox/out/`.
Run `hc-sandbox down` to stop the container.
