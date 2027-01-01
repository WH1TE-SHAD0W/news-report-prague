# A red light cannot stop a train

One page about the train collision in Prague on 17 November 2026, told by scrolling: https://prague-train-collision.pages.dev

- `site/` is the page, already built: text in `site/index.html`, pictures and films in `site/media/`. The facts for AI agents are in `site/llms.txt`.
- `npm run build` copies it to `out/`, which Cloudflare serves. There is nothing to install.
- A push to `main` puts it online.

**What can be changed here:** text, pictures and films. The 3D model is in `site/assets/model.*.js` in its bundled form only; its source wasn't kept, so changing the model means making it again.

`media-originals/` holds the pictures and films as they were received. The page before this one is in the history: `e3db137`.
