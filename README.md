# Armaan Singh's portfolio

This static page uses plain HTML and CSS. It needs no framework, JavaScript, or build step.

Open `public/index.html` in a browser to view the page.

All project data lives in `public/index.html`, inside the `project-grid` element.
Edit each card there to change its name, description, category, or repository link.
Postbox and socket have no source links because their repositories are private.
The syn-cli description matches its public GitHub repository as of 2026-11-28.
Edit `public/styles.css` to change the layout and colors.

`render.yaml` defines a Render static site with an empty build command.
The publish path is `public`. It contains only site files.
Automatic deployment is off. This configuration does not deploy the site or configure DNS.
The configuration follows the [Render Blueprint reference](https://render.com/docs/blueprint-spec).

Run the container checks:

```sh
hc-sandbox build
hc-sandbox up
hc-sandbox test
```

Caddy serves the page on port 8080. The container copies only the site folder.
The browser checks save screenshots in `.hc-sandbox/out/`.
Run `hc-sandbox down` to stop the container.
