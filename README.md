# Armaan Singh's site

The page shows `armaan singh` in beige sans-serif text on a black background.
It links to GitHub and LinkedIn.
It uses HTML, CSS, and JavaScript.

Edit `public/index.html` to change the text.
Edit `public/styles.css` to change its appearance.
`public/mark.js` fits the name on phones and moves the amber mark with the pointer.
Touch input centers the mark.

`render.yaml` defines a static site.
The build command is `true`, which does no work.
The publish path is `./public`.
Automatic deployment is off.

Run the container checks:

```sh
rx-sandbox build
rx-sandbox up
rx-sandbox test
```

Caddy serves the page on port 8080.
The browser check saves a screenshot in `.rx-sandbox/out/`.
Run `rx-sandbox down` to stop the container.
