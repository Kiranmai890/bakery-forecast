# Daybreak

Train on daily bakery orders, compare the next week with a seasonal baseline and see where the forecast misses.

[Open the interactive demo](https://kiranmai890.github.io/bakery-forecast/)

## Method

Fit a linear trend to weekly averages, then estimate a residual for each weekday. The baseline repeats last week. Both models see only the training period. The shaded week is held out. Orders are seeded synthetic data. Extra loaves affect production only.

## Run locally

Open index.html directly in a modern browser. All calculations stay on the device. Reset example restores the initial inputs.

Run `node test.js` with Node.js 18 or later. No packages or API keys are required. The tests exercise the logic in model.js independently of the interface in app.js.
