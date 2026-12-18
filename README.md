# 4096 Colors

[![Launch 4096 Colors](https://img.shields.io/badge/Launch-4096%20Colors-00bbaa?style=for-the-badge)](https://colors.mvaneijgen.nl/)

Browse every color you can write with three hex digits. Pick a few favorites, lock them in place, and generate the rest of a six-color palette.

![4096 Colors showing a six-color palette with teal and coral locked](public/colors.jpg)

## Find a color

Start with 1,024 colors or choose **All 4096 colors** for the full grid. Click a square to copy its hex code. You can also move with the arrow keys and press **Enter** to copy.

CSS repeats each digit, so `#0ba` and `#00bbaa` give you the same teal. With 16 choices per digit, there are 16 × 16 × 16 possible colors.

## Make a palette

1. Open **Palette**. Choose **Pick** under a swatch to select a color from the grid or enter a code like `#0ba`. This locks the swatch.
2. Click a padlock to keep or release a color. Choose a color scheme, then click **Generate** or press **Space** to change the unlocked swatches.
3. Click a hex code to copy one color, or choose **Copy CSS** to copy all six as custom properties named `--color-1` through `--color-6`.

Your browser saves the palette, locks, and color scheme on this device.

## Run locally

The app uses Nuxt 4, Vue 3, GSAP, and Sass. Use Node.js 24 LTS (24.15 or newer).

```sh
npm ci
npm run dev
```

Open [4096 Colors on localhost](http://localhost:3000/). Run `npm test` to check the grids and palette generator, and `npm run lint` to check the source.

## Deploy

Set the repository’s **Settings → Pages → Source** to **GitHub Actions**. The Pages workflow runs the checks, builds the static site, and publishes `.output/public/` on pushes to `master`. You can also run **Deploy 4096 Colors** from the Actions tab.

Run `npm run build:pages` to build for [colors.mvaneijgen.nl](https://colors.mvaneijgen.nl/). Set the Pages custom domain to `colors.mvaneijgen.nl` and point the `colors` CNAME to `mvaneijgen.github.io`.
