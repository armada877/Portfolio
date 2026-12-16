# Armaan Singh's site

The page shows `armaan singh` in beige sans-serif text on a black background.
It links to GitHub and LinkedIn.
The links use darker beige text and turn amber on hover or keyboard focus.
It uses HTML, CSS, and JavaScript.

Edit `public/index.html` to change the text.
Edit `public/styles.css` to change its appearance.
`public/mark.js` moves the amber mark with the pointer.
On touch screens, the mark follows the finger while it touches the page.
On release, the mark eases back to the center.
With reduced motion, the mark moves to the center immediately.
Touch input does not block scroll or link taps.
Link text uses clamp(18px, 2.2vw, 32px).
The name uses 1.25 times the link text size at all widths.
Four fixed corners use the same color and thickness as the rule.
The rule ends align with the vertical arms of the corners.
The amber mark is clamp(56px, 7vw, 112px) wide.
It stays inside the rule.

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
