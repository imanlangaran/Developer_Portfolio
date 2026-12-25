/**
 * Shared constants and JSDoc type definitions for the Uniform Aspect-Ratio
 * Portfolio Card Grid system (`framed` / `InsetFramedGrid`).
 *
 * @typedef {"aspect-square" | "aspect-[4/3]" | "aspect-[16/10]"} AspectRatioOption
 *
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} title
 * @property {string} subtitle
 * @property {string} [description]
 * @property {string} category
 * @property {string} [year]
 * @property {string} imageUrl
 * @property {string} imageAlt
 * @property {string[]} [tags]
 * @property {string} href
 * @property {boolean} [featured]
 *
 * @typedef {Object} PortfolioGridProps
 * @property {Array<ProjectItem | import("../../utils/data").Project>} projects
 * @property {AspectRatioOption} [aspectRatio="aspect-[16/10]"]
 * @property {Record<string, string>} [commitDates]
 * @property {boolean} [isLoadingDates]
 * @property {number} [indexOffset=0]
 * @property {"visible" | "hidden"} [animateState]
 * @property {string} [className]
 */

/**
 * Static class lookup ensures Tailwind v4 JIT includes every supported
 * aspect-ratio utility and enforces uniform proportions across cards.
 *
 * @type {Record<AspectRatioOption, string>}
 */
export const ASPECT_RATIO_CLASSES = {
  "aspect-square": "aspect-square",
  "aspect-[4/3]": "aspect-[4/3]",
  "aspect-[16/10]": "aspect-[16/10]",
};

/** @type {AspectRatioOption} */
export const DEFAULT_ASPECT_RATIO = "aspect-[16/10]";

/**
 * Resolves a validated Tailwind aspect-ratio class, falling back to `16/10`.
 *
 * @param {AspectRatioOption} [aspectRatio]
 * @returns {string}
 */
export const resolveAspectRatioClass = (aspectRatio) =>
  ASPECT_RATIO_CLASSES[aspectRatio] ?? ASPECT_RATIO_CLASSES[DEFAULT_ASPECT_RATIO];
