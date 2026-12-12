import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { ProjectMediaFrame } from "../ProjectMedia";

/**
 * Variant 02: Inset Framed Case Study Card (Structured Developer Grid)
 * Equal-height engineering cards featuring inset uniform thumbnails, tech stack
 * tags, clamped descriptions, and an aligned footer CTA.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const InsetFramedGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  className = "",
}) => {
  const { t } = useTranslation("projects");
  const { lang } = useLang();
  const ArrowIcon = lang === "Fa" ? ArrowLeft : ArrowRight;

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}
    >
      {projects.map((raw) => {
        const project = normalizeProjectItem(raw, { t, commitDates });

        return (
          <CardLink
            key={project.id}
            href={project.href}
            cardId={`project-card-${project.id}`}
            ariaLabel={project.title}
            className="block h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <article className="group flex flex-col h-full rounded-3xl bg-card border border-border p-4 hover:shadow-xl hover:shadow-blue-500/10 hover:border-border-strong backdrop-blur-md transition-all duration-300 cursor-pointer">
              <ProjectMediaFrame
                aspectRatio={aspectRatio}
                imageUrl={project.imageUrl}
                imageAlt={project.imageAlt}
                wrapperClassName="rounded-2xl bg-muted border border-border/50"
                imageClassName="transition-transform duration-500 group-hover:scale-105"
              />

              <div className="flex flex-col flex-1 pt-5 px-1">
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-muted text-muted-foreground border border-border/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <h3
                  className={`text-lg font-semibold text-foreground group-hover:text-primary transition-colors ${
                    lang === "En" ? "tracking-tight" : ""
                  }`}
                >
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 flex-1">
                  {project.description || project.subtitle}
                </p>

                <div className="mt-5 pt-4 border-t border-border/80 flex items-center justify-between text-xs font-medium">
                  <span className="font-mono text-muted-foreground truncate">
                    {project.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-foreground group-hover:text-primary transition-colors shrink-0">
                    <span>{t("Explore")}</span>
                    <ArrowIcon
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </article>
          </CardLink>
        );
      })}
    </div>
  );
};

export default InsetFramedGrid;
