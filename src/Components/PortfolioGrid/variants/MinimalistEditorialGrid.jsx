import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { ProjectMediaFrame } from "../ProjectMedia";

/**
 * Variant 01: Minimalist Editorial (Borderless Gallery Grid)
 * Visual design, branding, and photography portfolio layout where card chrome
 * stays minimal so the artwork dominates while enforcing a uniform aspect ratio.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const MinimalistEditorialGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  className = "",
}) => {
  const { t } = useTranslation("projects");
  const { lang } = useLang();
  const ArrowIcon = lang === "Fa" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 ${className}`}
    >
      {projects.map((raw) => {
        const project = normalizeProjectItem(raw, { t, commitDates });

        return (
          <CardLink
            key={project.id}
            href={project.href}
            cardId={`project-card-${project.id}`}
            ariaLabel={project.title}
            className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <article className="group cursor-pointer">
              <ProjectMediaFrame
                aspectRatio={aspectRatio}
                imageUrl={project.imageUrl}
                imageAlt={project.imageAlt}
                wrapperClassName="rounded-2xl bg-muted relative"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              >
                <div className="absolute top-3 end-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-card-solid/90 text-foreground border border-border backdrop-blur-sm flex items-center justify-center shadow-sm"
                  >
                    <ArrowIcon size={16} />
                  </span>
                </div>
              </ProjectMediaFrame>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                {project.year && (
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {project.year}
                  </span>
                )}
              </div>
            </article>
          </CardLink>
        );
      })}
    </div>
  );
};

export default MinimalistEditorialGrid;
