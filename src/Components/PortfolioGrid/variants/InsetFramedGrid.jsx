// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLang } from "../../../context/LangContext";
import { useTheme } from "../../../context/ThemeContext";
import { formatNumber } from "../../../utils/formatRelativeTime";
import ProjectMetaLine from "../../ProjectMetaLine";
import CardLink from "../CardLink";
import { DEFAULT_ASPECT_RATIO } from "../constants";
import { normalizeProjectItem } from "../normalizeProject";
import { ProjectMediaFrame } from "../ProjectMedia";

const MAX_CARD_TAGS = 3;

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: (staggerIndex = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      delay: staggerIndex * 0.08,
      ease: "easeOut",
    },
  }),
};

/**
 * Variant 02: Inset Framed Case Study Card (2-column uniform aspect-ratio grid).
 * Combines uniform `16:10` inset media frames with non-technical summaries,
 * live status/commit metadata, capped tech pills, and an aligned footer CTA.
 *
 * @param {import("../constants").PortfolioGridProps} props
 */
const InsetFramedGrid = ({
  projects = [],
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  isLoadingDates = false,
  animateState,
  className = "",
}) => {
  const { t, i18n } = useTranslation("projects");
  const { lang } = useLang();
  const { isDarkMode } = useTheme();
  const ArrowIcon = lang === "Fa" ? ArrowLeft : ArrowRight;

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}
    >
      {projects.map((raw, index) => {
        const project = normalizeProjectItem(raw, { t, commitDates });
        const staggerIndex = index % 2;
        const visibleTags = project.tags.slice(0, MAX_CARD_TAGS);
        const overflowCount = project.tags.length - MAX_CARD_TAGS;

        return (
          <motion.div
            key={project.id}
            custom={staggerIndex}
            variants={cardVariants}
            initial="hidden"
            {...(animateState
              ? { animate: animateState }
              : { whileInView: "visible", viewport: { once: true, amount: 0.1 } })}
            whileHover={{
              y: -6,
              transition: { duration: 0.25, ease: "easeOut" },
            }}
            className="h-full"
          >
            <CardLink
              href={project.href}
              cardId={`project-card-${project.id}`}
              ariaLabel={`Project: ${project.title}`}
              className="block h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <article className="group flex flex-col h-full rounded-3xl bg-card border border-border p-4 sm:p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-border-strong backdrop-blur-md transition-all duration-300 cursor-pointer">
                <ProjectMediaFrame
                  aspectRatio={aspectRatio}
                  imageUrl={project.imageUrl}
                  imageAlt={project.imageAlt}
                  wrapperClassName="relative rounded-2xl bg-muted border border-border/50"
                  imageClassName="transition-transform duration-500 group-hover:scale-105"
                >
                  {project.featured && (
                    <div className="absolute top-3 start-3">
                      <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm">
                        {t("Featured")}
                      </span>
                    </div>
                  )}
                </ProjectMediaFrame>

                <div className="flex flex-col flex-1 pt-5 px-1">
                  <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-1.5">
                    {project.title}
                  </h3>

                  <ProjectMetaLine
                    project={project.rawProject}
                    commitDate={project.commitDate}
                    isLoading={isLoadingDates}
                    variant="card"
                    isDarkMode={isDarkMode}
                  />

                  <p className="text-sm leading-relaxed text-muted-foreground mt-1 line-clamp-3 flex-1">
                    {project.description || project.subtitle}
                  </p>

                  {visibleTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4">
                      {visibleTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border/60"
                        >
                          {tag}
                        </span>
                      ))}
                      {overflowCount > 0 && (
                        <span
                          dir="ltr"
                          title={project.tags.slice(MAX_CARD_TAGS).join(", ")}
                          className="text-xs px-3 py-1 rounded-full bg-muted/60 text-muted-foreground border border-border/50"
                        >
                          +{formatNumber(overflowCount, i18n.language)}
                        </span>
                      )}
                    </div>
                  )}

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
          </motion.div>
        );
      })}
    </div>
  );
};

export default InsetFramedGrid;
