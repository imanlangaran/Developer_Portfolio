import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";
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
import { formatNumber } from "../../utils/formatRelativeTime";
import ProjectCard from "../ProjectCard";
import { useTranslation } from "react-i18next";
import { useLang } from "../../context/LangContext";

const INITIAL_VISIBLE_COUNT = 4;

const ProjectsSection = () => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const extraContainerRef = useRef(null);
  const anchorTimerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t, i18n } = useTranslation('projects');
  const { lang } = useLang();
  const [showAll, setShowAll] = useState(false);
  const {
    dates: commitDates,
    isLoading: isLoadingDates,
  } = useProjectDates();

  // Curate for non-technical visitors: projects with real screenshots first,
  // then featured projects, then newest → oldest by last commit date.
  const sortedProjects = useMemo(
    () =>
      [...PROJECTS].sort((a, b) => {
        const hasImageA = Boolean(a.image);
        const hasImageB = Boolean(b.image);
        if (hasImageA !== hasImageB) return hasImageA ? -1 : 1;

        const featuredA = Boolean(a.featured);
        const featuredB = Boolean(b.featured);
        if (featuredA !== featuredB) return featuredA ? -1 : 1;

        const dateA = resolveProjectDate(a, commitDates);
        const dateB = resolveProjectDate(b, commitDates);
        if (!dateA && !dateB) return 0;
        if (!dateA) return 1;
        if (!dateB) return -1;
        return new Date(dateB) - new Date(dateA);
      }),
    [commitDates]
  );

  const initialProjects = sortedProjects.slice(0, INITIAL_VISIBLE_COUNT);
  const extraProjects = sortedProjects.slice(INITIAL_VISIBLE_COUNT);
  const hasMoreProjects = extraProjects.length > 0;

  useEffect(() => {
    return () => {
      if (anchorTimerRef.current) clearTimeout(anchorTimerRef.current);
      document.documentElement.style.overflowAnchor = "";
    };
  }, []);

  const disableScrollAnchoringTemporarily = () => {
    document.documentElement.style.overflowAnchor = "none";
    if (anchorTimerRef.current) clearTimeout(anchorTimerRef.current);
    anchorTimerRef.current = setTimeout(() => {
      document.documentElement.style.overflowAnchor = "";
      anchorTimerRef.current = null;
    }, 650);
  };

  const handleToggleShowAll = () => {
    disableScrollAnchoringTemporarily();

    if (showAll) {
      const sectionEl = sectionRef.current;
      const extraHeight = extraContainerRef.current?.offsetHeight || 0;
      setShowAll(false);

      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const collapsedBottom = rect.bottom + window.scrollY - extraHeight;
        const targetY = Math.max(sectionTop, collapsedBottom - window.innerHeight);
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    } else {
      setShowAll(true);
    }
  };

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
      ref={sectionRef}
      style={{ overflowAnchor: "none" }}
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

            <div id="projects-grid">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {initialProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    commitDate={resolveProjectDate(project, commitDates)}
                    isLoadingCommitDate={isLoadingDates}
                    isDarkMode={isDarkMode}
                    isBigger={index % 4 === 0 || index % 4 === 3}
                    staggerIndex={index % 2}
                  />
                ))}
              </div>

              {hasMoreProjects && (
                <div
                  ref={extraContainerRef}
                  aria-hidden={!showAll}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    showAll
                      ? "grid-rows-[1fr] opacity-100 visible"
                      : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden -mx-2 px-2">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 pt-6 pb-3">
                      {extraProjects.map((project, index) => {
                        const globalIndex = index + INITIAL_VISIBLE_COUNT;
                        return (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            commitDate={resolveProjectDate(project, commitDates)}
                            isLoadingCommitDate={isLoadingDates}
                            isDarkMode={isDarkMode}
                            isBigger={
                              globalIndex % 4 === 0 || globalIndex % 4 === 3
                            }
                            staggerIndex={index % 2}
                            animateState={showAll ? "visible" : "hidden"}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {hasMoreProjects && (
              <div className="mt-12 flex justify-center">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  aria-expanded={showAll}
                  aria-controls="projects-grid"
                  onClick={handleToggleShowAll}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDarkMode
                      ? "bg-gray-900/80 border-gray-700 text-gray-200 hover:border-blue-500/60 hover:text-white"
                      : "bg-white border-gray-300 text-gray-800 hover:border-blue-500/60 hover:text-gray-900 shadow-sm"
                  }`}
                >
                  <span>
                    {showAll
                      ? t("Show Fewer Projects")
                      : t("Show All Projects", {
                          count: formatNumber(
                            sortedProjects.length,
                            i18n.language
                          ),
                        })}
                  </span>
                  <motion.span
                    animate={{ rotate: showAll ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="inline-flex"
                  >
                    <ChevronDown size={16} aria-hidden="true" />
                  </motion.span>
                </motion.button>
              </div>
            )}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
};

export default ProjectsSection;
