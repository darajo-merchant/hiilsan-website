# Hiilsan homepage animation · 13 December 2026

Local preview only. See DESIGN.md for the homepage motion guidelines. The English and Somali homepages share src/components/HeroScene.tsx and HeroScene.module.css. Edit the fictional examples in src/content/heroScene.ts. Keep the daily sales in HeroScene.tsx consistent with the weekly total.

The real dashboard sits behind a document, a detail and a matching notification. Each example lasts 5.4 seconds. The active progress line advances the scene when its CSS animation ends. Visibility changes pause the animations together. Selecting a document stops autoplay. Play restarts the selected example. Reduced motion leaves manual selection available.

Before release check both languages at 430 × 686 and desktop, including manual selection and play. Rebuild without the local entry preview override for production. No backend or customer data is required for these examples.
