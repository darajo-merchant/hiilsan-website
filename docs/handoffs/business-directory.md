# Homepage business directory

The English and Somali homepages link four business cards to their corresponding entries on the Businesses page. Each entry pairs the business name and a short description with the site’s standard navigation arrow. The headings name the links for keyboard and screen-reader users.

Edit homepage descriptions in `src/content/copy.ts` and destination IDs in `src/content/pages.ts`. Keep each homepage `kind` matched to the corresponding destination `id` in both languages. The layout rules are under the Businesses comment in `src/app/globals.css`. The shared component lives in `src/components/Sections.tsx`.

The directory uses one column on phones and a two-by-two grid from 640 px, with thin shared dividers. The section uses the existing reduced-motion-aware stagger. Review `/#businesses` and `/so/#businesses`; each link should land beneath the sticky header. Somali copy is a draft for native-speaker review.
