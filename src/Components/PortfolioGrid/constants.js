/**
 * Shared constants and JSDoc type definitions for the Uniform Aspect-Ratio
 * Portfolio Card Grid system.
 *
 * @typedef {"aspect-square" | "aspect-[4/3]" | "aspect-[16/10]"} AspectRatioOption
 *
 * @typedef {"minimal" | "framed" | "overlay" | "device-stage" | "bento" | "hybrid"} PortfolioVariant
 *
 * @typedef {"bento-featured" | "overlay-tile" | "contained-stage" | "inset-card" | "editorial"} CardDisplayMode
 *
 * @typedef {Object} ProjectMetric
 * @property {string} label
 * @property {string} value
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
 * @property {CardDisplayMode} [displayMode]
 * @property {ProjectMetric[]} [metrics]
 *
 * @typedef {Object} PortfolioGridProps
 * @property {Array<ProjectItem | import("../../utils/data").Project>} projects
 * @property {AspectRatioOption} [aspectRatio="aspect-square"]
 * @property {PortfolioVariant} [variant="bento"]
 * @property {Record<string, string>} [commitDates]
 * @property {boolean} [isLoadingDates]
 * @property {string} [className]
 */

/**
 * Static class lookup ensures Tailwind v4 JIT includes every supported
 * aspect-ratio utility and enforces uniform proportions across all variants.
 *
 * @type {Record<AspectRatioOption, string>}
 */
export const ASPECT_RATIO_CLASSES = {
  "aspect-square": "aspect-square",
  "aspect-[4/3]": "aspect-[4/3]",
  "aspect-[16/10]": "aspect-[16/10]",
};

/** @type {AspectRatioOption} */
export const DEFAULT_ASPECT_RATIO = "aspect-square";

/**
 * Resolves a validated Tailwind aspect-ratio class, falling back to square.
 *
 * @param {AspectRatioOption} [aspectRatio]
 * @returns {string}
 */
export const resolveAspectRatioClass = (aspectRatio) =>
  ASPECT_RATIO_CLASSES[aspectRatio] ?? ASPECT_RATIO_CLASSES[DEFAULT_ASPECT_RATIO];

/** @type {PortfolioVariant[]} */
export const PORTFOLIO_VARIANTS = [
  "minimal",
  "framed",
  "overlay",
  "device-stage",
  "bento",
  "hybrid",
];

/** @type {CardDisplayMode[]} */
export const CARD_DISPLAY_MODES = [
  "bento-featured",
  "overlay-tile",
  "contained-stage",
  "inset-card",
  "editorial",
];
