# Safe Chem Guide

Build a modern, student-friendly, and organic Community Engagement Web Application focused on "Chemical Use in Daily Life".

1. HEADER & BRANDING

- Display a clear, prominent headline: "Community Engagement Programme: Safe Chemical & Product Guide".

- Clean, minimal top navigation bar containing: Home, Search & Scan, Risk Calculator, Alternatives, Add Product, and Community Hub.

2. COLOR PALETTE & VISUAL STYLE

- Minimal + Organic + Modern + Soft, nature-inspired UI with subtle Glassmorphism (liquid glass effects for cards, search bars, and floating panels).

- Background: Warm off-white / Pale cream (#F3F2DF)

- Secondary Background (Cards/Modals): Lighter soft cream (#FAFAED) with semi-transparent frosted glass border overlays.

- Primary Accent & Action Buttons: Solid Muted Sage Green (#657D5C) with clean white text.

- Main Text: Very dark charcoal / near-black (#1C2118).

- Secondary Text: Muted gray-green (#4A5845).

- Borders: Subtle beige/gray (#E2E0D2).

- Icons: Dark gray / olive tint.

3. CORE FEATURES & FUNCTIONALITY

A. Smart Search & Product Profile

- Global search bar with instant autocomplete for Medicine Names, Household Chemicals, Cosmetics, and Food Additives.

- Product Profile Card showing:

  * Product Title, High-Resolution Image, and Active Chemical Ingredients.

  * Cause / Purpose of use.

  * Safe Use Cases & Practical Guidelines.

  * Measurable Safe Limits (e.g., daily dosage, safe concentration %, max exposure limits).

  * Safety Precautions & Hazard Ratings (using color-coded, soft-toned safety tags).

  * Eco-Friendly & Safer Natural Alternatives (with direct side-by-side comparison).

B. Live Camera Scanning (Google Lens & Vision API Mock)

- A "Scan Product with Camera" feature allowing users to point their device camera at product labels, barcodes, or ingredient lists.

- Live camera viewport with scan lines. Integrates Google Vision/Lens API integration logic to read OCR text/labels, match chemicals, and automatically display safety limits, warnings, and alternatives.

C. Interactive Chemical Risk Calculator (NEW FEATURE)

- A tool where users input product quantity or daily usage frequency (e.g., "3 cups of bleach spray daily" or "500mg Paracetamol twice daily").

- Dynamic progress bar comparing usage against the recommended daily safety limit, alerting users if they exceed safe exposure limits.

D. Side-by-Side Chemical Comparison Tool (NEW FEATURE)

- Allows users to select any two products or chemicals (e.g., "Conventional Liquid Cleaner" vs. "Vinegar/Baking Soda Alternative") and compare their toxicity level, environmental impact, cost, and safety precautions in a clean grid.

E. Emergency First-Aid & First Response Guide (NEW FEATURE)

- Quick-access emergency tab for accidental chemical exposure (e.g., skin contact, eye splash, accidental ingestion).

- Clear, step-by-step immediate first-aid instructions alongside local emergency helpline shortcuts.

F. Product Database Management (Add Product Form)

- A simple form allowing students/community members to submit new products to the registry.

- Fields: Product Name, Category, Active Chemicals, Recommended Limits, Precaution Steps, Image Upload/URL, and Eco Alternative.

4. UX/UI LAYOUT & DESIGN

- Smooth glassmorphism cards with rounded corners (16px), subtle inner glow, soft shadows, and backdrop blur (`backdrop-blur-md`).

- High-contrast, clean typography for quick scannability during community demonstrations.

-

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ccepi2it.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8306e99f-2664-4ca7-ad12-b1f0bedd7507).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
