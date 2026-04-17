---
name: hamper-and-hatch-design
description: Use this skill to generate well-branded interfaces and assets for Hamper & Hatch, a Liverpool-based bespoke gift hamper company, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill for the full brand manifest — voice, color, type, iconography, visual foundations. Then explore:

- `colors_and_type.css` — all design tokens (CSS variables)
- `assets/` — logo, logo mark, basket illustration
- `preview/` — small specimen HTML files (palette, type, components) useful as visual reference
- `ui_kits/hamper-designer/` — full reference prototype of the flagship "Design Your Hamper" tool; lift components, copy patterns

**If creating visual artifacts** (slides, mocks, throwaway prototypes): copy assets out and create static HTML files. Import `colors_and_type.css` and use the semantic tokens (`--fg1`, `--accent`, `--surface`) not the raw palette. Emoji for product icons, Lucide for UI icons, Cormorant Garamond for display, Lora for body, Work Sans for UI.

**If working on production code**: copy assets, read the tone and visual rules in `README.md`, and use the UI kit's JSX components as a reference implementation rather than production source.

**Voice cheatsheet:** warm, second-person (*you, your*), sentence case, British English, signs off with "we'll do the rest." Prices in GBP with two decimals. Free hand delivery in Liverpool is the signature offer.

If the user invokes this skill without other guidance, ask what they want to build, then act as an expert designer who outputs HTML artifacts or production code depending on the need.
