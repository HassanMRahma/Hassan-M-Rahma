# Get to Know Me

A simple personal website with tabs — starting with **FTC**, **FRC**, and **JV Soccer** — that you can edit without touching any HTML or CSS.

## File overview

| File | What it's for | Do you need to edit it? |
|---|---|---|
| `content.js` | All your text, tab names, and image paths | **Yes — this is the one you'll open most** |
| `images/` | Your pictures go here | Yes — drop image files in |
| `index.html` | Page structure | No |
| `style.css` | Colors, fonts, layout | Only if you want to change the look |
| `script.js` | Builds the tabs from `content.js` | No |

## Previewing changes on your computer

Just double-click `index.html` — it opens in your browser. Edit `content.js`, save, then refresh the browser tab to see the change.

## Adding a picture

1. Drop the image file into the `images` folder (e.g. `images/ftc-robot.jpg`).
2. Open `content.js`, find the entry you want, and set:
   ```
   image: "images/ftc-robot.jpg"
   ```
3. Save and refresh.

## Adding a whole new tab

Open `content.js` and copy one of the tab blocks (see the comment at the top of the file for exact steps). Give it a new `id`, `label`, and `entries`. No other file needs to change.

## Publishing it for free with GitHub Pages

Once it's pushed to GitHub (see below), go to your repo's **Settings → Pages**, set the source branch to `main` and folder to `/ (root)`, and save. GitHub will give you a live URL in a minute or two.
