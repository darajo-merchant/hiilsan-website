# Restaurant menus and food cost

The Features page in each language includes an interactive example at `#restaurant-menu`. The restaurant entry on the Businesses page links directly to it. Both use the shared `InnerPages.tsx` implementation.

The test restaurant’s Meal times screen allows an operator to assign dishes to periods. When guest ordering is restricted to those periods, the dish stays visible outside the period and the till can still sell it. Food Cost shows ingredient cost, selling price and food cost percentage by dish. The report also includes waste and staff meals. These observations came from the owner view. Manager permissions were not checked.

The canjeero dish, price and ingredient cost are illustrative. The two panels describe the same serving. Switching the meal time affects guest availability only. Keep the figures consistent when editing the example. Both translations live in `src/components/RestaurantMenu.tsx`. Somali wording is ready for native-speaker review.

Styles live in `src/components/RestaurantMenu.module.css`. The selector uses native radios and CSS so it works before hydration. The cost bar and status transitions respect reduced motion. Review the English and Somali Features pages and the restaurant link in each business directory. The English control was exercised with a pointer and keyboard, and the mobile layout was viewed at 484 × 678.
