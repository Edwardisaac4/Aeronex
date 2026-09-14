---
name: Aeronex Strategic Identity
colors:
  surface: '#fbf8fc'
  surface-dim: '#dbd9dd'
  surface-bright: '#fbf8fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f6'
  surface-container: '#efedf1'
  surface-container-high: '#eae7eb'
  surface-container-highest: '#e4e2e5'
  on-surface: '#1b1b1e'
  on-surface-variant: '#45464e'
  inverse-surface: '#303033'
  inverse-on-surface: '#f2f0f3'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4f5e83'
  primary: '#000109'
  on-primary: '#ffffff'
  primary-container: '#0a1b3d'
  on-primary-container: '#7584ac'
  inverse-primary: '#b7c6f1'
  secondary: '#755b00'
  on-secondary: '#ffffff'
  secondary-container: '#fed255'
  on-secondary-container: '#735a00'
  tertiary: '#040100'
  on-tertiary: '#ffffff'
  tertiary-container: '#321400'
  on-tertiary-container: '#ab7a59'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b7c6f1'
  on-primary-fixed: '#091a3c'
  on-primary-fixed-variant: '#37466a'
  secondary-fixed: '#ffe08e'
  secondary-fixed-dim: '#ecc246'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#584400'
  tertiary-fixed: '#ffdcc7'
  tertiary-fixed-dim: '#f4ba95'
  on-tertiary-fixed: '#311300'
  on-tertiary-fixed-variant: '#653d21'
  background: '#fbf8fc'
  on-background: '#1b1b1e'
  surface-variant: '#e4e2e5'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.15em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered for a premium aviation logistics audience where precision, safety, and reliability are paramount. The aesthetic is **Corporate Modern** with a lean toward **Minimalism**, emphasizing architectural structure and high-density information through generous whitespace. 

The visual narrative avoids standard corporate cliches, instead utilizing high-contrast typography and metallic accents to evoke the precision of aeronautical engineering. The emotional response is one of absolute authority and calm competence.

## Colors

This design system utilizes a high-contrast, professional palette:
- **Primary (Deep Navy):** Reserved for headers, primary buttons, and critical structural elements. It provides the "anchor" for the brand's stability.
- **Secondary (Metallic Gold):** Used sparingly as a "precision tool" for hairline borders, icon accents, and high-level categorization labels.
- **Neutral Background:** A clean off-white that reduces eye strain and provides a high-end, gallery-like canvas.
- **Typography:** Charcoal is used for body text to maintain legibility without the harshness of pure black, while Deep Navy is used for headings to maintain brand cohesion.

## Typography

Typography is used as a structural element. **Manrope** headings should be set with tight tracking to create a "block" effect that feels intentional and heavy. 

**Inter** provides a utilitarian, neutral counterpoint for data and body copy. Large-scale displays must utilize the negative letter-spacing defined in the tokens to maintain the premium feel. The `label-caps` style is the primary vehicle for the Metallic Gold accent, used for overlines or small UI metadata.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop to enforce a sense of controlled, premium space. A 12-column system is used with wide gutters to prevent information crowding.

The "Strong Horizontal Rhythm" is achieved through the consistent use of 1px gold hairline dividers that span the width of content containers. These dividers should separate logical sections of a page (e.g., separating a header from a data table). Vertical rhythm is strictly based on 4px increments to ensure mathematical precision in the UI.

## Elevation & Depth

This design system rejects traditional shadows in favor of **Tonal Layers** and **Low-Contrast Outlines**. 

Depth is communicated through:
- **Surface Tiering:** Using pure white (#FFFFFF) containers against the off-white (#F7F8FA) background.
- **Hairline Borders:** 1px solid strokes in Metallic Gold or a very faint Navy (10% opacity) to define boundaries.
- **No Shadows:** Interactive elements should not "float." Instead, they should feel embedded or "etched" into the interface. Use subtle background color shifts (e.g., Deep Navy to a slightly lighter tint) on hover states.

## Shapes

The shape language is architectural and precise. A consistent **4px radius** is applied to all buttons, input fields, and card containers. This "nearly square" approach maintains a serious, corporate tone while avoiding the dated feel of sharp 90-degree corners. Icons should be linear and use the same stroke weight as the Gold hairline dividers.

## Components

### Buttons
- **Primary:** Solid Deep Navy background, white text, 4px corners. No shadow.
- **Secondary:** 1px Metallic Gold border, Gold text, transparent background.
- **Tertiary:** Text-only, Manrope Bold, all-caps, 1.5px Gold underline with 4px offset.

### Input Fields
- Background: #FFFFFF.
- Border: 1px Navy (at 15% opacity).
- Focus State: 1px Metallic Gold border.
- Corners: 4px.

### Cards
- Background: #FFFFFF.
- Border: 1px Navy (at 5% opacity).
- Corner: 4px.
- Padding: Minimum 32px to maintain the brand's "generous whitespace" philosophy.

### Dividers & Lists
- All lists must be separated by 1px Metallic Gold hairlines (#C9A227).
- Lists should have generous vertical padding (16px - 24px) between items to ensure a high-end feel.

### Status Indicators
- Use small, circular 8px dots for status (e.g., "In Transit"). Avoid large banners; keep indicators refined and integrated into the typography line.