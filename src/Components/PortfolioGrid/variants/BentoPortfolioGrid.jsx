import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import { useTheme } from "../../../context/ThemeContext";
import ProjectMetaLine from "../../ProjectMetaLine";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { ProjectMediaFrame } from "../ProjectMedia";

/**
 * Featured Wide Bento Card (`featured === true`, spans 2 columns on desktop).
 * Uses a 50/50 horizontal split so the thumbnail maintains the exact same
 * aspect ratio as standard 1-column cards. Alternates layout direction and
 * dark contrast surface on every second featured card for visual rhythm.
 */
export const WideBentoCard = ({
  project,
  aspectRatio,
  isInverted = false,
  isDarkMode,
  isLoadingDates = false,
  lang,
  t,
  colSpanClass = "lg:col-span-2",
}) => {
  const ArrowIcon = lang === "Fa" ? ArrowLeft : ArrowRight;
  const hasMetrics = Array.isArray(project.metrics) && project.metrics.length > 0;

  return (
    <CardLink
      href={project.href}
      cardId={`project-card-${project.id}`}
      ariaLabel={project.title}
      className={`block h-full ${colSpanClass} rounded-[2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
    >
      <article
        className={`group h-full rounded-[2rem] border p-5 sm:p-6 flex flex-col items-center gap-6 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-md cursor-pointer ${
          isInverted ? "sm:flex-row-reverse" : "sm:flex-row"
        } ${
          isInverted
            ? "bg-gray-900 dark:bg-gray-900/95 border-gray-800 dark:border-blue-500/25 text-white hover:border-gray-700"
            : "bg-card border-border text-foreground hover:border-border-strong"
        }`}
      >
        <ProjectMediaFrame
          aspectRatio={aspectRatio}
          imageUrl={project.imageUrl}
          imageAlt={project.imageAlt}
          wrapperClassName="sm:w-1/2 shrink-0 rounded-2xl bg-muted relative"
          imageClassName="transition-transform duration-700 group-hover:scale-105"
        >
          <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/60 text-white backdrop-blur-md">
            {t("Featured")}
          </span>
        </ProjectMediaFrame>

        <div className="flex flex-col justify-between self-stretch w-full sm:w-1/2 py-1 min-w-0">
          <div>
            {project.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                      isInverted
                        ? "bg-gray-800/80 text-gray-200 border-gray-700"
                        : "bg-muted text-muted-foreground border-border/60"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <h3
              className={`text-xl sm:text-2xl font-semibold transition-colors ${
                lang === "En" ? "tracking-tight" : ""
              } ${
                isInverted
                  ? "text-white group-hover:text-blue-400"
                  : "text-foreground group-hover:text-primary"
              }`}
            >
              {project.title}
            </h3>

            {(project.description || project.subtitle) && (
              <p
                className={`text-sm leading-relaxed mt-2 line-clamp-3 ${
                  isInverted ? "text-gray-300" : "text-muted-foreground"
                }`}
              >
                {project.description || project.subtitle}
              </p>
            )}
          </div>

          <div
            className={`mt-6 pt-4 border-t flex items-center justify-between gap-4 ${
              isInverted ? "border-gray-800" : "border-border/80"
            }`}
          >
            <div className="min-w-0">
              {hasMetrics ? (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <div className="text-sm font-semibold font-mono">
                        {metric.value}
                      </div>
                      <div
                        className={`text-[11px] ${
                          isInverted ? "text-gray-400" : "text-muted-foreground"
                        }`}
                      >
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="[&>div]:mb-0">
                  <ProjectMetaLine
                    project={project.rawProject}
                    commitDate={project.commitDate}
                    isLoading={isLoadingDates}
                    variant="card"
                    isDarkMode={isInverted ? true : isDarkMode}
                  />
                  {!project.rawProject?.status && project.category && (
                    <span
                      className={`text-xs font-mono ${
                        isInverted ? "text-gray-400" : "text-muted-foreground"
                      }`}
                    >
                      {project.category}
                    </span>
                  )}
                </div>
              )}
            </div>

            <span
              aria-hidden="true"
              className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary ${
                isInverted
                  ? "border-gray-700 text-white"
                  : "border-border text-foreground"
              }`}
            >
              <ArrowIcon
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </article>
    </CardLink>
  );
};

/**
 * Standard Compact Bento Card (`featured === false`, spans 1 column on desktop).
 */
const StandardBentoCard = ({ project, aspectRatio, index }) => {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <CardLink
      href={project.href}
      cardId={`project-card-${project.id}`}
      ariaLabel={project.title}
      className="block h-full lg:col-span-1 rounded-[2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article className="group h-full rounded-[2rem] bg-card border border-border p-5 flex flex-col justify-between hover:shadow-xl hover:shadow-blue-500/10 hover:border-border-strong backdrop-blur-md transition-all duration-300 cursor-pointer">
        <ProjectMediaFrame
          aspectRatio={aspectRatio}
          imageUrl={project.imageUrl}
          imageAlt={project.imageAlt}
          wrapperClassName="rounded-2xl bg-muted relative"
          imageClassName="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="mt-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-muted-foreground shrink-0">
              {indexLabel}
            </span>
          </div>

          {project.subtitle && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
              {project.subtitle}
            </p>
          )}
        </div>
      </article>
    </CardLink>
  );
};

/**
 * Variant 05: Modern Bento Box Grid (Asymmetric Cards, Uniform Media Ratios)
 * Highlights `featured: true` case studies across 2 desktop columns while
 * keeping standard projects at 1 column, without breaking media aspect ratios.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const BentoPortfolioGrid = ({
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
      className={`grid grid-cols-1 lg:grid-cols-3 lg:grid-flow-dense gap-6 ${className}`}
    >
      {projects.map((raw, index) => {
        const project = normalizeProjectItem(raw, { t, commitDates });

        if (project.featured) {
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
            />
          );
        }

        return (
          <StandardBentoCard
            key={project.id}
            project={project}
            aspectRatio={aspectRatio}
            index={index}
          />
        );
      })}
    </div>
  );
};

export default BentoPortfolioGrid;
