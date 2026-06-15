---
name: Legacy Industrial
colors:
  surface: '#fef9f1'
  surface-dim: '#ded9d2'
  surface-bright: '#fef9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f3eb'
  surface-container: '#f2ede5'
  surface-container-high: '#ece8e0'
  surface-container-highest: '#e7e2da'
  on-surface: '#1d1c17'
  on-surface-variant: '#4b463f'
  inverse-surface: '#32302b'
  inverse-on-surface: '#f5f0e8'
  outline: '#7d766e'
  outline-variant: '#cec5bc'
  surface-tint: '#635e58'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1e1b17'
  on-primary-container: '#89837d'
  inverse-primary: '#cdc5be'
  secondary: '#964821'
  on-secondary: '#ffffff'
  secondary-container: '#fe9a6c'
  on-secondary-container: '#763009'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00201e'
  on-tertiary-container: '#5e8c87'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9e1da'
  primary-fixed-dim: '#cdc5be'
  on-primary-fixed: '#1e1b17'
  on-primary-fixed-variant: '#4a4641'
  secondary-fixed: '#ffdbcd'
  secondary-fixed-dim: '#ffb595'
  on-secondary-fixed: '#360f00'
  on-secondary-fixed-variant: '#78310b'
  tertiary-fixed: '#bcece6'
  tertiary-fixed-dim: '#a0d0ca'
  on-tertiary-fixed: '#00201e'
  on-tertiary-fixed-variant: '#1f4e4a'
  background: '#fef9f1'
  on-background: '#1d1c17'
  surface-variant: '#e7e2da'
typography:
  display-lg:
    fontFamily: Archivo Narrow
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Archivo Narrow
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Archivo Narrow
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.15em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin: 32px
  container-max: 1280px
---

## Brand & Style

This design system is built on the foundation of industrial craftsmanship and multi-generational trust. It rejects the fleeting trends of tech startups in favor of a "Material and Engineered" aesthetic that reflects the physical nature of electrical work—precision, safety, and permanence. 

The style is characterized by a "Modern Industrial" approach: 
- **Craftsman Utility:** UI elements should feel like tools or blueprints. 
- **Established Reliability:** A sense of heritage conveyed through high-quality typography and a grounded, earthy color palette.
- **Engineered Precision:** Strict alignment, visible structural lines (keylines), and a lack of decorative fluff.

The emotional response should be one of quiet confidence. The interface stays out of the way, providing a clear, structured path for the user that mirrors the organized wiring of a master electrician.

## Colors

The palette is derived from the materials of the trade: Carbon steel, aged Bone, and raw Copper.

- **Carbon (#16130F):** Used for all primary text and structural keylines. It provides a "heavy" weight that feels permanent.
- **Bone (#F3EEE6):** The primary surface color. It is softer and more "material" than a clinical white, suggesting longevity.
- **Paper (#FAF7F2):** A secondary background used to create subtle contrast between sections without using shadows.
- **Copper (#B45F36):** The focal point for action. It represents energy and connection. Use sparingly for primary buttons and critical highlights.
- **Teal (#1F4E4A):** A secondary accent used for iconography or trust signals (e.g., certifications, testimonials), providing a cool balance to the warm copper.

## Typography

The typography system uses a mix of heavy-duty display fonts and technical sans-serifs.

- **Headlines (Archivo Narrow):** Set in heavy weights. These should always be left-aligned to reinforce the "grid-first" engineering feel.
- **Body & UI (IBM Plex Sans):** Set slightly larger than standard (17-18px) to ensure maximum legibility and a sense of "plain-spoken" clarity.
- **Labels & Eyebrows:** Use the monospace qualities of the system (or IBM Plex Sans set with wide tracking) in all-caps. This mimics the technical labeling found on electrical panels and blueprints.
- **Asymmetry:** Headlines should often be "hung" on the grid, occasionally spanning unusual column counts to create a modern, editorial rhythm.

## Layout & Spacing

The layout is a disciplined 12-column fluid grid that allows for intentional asymmetry.

- **Keyline Structure:** Sections are separated by 1px Carbon (#16130F) horizontal and vertical rules. Do not use white space alone to define boundaries; use the "grid lines" to frame content.
- **Asymmetry:** In a 12-column layout, avoid 50/50 splits. Favor 4/8 or 3/9 distributions to create a more dynamic, editorial feel.
- **Mobile Adaptivity:** On mobile devices, the 12-column grid collapses to a single column. Spacing units (margins) reduce from 32px to 16px, but the 1px keylines remain to maintain the structural "frame."

## Elevation & Depth

This design system avoids shadows entirely. Depth is communicated through:

- **Tonal Layering:** Moving from Bone (#F3EEE6) to Paper (#FAF7F2) to indicate different functional areas.
- **Keylines:** 1px solid Carbon rules act as the primary method of separation. These should feel like "wires" or "frames" holding the content in place.
- **High Contrast:** The relationship between the Carbon text and Bone background provides all the necessary visual hierarchy without needing artificial depth or blurs.

## Shapes

Shapes are strictly functional. 

- **Corner Radius:** Corners are "Soft" (4px maximum) to prevent the UI from feeling dangerously sharp, but they should never appear "bubbly" or friendly in a consumer-tech sense. 
- **Buttons & Inputs:** Use the 4px radius consistently. 
- **Keyline Frames:** Where keylines meet at a corner, they should form a sharp 90-degree angle, reinforcing the engineered nature of the layout.

## Components

### Buttons
- **Primary:** Solid Copper (#B45F36) background with Carbon (#16130F) text. Label is Uppercase Monospace. No shadow.
- **Secondary:** 1px Carbon outline with transparent background. Carbon text.
- **Hover State:** Primary buttons shift to Copper Light (#D08A5A).

### Editorial Lists
- Services and process steps should be presented as lists separated by horizontal 1px Carbon keylines.
- Use a numbering system (e.g., 01, 02) set in IBM Plex Sans (Medium) to the left of the list item.
- Use an "em-dash" separator: `01 — RESIDENTIAL WIRING`.

### Input Fields
- Solid Paper (#FAF7F2) background with a 1px Carbon bottom-border only, or a full 1px Carbon frame.
- Labels are always "Label-Caps" style, positioned above the field.

### Cards
- Cards do not have shadows. They are defined by a 1px Carbon border.
- For a "Selected" or "Featured" state, fill the card background with Paper (#FAF7F2) or add a subtle Copper corner accent.

### Iconography
- Use thin-line icons (1px stroke) in Carbon or Teal.
- Icons should be literal and technical (e.g., a lightning bolt, a floorplan, a wrench), never abstract or "playful."