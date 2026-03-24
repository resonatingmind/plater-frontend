# Design System Strategy: The Culinary Curator

## 1. Overview & Creative North Star
The North Star for this design system is **"The Digital Maitre d'"**. In a world of cluttered, loud food delivery apps, this system stands apart through sophisticated restraint and editorial precision. We are not just building an ordering tool; we are creating a high-end digital concierge.

To break the "standard template" look, we employ **Intentional Asymmetry** and **Tonal Depth**. By leaning into high-contrast typography scales (Manrope for headlines, Inter for utility) and replacing rigid borders with soft, overlapping surfaces, the UI feels organic and fluid—mimicking the layered presentation of a Michelin-star plate.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a "Noir & Saffron" aesthetic. We use high-contrast blacks for authority and warm, appetizing accents to trigger sensory appeal.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** Traditional lines create visual noise and make an app feel "boxed in." Instead, define boundaries through:
* **Tonal Transitions:** Use a `surface-container-low` section sitting directly on a `surface` background.
* **Generous Negative Space:** Use the `8` (2.75rem) or `10` (3.5rem) spacing tokens to let content breathe.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. We use the Material surface tiers to create "nested" importance:
* **Base:** `surface` (#f8f9fa) for the primary app background.
* **Layout Sections:** `surface-container-low` (#f3f4f5) to group related menu categories.
* **Interactive Cards:** `surface-container-lowest` (#ffffff) to make food items "pop" against the grey base.

### The Glass & Gradient Rule
To move beyond a flat "SaaS" look, floating elements (like the sticky "View Cart" bar) must use **Glassmorphism**.
* **Token:** `surface-container-lowest` at 80% opacity with a `20px` backdrop-blur.
* **Signature Textures:** For primary CTAs, apply a subtle linear gradient from `primary` (#000000) to `primary_container` (#131b2e). This adds a "deep ink" soul to the buttons that flat black lacks.

---

## 3. Typography: Editorial Authority
We pair **Manrope** (Display/Headline) with **Inter** (Body/Label) to balance character with legibility.

* **Display & Headlines (Manrope):** Tight tracking (-2%) and bold weights. This conveys the "Editorial" feel of a premium menu. Use `display-md` for featured daily specials to create an immediate focal point.
* **Body & Titles (Inter):** High legibility for dish descriptions. Use `body-md` for ingredients, ensuring a line-height of 1.5x for effortless scanning.
* **The Hierarchy Goal:** Use `headline-sm` for category titles (e.g., "Starters") but keep `label-md` in all-caps with `0.05rem` letter-spacing for meta-data (e.g., "VEGAN," "SPICY") to create a professional, tagged look.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We avoid heavy drop shadows in favor of **Tonal Layering**.

* **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural lift without the "dirty" look of grey shadows.
* **Ambient Shadows:** For floating action buttons, use an extra-diffused shadow: `0px 12px 32px rgba(25, 28, 29, 0.06)`. The shadow color is a tint of `on_surface`, never pure black.
* **The Ghost Border:** If a boundary is required for accessibility (e.g., an input field), use the `outline_variant` token at **15% opacity**. High-contrast borders are strictly forbidden.
* **The Glass Effect:** Elevate sticky elements by allowing the background content to bleed through via backdrop-blur, making the app feel integrated and modern.

---

## 5. Components

### Buttons
* **Primary:** Deep Gradient (`primary` to `primary_container`), `xl` (1.5rem) rounded corners. Use `title-sm` (Inter) for the label.
* **Secondary:** `surface-container-high` background with `on_surface` text. No border.
* **Sticky Bottom CTA:** Always spans the full width of the viewport-safe area, using the Glassmorphism rule to hover over the menu content.

### Cards & Menu Items
* **The "No-Divider" Rule:** Never use line dividers between menu items. Separate items using `3` (1rem) spacing and subtle background shifts.
* **Dish Cards:** Use `surface-container-lowest` with `lg` (1rem) corner radius. Imagery should be "bleeding" (no margin) on one side to create an asymmetrical, modern look.

### Input Fields & Search
* **Styling:** Use `surface-container-low` for the fill. Transitions to `surface-container-highest` on focus.
* **Feedback:** Error states use `error` (#ba1a1a) but keep the text at `body-sm` to maintain the minimalist aesthetic.

### Additional Signature Components
* **The "Quick-Add" Stepper:** A floating glass pill near the bottom of the dish card that expands into a +/- selector when tapped.
* **Status Toasts:** Use `secondary_container` (#fd8b00) for "Item Added" alerts to maintain the warm, food-friendly accent throughout the flow.

---

## 6. Do’s and Don’ts

### Do
* **Use Asymmetry:** Place dish prices in the top-right of a card and the name in the bottom-left to create a sophisticated visual path.
* **One-Handed Focus:** Keep all primary interactive elements within the bottom 40% of the screen.
* **Tonal Overlays:** Use `surface_tint` at 5% opacity over food photography to ensure text overlays remain legible without needing dark gradients.

### Don't
* **No 1px Lines:** Do not use dividers to separate list items; use white space from the spacing scale (`2` or `3`).
* **No Sharp Corners:** Avoid any radius below `md` (0.75rem). Everything should feel soft and "edible."
* **No Pure Grey Shadows:** If a shadow is needed, ensure it is tinted with the brand’s `primary` hue to keep the palette cohesive.