# Frame Crop

Plan a centered crop in whole pixels.

Commit dates show a synthetic demo history. They do not record actual development times.

## Run locally

Open `index.html` in a modern browser. No build or network connection required.

## Using Frame Crop

Choose a preset or edit the fields. Reset restores the opening example. Copy results uses the browser clipboard when available.

Mint marks the retained area. Dimensions round to the nearest pixel with a minimum of one. Odd extra pixels fall on the right or bottom.

## Browser checks

With Node.js and Chrome installed, run `npm install --no-save playwright-core` then `node check.mjs`. Checks cover the initial calculation, manual edits, presets, reset, labels and narrow screens.
