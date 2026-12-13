# Claude handoff · customer logo section

## Current state

The site owner approved the design on 10 December 2026. The dedicated logo preview has been retired. The English and Somali homepages omit the section by default. Keep the approved design archived until the owner is ready to feature real businesses using Hiilsan.

## Design and motion

Use the supplied reference for the quiet wall of marks. Center each logo in a white, softly rounded tile with a thin neutral divider. At 484 px, six logos form two rows of three. Narrow phones use two columns and desktop uses up to six. Images retain their proportions and a muted monochrome treatment. The English and Somali headings label sample artwork during review. The live heading states that the businesses use Hiilsan.

The grid uses the existing Motion component’s data-stagger entrance. Tiles rise 20 px and fade in once as the grid enters view, with 80 ms between tiles and a 700 ms ease-out. Reduced-motion users see the tiles immediately. The section works as static HTML.

## Local review

From the project root in PowerShell, run:

~~~powershell
$env:HIILSAN_CUSTOMER_LOGOS = 'preview'
npm run dev -- --hostname 127.0.0.1 --port 4174
~~~

Open http://127.0.0.1:4174/#customers or http://127.0.0.1:4174/so/#customers. Stop that process to retire the preview after approval. A regular production build in a fresh shell omits the section.

## Restore and launch later

The sibling customer-logos-source.zip preserves the component, styles, editable list, sample SVGs, and this handoff under their project-relative paths. If restoring after removal, compare those files against current project files before copying. In src/components/HomePage.tsx, import CustomerLogos from ./CustomerLogos and render <CustomerLogos locale={locale} /> between the hero and Showcase. The shared Motion component supplies data-stagger.

When real businesses are using Hiilsan and the owner wants to feature them, place their logo files in public/customers and set their names and image paths in src/content/customer-logos.ts. Omit the sample flag for real customers. Set HIILSAN_CUSTOMER_LOGOS=live in the build environment and rebuild. Live mode filters out every sample and suppresses an empty wall. Confirm the names, logos, and both language versions before publishing. The build switch controls the homepage section; files in public are static assets.
