import { resolveProjectDate } from "../../hooks/useProjectDates";

/**
 * Extracts a 4-digit year string from an ISO date or returns undefined.
 *
 * @param {string|null|undefined} isoDate
 * @returns {string|undefined}
 */
const extractYear = (isoDate) => {
  if (!isoDate) return undefined;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return String(parsed.getFullYear());
};

/**
 * Normalizes either a standard `ProjectItem` or a legacy `data.js` `Project`
 * into the unified `ProjectItem` shape, applying i18n translation when keys match.
 *
 * @param {import("./constants").ProjectItem | import("../../utils/data").Project} item
 * @param {object} options
 * @param {(key: string) => string} options.t - i18next translation helper.
 * @param {Record<string, string>} [options.commitDates]
 * @returns {import("./constants").ProjectItem & {
 *   rawProject: object,
 *   commitDate: string|null
 * }}
 */
export const normalizeProjectItem = (item, { t, commitDates } = {}) => {
  const translate = typeof t === "function" ? t : (val) => val;
  const id = String(item.id);
  const title = translate(item.title ?? "");
  const category = translate(item.category ?? "");
  const description = item.description ? translate(item.description) : undefined;
  const subtitle = item.subtitle
    ? translate(item.subtitle)
    : category || description || "";

  const commitDate = resolveProjectDate(item, commitDates);
  const year = item.year ?? extractYear(commitDate);

  const imageUrl =
    typeof item.imageUrl === "string"
      ? item.imageUrl
      : typeof item.image === "string"
        ? item.image
        : "";

  const imageAlt = item.imageAlt || (category ? `${title} — ${category}` : title);
  const href = item.href || `/project/${id}`;

  return {
    id,
    title,
    subtitle,
    description,
    category,
    year,
    imageUrl,
    imageAlt,
    tags: Array.isArray(item.tags) ? item.tags : [],
    href,
    featured: Boolean(item.featured),
    displayMode: item.displayMode,
    metrics: Array.isArray(item.metrics) ? item.metrics : undefined,
    rawProject: item,
    commitDate,
  };
};
