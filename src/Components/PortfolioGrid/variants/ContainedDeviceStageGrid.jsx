import { useTranslation } from "react-i18next";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { DeviceStageMediaFrame } from "../ProjectMedia";

/**
 * Variant 04: Contained Device Stage (Uncropped Mockup Frame)
 * Presents tall mobile screens and wide desktop screenshots uncropped inside
 * a generously padded uniform aspect-ratio stage using `object-contain`.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const ContainedDeviceStageGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  className = "",
}) => {
  const { t } = useTranslation("projects");

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ${className}`}
    >
      {projects.map((raw) => {
        const project = normalizeProjectItem(raw, { t, commitDates });

        return (
          <CardLink
            key={project.id}
            href={project.href}
            cardId={`project-card-${project.id}`}
            ariaLabel={project.title}
            className="block rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <article className="group cursor-pointer">
              <DeviceStageMediaFrame
                aspectRatio={aspectRatio}
                imageUrl={project.imageUrl}
                imageAlt={project.imageAlt}
              />

              <div className="mt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {project.title}
                  </h3>

                  {project.category && (
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-muted text-muted-foreground border border-border">
                      {project.category}
                    </span>
                  )}
                </div>

                {(project.description || project.subtitle) && (
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                    {project.description || project.subtitle}
                  </p>
                )}
              </div>
            </article>
          </CardLink>
        );
      })}
    </div>
  );
};

export default ContainedDeviceStageGrid;
