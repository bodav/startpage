<p align="center">
	<img src="src/lib/assets/favicon.svg" alt="Startpage icon" width="128" height="128" />
</p>

<h1 align="center">Startpage</h1>

<p align="center">
	A personal browser start page: a 4×3 grid of glass link tiles over a rotating background, with light and dark themes.<br />
	Built with SvelteKit, Svelte 5 and Tailwind CSS, and deployed as a static site to GitHub Pages.
</p>

<p align="center"><a href="https://bodav.github.io/startpage/">bodav.github.io/startpage</a></p>

## Configuration

Everything is configured in [`src/lib/config.json`](src/lib/config.json):

- **`links`**: the tiles, each with a `title`, `url` and `icon`. The grid is 4×3, so 12 links fill it.
- **`background.light` / `background.dark`**: pools of image URLs. One is picked at random on load and whenever the theme is toggled.

The `icon` is a key in the `ICONS` map in [`src/lib/components/LinkIcon.svelte`](src/lib/components/LinkIcon.svelte). To add an icon, add an entry there with its `viewBox` and SVG body; use `currentColor` (or no fill) so it follows the theme.

## Development

```sh
npm install
npm run dev       # start the dev server
npm run check     # type-check
npm run lint      # prettier + eslint
npm run build     # build the static site into build/
```

The site is served under the `/startpage` base path (set in `vite.config.ts`).

## Deploying

Pushing a tag that starts with `v` runs the [deploy workflow](.github/workflows/deploy.yaml), which builds the site and publishes it to GitHub Pages:

```sh
git tag v3.6
git push origin v3.6
```

It can also be run by hand from the Actions tab.

## Icons

The favicon is [`src/lib/assets/favicon.svg`](src/lib/assets/favicon.svg). The Apple touch icon and iPhone splash screens are in [`static/apple/`](static/apple/) and are linked from [`src/app.html`](src/app.html).
