import { useMemo, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  containerVariants,
  getChangeLangDuration,
  itemVariants,
} from "../../utils/helper";
import { PROJECTS } from "../../utils/data";
import {
  resolveProjectDate,
  useProjectDates,
} from "../../hooks/useProjectDates";
import { PortfolioGrid } from "../PortfolioGrid";
import { useTranslation } from "react-i18next";
import { useLang } from "../../context/LangContext";

// Portfolio grid layout variant and uniform media aspect ratio configuration.
// Possible `DEFAULT_PORTFOLIO_VARIANT` values:
// - "minimal"      : Variant 01 — Borderless minimalist gallery grid (3 cols)
// - "framed"       : Variant 02 — Inset framed case study cards with tags & footer CTA (3 cols)
// - "overlay"      : Variant 03 — Full-bleed geometric tiles with frosted caption dock (4 cols)
// - "device-stage" : Variant 04 — Contained uncropped object-contain mockup stage (3 cols)
// - "bento"        : Variant 05 — Asymmetric 2-col featured / 1-col standard bento grid (3 cols)
// - "hybrid"       : Variant 06 — Polymorphic card dispatcher driven by `project.displayMode` (3 cols)
const DEFAULT_PORTFOLIO_VARIANT = "hybrid"; // "minimal" | "framed" | "overlay" | "device-stage" | "bento" | "hybrid"

// Possible `DEFAULT_ASPECT_RATIO` values:
// - "aspect-square"  : 1:1 square (default)
// - "aspect-[4/3]"   : 4:3 landscape
// - "aspect-[16/10]" : 16:10 widescreen
const DEFAULT_ASPECT_RATIO = "aspect-square"; // "aspect-square" | "aspect-[4/3]" | "aspect-[16/10]"

const ProjectsSection = ({
  variant = DEFAULT_PORTFOLIO_VARIANT,
  aspectRatio = DEFAULT_ASPECT_RATIO,
}) => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useTranslation('projects');
  const { lang } = useLang();
  const {
    dates: commitDates,
    isLoading: isLoadingDates,
  } = useProjectDates();

  // Latest → oldest by last commit; projects without any known date sink to the bottom.
  const sortedProjects = useMemo(
    () =>
      [...PROJECTS].sort((a, b) => {
        const dateA = resolveProjectDate(a, commitDates);
        const dateB = resolveProjectDate(b, commitDates);
        if (!dateA && !dateB) return 0;
        if (!dateA) return 1;
        if (!dateB) return -1;
        return new Date(dateB) - new Date(dateA);
      }),
    [commitDates]
  );

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
      ref={sectionRef}
    >
      <AnimatePresence mode="wait">
        <motion.section
          id="work"
          className={`py-24 px-6 ${
            isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
          } 
        relative overflow-hidden `}
          key={lang}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{
            duration: getChangeLangDuration("s"),
            ease: "easeInOut",
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div
              className={`absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-blue-500" : "bg-blue-400"
              }`}
            />
            <div
              className={`absolute bottom-20 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-purple-500" : "bg-purple-400"
              }`}
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="text-center mb-20"
            >
              <motion.div
                variants={itemVariants}
                className={`text-sm uppercase ${
                  lang === "En" ? "tracking-widest" : ""
                } ${isDarkMode ? "text-gray-500" : "text-gray-600"} mb-4`}
              >
                {t("Featured Work")}
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-5xl font-light mb-6"
              >
                {/* should swap when persian */}
                {lang === "En" && t("Recent")}
                <span className="text-blue-500 font-medium">
                  {" "}
                  {t("Projects")}{" "}
                </span>
                {lang !== "En" && t("Recent")}
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className={`text-lg ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                } max-w-2xl mx-auto font-light`}
              >
                {/* A collection of projects that showcase my experiense in building modern web application and solving complex problems. */}
                {t("project subtitle")}
              </motion.p>
            </motion.div>

            <PortfolioGrid
              projects={sortedProjects}
              variant={variant}
              aspectRatio={aspectRatio}
              commitDates={commitDates}
              isLoadingDates={isLoadingDates}
            />
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
};

export default ProjectsSection;
