# Reference mockups

These files are the design reference for Sargo Clip. **Do not modify them.**

- `app/`, `ecrans-complementaires/` (additional screens) and `landing/` hold the mockups, as `.dc.html` files exported from Claude's design tool. They do not open as-is in a browser: read them as an exact specification (sizes, colours, texts, states).
- Each folder has a `canvas.json` with the title and number of its screens.
- `tokens.json` is the source of truth for colours, radii, heights and shadows; `scripts/gen-tokens.mjs` turns it into `packages/ui/src/tokens.css`.

The texts in the mockups are in French, the source language of the interface. The names, clients and figures they show are fictional sample data.

More in the [README](../README.md#about-the-mockups).
