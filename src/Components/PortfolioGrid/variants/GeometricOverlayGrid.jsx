import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import PlaceHolder from "../../PlaceHolder";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO, resolveAspectRatioClass } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";

/**
 * Variant 03: Full-Bleed Geometric Overlay Tiles
 * High-density 4-column desktop grid where the entire card itself enforces
 * the uniform aspect ratio with a legibility scrim and frosted caption dock.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const GeometricOverlayGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  className = "",
}) => {
  const { t } = useTranslation("projects");
  const { lang } = useLang();
  const aspectClass = resolveAspectRatioClass(aspectRatio);

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ${className}`}
    >
      {projects.map((raw) => {
        const project = normalizeProjectItem(raw, { t, commitDates });

        return (
          <CardLink
            key={project.id}
            href={project.href}
            cardId={`project-card-${project.id}`}
            ariaLabel={project.title}
            className="block w-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <article
              className={`${aspectClass} w-full group relative rounded-3xl overflow-hidden bg-gray-900 cursor-pointer`}
            >
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full transition-transform duration-700 group-hover:scale-110">
                  <PlaceHolder isDarkMode />
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity pointer-events-none"
              />

              <div className="absolute inset-x-3 bottom-3 p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-white transition-transform duration-300 group-hover:-translate-y-1">
                <p
                  className={`text-[10px] font-mono uppercase text-blue-300 truncate ${
                    lang === "En" ? "tracking-wider" : ""
                  }`}
                >
                  {project.category}
                </p>
                <h3 className="text-sm font-semibold mt-0.5 truncate">
                  {project.title}
                </h3>
              </div>
            </article>
          </CardLink>
        );
      })}
    </div>
  );
};

export default GeometricOverlayGrid;
