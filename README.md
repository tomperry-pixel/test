# Hamper & Hatch — Design System

A warm, premium design system for **Hamper & Hatch**, a bespoke gift hamper company based in Liverpool. The brand is built around the idea of *"Build your perfect gift, we'll do the rest"* — customers compose their own hampers from curated artisan goods, and the team hand-wraps and delivers.

> **Sources:** This design system was built from a product brief only — no existing codebase, Figma, or brand assets were provided. All visual foundations, tone, and assets were originated from scratch in response to the brand description: *"warm, premium, cream/neutral tones; gift hamper business; free hand delivery in Liverpool."* Please treat everything here as **v0.1 — a proposed direction**, not a ratified brand.

---

## Index

| Path | What's inside |
|---|---|
| `colors_and_type.css` | All CSS variables — palette, type scale, spacing, radii, shadows, motion |
| `assets/` | Logo, logo mark, basket illustration, kraft-paper texture |
| `preview/` | Small HTML specimen cards that populate the Design System tab |
| `ui_kits/hamper-designer/` | The flagship **Design Your Hamper** interactive tool |
| `SKILL.md` | Agent-Skills-compatible manifest |

---

## Brand positioning

- **What it is:** Bespoke gift hampers — customer picks items, H&H wraps and delivers.
- **Who it's for:** Gift-givers who want thoughtful, non-generic presents. Thinking of a friend's birthday, a new-baby gift, a thank-you, a corporate client touch.
- **Voice:** Warm friend with good taste. Not a luxury concierge; not a discount retailer. Closer to a lovely independent deli or florist.
- **Tagline:** *Build your perfect gift, we'll do the rest.*
- **Signature offer:** Free hand delivery within Liverpool.

---

## Content fundamentals

**Tone.** Warm, personal, slightly old-fashioned in a charming way. We say *"we'll"* not *"H&H will"*. We say *"your hamper"* not *"the hamper"*. Second-person (*you, your*) throughout — every piece of copy is a direct, kind invitation.

**Casing.** Sentence case everywhere except section eyebrows (ALL CAPS, wide tracking — `BUILD · WRAP · DELIVER`). Never Title Case Like This For Headings. Product names keep their natural casing (*"Welsh cheddar"*, not *"Welsh Cheddar"*).

**Voice examples (do this):**
- *"Build your perfect gift, we'll do the rest."*
- *"Tell us who it's for — we'll add a handwritten note."*
- *"Your hamper's looking lovely. Add a little something else?"*
- *"Thanks for your order — one of us will be in touch within the day."*

**Voice examples (avoid this):**
- ❌ *"Leverage our premium gifting platform."* (corporate)
- ❌ *"LUXURY ARTISANAL HAMPERS ✨"* (shouty, emoji-as-garnish)
- ❌ *"Please submit your inquiry."* (stiff, formal)

**Emoji.** Allowed only as **product icons** inside the hamper designer (🧀 🍫 🍷) because they're doing real work — standing in for product photography. Never in marketing copy, headlines, or as decorative flourish.

**Numerals.** Prices in GBP with two decimals: `£3.50`. Always use the `£` symbol, never *GBP*.

---

## Visual foundations

### Color

A pantry-cupboard palette — warm, tactile, food-safe. Nothing neon, nothing cold.

- **Creams** (`--cream-50 → 300`) — the page and card surfaces. Everything sits on cream, not white. `#FBF7F0` is the page base.
- **Ink** (`--ink-900 → 300`) — warm near-blacks, never true black. `#2B2118` for primary text. Gives a print-on-paper feel.
- **Terracotta** (`--terracotta-500 #C55A35`) — the primary accent. Wax-seal red, ribbon red, autumn. Used for CTAs, ribbons, price emphasis.
- **Forest** (`--forest-500 #4A6B4E`) — secondary. Herbs, wine bottles, success states.
- **Honey** (`--honey-500 #C89B45`) — tertiary. Warning states, highlights.

Use the **semantic tokens** (`--fg1`, `--accent`, `--surface`, `--border`) in components, not the raw palette tokens.

### Typography

Three families, each with a job:

- **Cormorant Garamond** (display) — headlines, prices, decorative quotes. Elegant serif with slightly extravagant italic. *Substituted from Google Fonts — if you have a purchased "Recoleta" or similar license, swap here.*
- **Lora** (body) — long-form reading, product descriptions. Warm, readable serif. *Google Fonts substitute — please confirm.*
- **Work Sans** (UI) — buttons, labels, eyebrows, form fields. Friendly geometric sans. *Google Fonts substitute — please confirm.*

⚠️ **All three fonts are Google Fonts substitutions.** No font files were provided. If you have licensed webfonts you prefer, drop the files into `fonts/` and swap the `@import` in `colors_and_type.css`.

### Spacing & layout

- **4px base grid.** Tokens from `--space-1` (4px) up to `--space-24` (96px).
- Card padding is generous — minimum `--space-6` (24px), often `--space-8` (32px). Premium brands give things room to breathe.
- Max content width ~1080px for forms, ~1280px for marketing.

### Radii

- Cards and inputs: `--radius-md` (10px) — gentle, not playful
- Buttons: `--radius-pill` for the primary CTA (feels like a seal/stamp); `--radius-md` for secondary
- Hamper basket illustration corners: deliberately irregular (hand-drawn feel)

### Shadows

Warm, soft, cast-on-parchment — **never** cool grey drop shadows.
- All shadows use a warm-brown RGBA base: `rgba(74, 58, 43, X)`.
- Three levels: `xs` (resting card), `md` (hover lift), `lg` (modal/elevated).

### Backgrounds

- Page: solid cream, optional subtle kraft-paper texture at ~4% opacity for warmth.
- Full-bleed imagery: reserved for hero moments only — warm, natural-light food photography. Never cool or desaturated.
- Gradients: used **sparingly**, only as subtle cream-to-cream warming on hero sections. No blue/purple gradients. No tech-feel gradients.

### Motion

- Durations: `--dur-fast 150ms` (hover), `--dur-med 280ms` (state change), `--dur-slow 500ms` (stage transitions).
- Easing: `--ease-out cubic-bezier(0.22, 1, 0.36, 1)` for most things — gentle overshoot. No bouncy springs.
- Hover on cards: lift 2px + shadow-sm → shadow-md. Scale 1.01 on product cards.
- Press state: scale 0.98, no color shift.
- Stage transitions (Build → Submit): 500ms crossfade + 16px vertical slide.

### Interactive states

- **Hover** on cards: subtle lift + warmer shadow, border color shifts from `--border` to `--accent`.
- **Selected** product card: filled `--accent-soft` background, `--accent` border, small checkmark badge.
- **Focus**: 2px `--accent` outline with 2px offset — visible but not loud.
- **Press**: scale 0.98, no color change.
- **Disabled**: opacity 0.4, no pointer events.

### Borders & dividers

- 1px borders in `--border` (cream-200) on resting cards.
- 1.5px borders on selected/active state.
- Dividers use `--divider` (12% warm-ink) — softer than a full border.

### Transparency & blur

- Used only in the "basket fill" overlay (a scrim while items animate in) and modal backdrops.
- Backdrop-blur allowed on the sticky hamper summary panel on mobile, at 12px blur, to keep imagery softly visible behind.

---

## Iconography

**Approach:** This brand deliberately uses **emoji for product icons** — it's a playful, approachable substitute for the expensive product photography the real business will eventually shoot. Emoji render consistently, require no assets, and feel warm in a way a minimal line icon wouldn't.

- **Product icons** — native OS emoji. `🧀 🥜 🍫 🍷 🍺 🕯️` etc. Rendered at 32–48px inside product cards.
- **UI icons** — [Lucide](https://lucide.dev) via CDN, 1.5px stroke weight, `--fg2` or `--fg3` color. Loaded from `https://unpkg.com/lucide@latest`. Used for chrome: close, check, arrow-right, edit, trash.
- **Brand marks / logos** — custom SVGs in `assets/`. Hand-drawn feel — the basket illustration has deliberate irregularities.
- **Unicode symbols** — `·` (middle dot) used as a separator in eyebrows and taglines. `&` kept as ampersand in the wordmark, never spelled out.

No icon font is bundled. Lucide is linked via CDN in the UI kit. If you need icons offline, run `npm i lucide-static` and copy the SVGs you use into `assets/icons/`.

---

## What's missing (please help!)

1. **Fonts.** All three families are Google Fonts subs. Drop real licensed files in `fonts/` if you have them.
2. **Product photography.** Emoji is a charming placeholder but real hampers deserve real photos. Ask your food photographer for square crops on neutral linen backgrounds.
3. **Real delivery area map.** The Liverpool free-delivery offer could use a real map graphic.
4. **Brand promise / longer copy.** This doc has tone examples but no full About page, FAQ, or returns policy.
