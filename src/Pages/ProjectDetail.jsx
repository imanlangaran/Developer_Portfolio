// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LangContext";
import { PROJECTS } from "../utils/data";
import { containerVariants, itemVariants } from "../utils/helper";
import useProjectReadme from "../hooks/useProjectReadme";
import {
  resolveProjectDate,
  useProjectDates,
} from "../hooks/useProjectDates";

import NotFound from "./NotFound";
import ScrollToTopButton from "../Components/ScrollToTopButton";
import CtaButton from "../Components/Button/CtaButton";
import TopBar from "../Components/Page/ProjectDetail/TopBar";
import Hero from "../Components/Page/ProjectDetail/Hero";
import Actions from "../Components/Page/ProjectDetail/Actions";
import Description from "../Components/Page/ProjectDetail/Description";
import TechStack from "../Components/Page/ProjectDetail/TechStack";
import ReadmeSkeleton from "../Components/Page/ProjectDetail/ReadmeSkeleton";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode } = useTheme();
  const { lang } = useLang();
  const modalContentRef = useRef(null);
  const modalContainerRef = useRef(null);
  const { t, i18n } = useTranslation(["projects", "common"]);

  // --------------------------------------------------
  // PROJECT
  // --------------------------------------------------
  const project = PROJECTS.find((p) => p.id === parseInt(id));

  // --------------------------------------------------
  // NAVIGATION DATA
  // --------------------------------------------------
  const navigationData = useMemo(
    () => ({
      to: location.state?.from || "/",
      options: {
        state: {
          scrollTo: location.state?.section || "work",
          restoreCardId:
            location.state?.cardId ||
            (project ? `project-card-${project.id}` : undefined),
        },
      },
    }),
    [location.state, project],
  );

  // --------------------------------------------------
  // README
  // --------------------------------------------------
  const {
    readmeHtml,
    isLoading: isLoadingReadme,
    error: readmeError,
    refetch: refetchReadme,
  } = useProjectReadme(project, i18n.language);

  // --------------------------------------------------
  // COMMIT DATE (shared cache with the projects grid)
  // --------------------------------------------------
  const {
    dates: commitDates,
    isLoading: isLoadingCommitDates,
  } = useProjectDates();
  const commitDate = project ? resolveProjectDate(project, commitDates) : null;

  const hasReadme = Boolean(
    project &&
      (project.type === "private"
        ? project.readme || project.slug
        : project.githubUrl),
  );

  // --------------------------------------------------
  // HANDLERS
  // --------------------------------------------------
  const handleClose = useCallback(() => {
    navigate(navigationData.to, navigationData.options);
  }, [navigate, navigationData]);

  // --------------------------------------------------
  // LOCK BODY SCROLL
  // --------------------------------------------------
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // --------------------------------------------------
  // ESC CLOSE
  // --------------------------------------------------
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose]);

  // --------------------------------------------------
  // FOCUS TRAP AND INITIAL FOCUS
  // --------------------------------------------------
  // ponytail: querySelectorAll handles standard interactive tags; upgrade to focus-trap library if shadow DOM / portals are introduced.
  useEffect(() => {
    const container = modalContainerRef.current;
    if (!container) return;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusables = Array.from(
      container.querySelectorAll(focusableSelector),
    );
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (e) => {
      if (e.key !== "Tab") return;

      const visibleFocusables = Array.from(
        container.querySelectorAll(focusableSelector),
      ).filter((el) => el.offsetParent !== null);
      if (visibleFocusables.length === 0) return;

      const first = visibleFocusables[0];
      const last = visibleFocusables[visibleFocusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    container.addEventListener("keydown", handleKeyDown);
    return () => {
      container.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // --------------------------------------------------
  // SCROLL PROGRESS
  // --------------------------------------------------
  const { scrollYProgress } = useScroll({
    container: modalContentRef,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  // --------------------------------------------------
  // DYNAMIC SEO META TAGS
  // --------------------------------------------------
  useEffect(() => {
    if (!project) return;

    const projectTitle = t(project.title);
    const projectDescription = t(project.description);
    const pageTitle = `${projectTitle} | Iman Langaran Portfolio`;
    const pageDescription = `${projectDescription}. Built with ${project.tags?.join(", ")}. View the source code on GitHub and live demo.`;

    // Keep staging canonical URLs pointed at the public portfolio.
    const projectUrl = `https://imanlangaran.github.io/Developer_Portfolio/project/${id}`;

    // Snapshot the current values first so the cleanup below can put the site
    // defaults (from index.html) back when this page unmounts.
    const previousTitle = document.title;
    const restoreFns = [];

    // Update a <meta>/<link> tag, remembering what it held beforehand. A tag
    // that did not exist yet is remembered for removal instead.
    const updateTag = ({ selector, tag, attributes, property, value }) => {
      let element = document.querySelector(selector);

      if (element) {
        const previousValue = element[property];
        restoreFns.push(() => {
          element[property] = previousValue;
        });
      } else {
        element = document.createElement(tag);
        Object.entries(attributes).forEach(([name, attrValue]) => {
          element.setAttribute(name, attrValue);
        });
        document.head.appendChild(element);
        restoreFns.push(() => element.remove());
      }

      element[property] = value;
    };

    // Update document title
    document.title = pageTitle;

    // Update meta description
    updateTag({
      selector: 'meta[name="description"]',
      tag: "meta",
      attributes: { name: "description" },
      property: "content",
      value: pageDescription,
    });

    // Update Open Graph tags
    updateTag({
      selector: 'meta[property="og:title"]',
      tag: "meta",
      attributes: { property: "og:title" },
      property: "content",
      value: pageTitle,
    });

    updateTag({
      selector: 'meta[property="og:description"]',
      tag: "meta",
      attributes: { property: "og:description" },
      property: "content",
      value: pageDescription,
    });

    updateTag({
      selector: 'meta[property="og:url"]',
      tag: "meta",
      attributes: { property: "og:url" },
      property: "content",
      value: projectUrl,
    });

    if (project.image) {
      updateTag({
        selector: 'meta[property="og:image"]',
        tag: "meta",
        attributes: { property: "og:image" },
        property: "content",
        value: project.image,
      });
    }

    // Update canonical URL
    updateTag({
      selector: 'link[rel="canonical"]',
      tag: "link",
      attributes: { rel: "canonical" },
      property: "href",
      value: projectUrl,
    });

    // Undo everything above on unmount, otherwise the tab title and SEO tags
    // keep pointing at the project page after it is closed.
    return () => {
      document.title = previousTitle;
      restoreFns.forEach((restore) => restore());
    };
  }, [project, id, i18n, t]);

  // --------------------------------------------------
  // NOT FOUND
  // --------------------------------------------------
  if (!project) {
    return <NotFound />;
  }

  return (
    <motion.div
      className="fixed inset-0 z-9999 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={handleClose}
    >
      {/* PROGRESS BAR */}
      <motion.div
        className={`fixed top-0 left-0 right-0 h-0.5 origin-left z-10000 ${
          isDarkMode ? "bg-blue-400" : "bg-blue-600"
        }`}
        style={{ scaleX }}
      />

      {/* MODAL CONTAINER */}
      <motion.div
        ref={modalContainerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        layoutId={`project-card-${project.id}`}
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: 20,
          scale: 0.96,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full h-full md:h-[85vh] md:max-w-6xl rounded-2xl overflow-hidden border shadow-2xl ${
          isDarkMode
            ? "bg-gray-900 border-gray-800 shadow-blue-500/10"
            : "bg-white border-gray-200 shadow-blue-500/10"
        }`}
      >
        {/* AMBIENT GLOW */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className={`absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-5 ${
              isDarkMode ? "bg-blue-500" : "bg-blue-400"
            }`}
          />
          <div
            className={`absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-3xl opacity-5 ${
              isDarkMode ? "bg-purple-500" : "bg-purple-400"
            }`}
          />
        </div>

        {/* FLOATING CONTROLS */}
        <TopBar isDarkMode={isDarkMode} handleClose={handleClose} />

        {/* SCROLLABLE CONTENT */}
        <div
          ref={modalContentRef}
          className={`h-full overflow-y-auto overscroll-contain scroll-smooth scrollbar-thin scrollbar-thumb-blue-500 ${
            isDarkMode ? "scrollbar-track-gray-950" : "scrollbar-track-gray-200"
          }`}
        >
          {/* HERO */}
          <Hero
            id={project.id}
            project={project}
            image={project.image}
            title={t(project.title)}
            subtitle={t(project.subtitle)}
            commitDate={commitDate}
            isLoadingCommitDate={isLoadingCommitDates}
            isDarkMode={isDarkMode}
          />

          {/* CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto px-5 md:px-10 py-10 relative z-10"
          >
            {/* ACTIONS */}
            {((project.type !== "private" && project.githubUrl) || project.liveUrl) && (
              <Actions
                githubUrl={project.type === "private" ? null : project.githubUrl}
                liveUrl={project.liveUrl}
                type={project.type}
                isDarkMode={isDarkMode}
              />
            )}

            {/* DESCRIPTION */}
            <Description
              description={t(project.description)}
              isDarkMode={isDarkMode}
            />

            {/* TECH STACK */}
            {(project.tags?.length > 0 || project.category) && (
              <TechStack
                techStack={project.tags || []}
                category={project.category}
                isDarkMode={isDarkMode}
              />
            )}

            {/* README */}
            {hasReadme && (
              <motion.div variants={itemVariants} className="mt-14">
                <h3
                  className={`text-xl font-medium mb-6 ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {t("README")}
                </h3>

                {isLoadingReadme ? (
                  <div role="status" aria-live="polite">
                    <span className="sr-only">{t("Loading README...")}</span>
                    <ReadmeSkeleton isDarkMode={isDarkMode} />
                  </div>
                ) : readmeError ? (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className={`flex flex-col items-center justify-center p-8 md:p-12 text-center rounded-2xl border transition-colors ${
                      isDarkMode
                        ? "border-gray-800 bg-gray-900/40 text-gray-300"
                        : "border-gray-200 bg-gray-50/50 text-gray-700"
                    }`}
                  >
                    <AlertCircle
                      size={36}
                      className={`mb-4 ${
                        isDarkMode ? "text-gray-500" : "text-gray-400"
                      }`}
                    />
                    <h4
                      className={`text-lg font-medium mb-2 ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {t("README not available")}
                    </h4>
                    <p
                      className={`text-sm max-w-md ${
                        readmeError.kind !== "not-found" ? "mb-6 " : ""
                      }${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                      {readmeError.kind === "not-found"
                        ? t("README missing")
                        : t("Couldn't load the README. Please try again.")}
                    </p>
                    {readmeError.kind !== "not-found" && (
                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={refetchReadme}
                        className={`inline-flex items-center gap-2 px-6 md:px-8 py-3 rounded-full border text-sm font-medium transition-all duration-300 cursor-pointer ${
                          lang === "En" ? "tracking-wider uppercase" : ""
                        } ${
                          isDarkMode
                            ? "border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white"
                            : "border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900"
                        }`}
                      >
                        <RefreshCw size={16} />
                        <span>{t("Retry")}</span>
                      </motion.button>
                    )}
                  </div>
                ) : (
                  <div
                    key={isDarkMode ? "dark" : "light"}
                    className={`markdown-body ${
                      isDarkMode
                        ? "markdown-body-dark text-gray-300"
                        : "markdown-body-light text-gray-700"
                    }`}
                    style={{
                      backgroundColor: "transparent",
                      // Explicit inline color is required: main.jsx imports
                      // github-markdown-light.css followed by github-markdown-dark.css,
                      // so the dark theme base rule (.markdown-body { color: #f0f6fc })
                      // always wins the cascade and would render white text in light mode.
                      color: isDarkMode ? "#d1d5db" : "#374151",
                    }}
                    dangerouslySetInnerHTML={{ __html: readmeHtml }}
                  />
                )}
              </motion.div>
            )}

            {/* CTA SECTION */}
            <motion.div
              variants={itemVariants}
              className={`mt-20 pt-12 pb-28 md:pb-32 border-t flex flex-col items-center text-center ${
                isDarkMode ? "border-gray-800" : "border-gray-200"
              }`}
            >
              <h3
                className={`text-2xl md:text-3xl font-light mb-6 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                } ${lang === "En" ? "tracking-wider" : ""}`}
              >
                {t("Have a similar project in mind?")}
              </h3>

              <CtaButton
                size="heroMobile"
                onClick={() =>
                  navigate("/", { state: { scrollTo: "contact" } })
                }
              >
                <span>{t("Get In Touch")}</span>
                {lang === "Fa" ? (
                  <ArrowLeft size={16} aria-hidden="true" />
                ) : (
                  <ArrowRight size={16} aria-hidden="true" />
                )}
              </CtaButton>
            </motion.div>
          </motion.div>
        </div>

        {/* FLOATING SCROLL-TO-TOP BUTTON (anchored to the modal, watches the
            scrollable content div above) */}
        <ScrollToTopButton containerRef={modalContentRef} variant="absolute" />
      </motion.div>
    </motion.div>
  );
}
