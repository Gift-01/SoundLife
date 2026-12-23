/**
 * Placeholder projects and testimonials are shown while the site is being built, and hidden from
 * production builds so that visitors never see them (docs/homepage-design-spec.md, 11.4).
 */
export const showPlaceholders = process.env.NODE_ENV !== "production";

/** The items to display: genuine ones, plus placeholders outside production. */
export function visibleItems<T extends { isPlaceholder: boolean }>(items: T[]) {
  return items.filter((item) => !item.isPlaceholder || showPlaceholders);
}

/** True when there are at least `minimum` genuine items. */
export function hasGenuine<T extends { isPlaceholder: boolean }>(items: T[], minimum: number) {
  return items.filter((item) => !item.isPlaceholder).length >= minimum;
}
