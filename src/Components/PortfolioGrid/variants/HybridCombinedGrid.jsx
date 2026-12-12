import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import { useTheme } from "../../../context/ThemeContext";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { DeviceStageMediaFrame, ProjectMediaFrame } from "../ProjectMedia";
import { WideBentoCard } from "./BentoPortfolioGrid";

const UNIFIED_CARD_SHELL_CLASS =
  "group h-full rounded-[2rem] bg-card border border-border p-5 flex flex-col justify-between hover:shadow-xl hover:shadow-blue-500/10 hover:border-border-strong backdrop-blur-md transition-all duration-300 cursor-pointer";

/**
 * Resolves the active display mode for Variant 06, falling back cleanly when
 * legacy `Project` entries omit `displayMode`.
 *
 * @param {ReturnType<typeof normalizeProjectItem>} project
 * @returns {import("../constants").CardDisplayMode}
 */
const resolveDisplayMode = (project) => {
  if (project.displayMode) return project.displayMode;
  return project.featured ? "bento-featured" : "inset-card";
};

/**
 * Polymorphic 1-column card slot inside Variant 06 sharing the unified
 * `rounded-[2rem] bg-card border border-border p-5` shell and strict `aspectRatio` media box.
 */
const HybridCompactCard = ({ project, aspectRatio, displayMode, lang, t }) => {
  const ExploreArrow = lang === "Fa" ? ArrowLeft : ArrowRight;
  const EditorialArrow = lang === "Fa" ? ArrowUpLeft : ArrowUpRight;

  const renderBody = () => {
    if (displayMode === "overlay-tile") {
      return (
        <>
          <ProjectMediaFrame
            aspectRatio={aspectRatio}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
            wrapperClassName="rounded-2xl bg-gray-900 relative"
            imageClassName="transition-transform duration-700 group-hover:scale-110"
          >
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
          </ProjectMediaFrame>

          <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between gap-3 text-xs font-medium">
            <span className="font-mono text-muted-foreground truncate">
              {project.year || project.tags.slice(0, 2).join(" · ") || project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-foreground group-hover:text-primary transition-colors shrink-0">
              <span>{t("Explore")}</span>
              <ExploreArrow
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </span>
          </div>
        </>
      );
    }

    if (displayMode === "contained-stage") {
      return (
        <>
          <DeviceStageMediaFrame
            aspectRatio={aspectRatio}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
            wrapperClassName="rounded-2xl border-border/50 p-6"
            imageRoundedClassName="rounded-xl"
          />

          <div className="mt-4 flex flex-col flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {project.title}
              </h3>
              {project.category && (
                <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-muted text-muted-foreground border border-border">
                  {project.category}
                </span>
              )}
            </div>

            {(project.description || project.subtitle) && (
              <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 flex-1">
                {project.description || project.subtitle}
              </p>
            )}
          </div>
        </>
      );
    }

    // "inset-card" | "editorial"
    const isEditorial = displayMode === "editorial";

    return (
      <>
        <ProjectMediaFrame
          aspectRatio={aspectRatio}
          imageUrl={project.imageUrl}
          imageAlt={project.imageAlt}
          wrapperClassName="rounded-2xl bg-muted border border-border/50 relative"
          imageClassName="transition-transform duration-500 group-hover:scale-105"
        >
          {isEditorial && (
            <div className="absolute top-3 end-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none">
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-card-solid/90 text-foreground border border-border backdrop-blur-sm flex items-center justify-center shadow-sm"
              >
                <EditorialArrow size={15} />
              </span>
            </div>
          )}
        </ProjectMediaFrame>

        <div className="flex flex-col flex-1 pt-4 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span
              className={`text-[11px] font-mono uppercase text-muted-foreground truncate ${
                lang === "En" ? "tracking-wider" : ""
              }`}
            >
              {project.category}
            </span>
            {project.year && (
              <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                {project.year}
              </span>
            )}
          </div>

          <h3
            className={`text-lg font-semibold text-foreground group-hover:text-primary transition-colors ${
              lang === "En" ? "tracking-tight" : ""
            }`}
          >
            {project.title}
          </h3>

          {(project.description || project.subtitle) && (
            <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 flex-1">
              {project.description || project.subtitle}
            </p>
          )}

          {!isEditorial && project.tags.length > 0 && (
            <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between gap-3 text-xs font-medium">
              <div className="flex flex-wrap gap-1.5 min-w-0">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-muted text-muted-foreground border border-border/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 text-foreground group-hover:text-primary transition-colors shrink-0">
                <span>{t("Explore")}</span>
                <ExploreArrow
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </span>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <CardLink
      href={project.href}
      cardId={`project-card-${project.id}`}
      ariaLabel={project.title}
      className="block h-full md:col-span-1 rounded-[2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article className={UNIFIED_CARD_SHELL_CLASS}>{renderBody()}</article>
    </CardLink>
  );
};

/**
 * Variant 06: Hybrid Combined Portfolio System (Polymorphic Card Dispatcher)
 * Renders heterogeneous media presentations (`bento-featured`, `overlay-tile`,
 * `contained-stage`, `inset-card`, `editorial`) inside one cohesive grid
 * with a unified outer card shell and uniform `aspectRatio` media containers.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const HybridCombinedGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  isLoadingDates = false,
  className = "",
}) => {
  const { t } = useTranslation("projects");
  const { lang } = useLang();
  const { isDarkMode } = useTheme();

  let featuredCounter = 0;

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:grid-flow-dense gap-6 ${className}`}
    >
      {projects.map((raw) => {
        const project = normalizeProjectItem(raw, { t, commitDates });
        const displayMode = resolveDisplayMode(project);

        if (displayMode === "bento-featured") {
          const isInverted = featuredCounter % 2 === 1;
          featuredCounter += 1;

          return (
            <WideBentoCard
              key={project.id}
              project={project}
              aspectRatio={aspectRatio}
              isInverted={isInverted}
              isDarkMode={isDarkMode}
              isLoadingDates={isLoadingDates}
              lang={lang}
              t={t}
              colSpanClass="md:col-span-2"
            />
          );
        }

        return (
          <HybridCompactCard
            key={project.id}
            project={project}
            aspectRatio={aspectRatio}
            displayMode={displayMode}
            lang={lang}
            t={t}
          />
        );
      })}
    </div>
  );
};

export default HybridCombinedGrid;
