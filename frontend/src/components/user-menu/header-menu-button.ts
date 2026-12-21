/** The header is dark in both light and dark mode, so its menu buttons use fixed light colours. */
export const headerMenuButtonClasses =
  'text-primitives-gray-lightest hover:bg-primitives-overlay-lighten-3 focus-visible:bg-primitives-overlay-lighten-3';

/** The same fixed light colours for NavigationBar items, whose own colours follow the colour scheme. */
export const headerNavItemClasses =
  '!text-primitives-gray-lightest hover:!bg-primitives-overlay-lighten-3 focus-visible:!bg-primitives-overlay-lighten-3 aria-[current=page]:!bg-primitives-overlay-lighten-4';
