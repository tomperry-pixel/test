# Hamper Designer — UI Kit

The flagship Hamper & Hatch interactive: **Design Your Hamper**. A two-stage tool for customers to compose a hamper, review a summary, and submit an inquiry.

## Files
- `index.html` — the runnable prototype
- `styles.css` — component + layout styles; imports `../../colors_and_type.css` for tokens
- `data.js` — catalogue (categories, items, prices), size helpers, price formatter
- `Components.jsx` — `<Header>`, `<ProductCard>`, `<Category>`, `<BasketVisual>`
- `BuildStage.jsx` — stage 1 (pick items + personalised message)
- `SubmitStage.jsx` — stage 2 (inquiry form + order summary sidebar)
- `ConfirmStage.jsx` — stage 3 (warm thank-you + summary)
- `App.jsx` — root: state, stage transitions, localStorage persistence

## Behaviour
- Click any product card to toggle it in/out of the hamper.
- The basket illustration updates live — items appear as labelled pills inside the weave.
- Running total + live "Small / Medium / Large" size badge based on item count (1-4 / 5-8 / 9+).
- Personalised message field (140 char cap).
- "Request this hamper" transitions to Submit stage (500ms fade + slide).
- Submit form captures name, email, phone, address, preferred delivery date, and a "free Liverpool hand delivery" checkbox.
- On submit: warm confirmation with a summary and a 24-hour reply promise.
- State persists to `localStorage` under `hh:state` — refresh-safe.

## What's faked
- No real form submission or email. `doSubmit()` just advances the stage.
- No payment flow (brief said inquiry-only).
- No product photography — emoji stand in.
