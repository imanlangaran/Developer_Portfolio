import { useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useLang } from "../../context/LangContext";
import { useTranslation } from "react-i18next";
import { WORK_EXPERIENCE } from "../../utils/data";
import {
  containerVariants,
  getChangeLangDuration,
  itemVariants,
} from "../../utils/helper";

const ExperienceSection = () => {
  const { isDarkMode } = useTheme();
  const { lang } = useLang();
  const { t } = useTranslation("experience");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div
      className={`transition-all duration-500 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
      ref={sectionRef}
    >
      <AnimatePresence mode="wait">
        <motion.section
          id="experience"
          className={`py-24 px-6 ${
            isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
          } relative overflow-hidden`}
          key={lang}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{
            duration: getChangeLangDuration("s"),
            ease: "easeInOut",
          }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className={`absolute top-24 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-blue-500" : "bg-blue-400"
              }`}
            />
            <div
              className={`absolute bottom-24 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-purple-500" : "bg-purple-400"
              }`}
            />
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="text-center mb-16"
            >
              <motion.div
                variants={itemVariants}
                className={`text-sm uppercase ${
                  lang === "En" ? "tracking-widest" : ""
                } ${isDarkMode ? "text-gray-500" : "text-gray-600"} mb-4`}
              >
                {t("Career History")}
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-5xl font-light mb-6"
              >
                {t("Work")}
                <span className="text-blue-500 font-medium">
                  {" "}
                  {t("Experience")}
                </span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className={`text-lg ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                } max-w-2xl mx-auto font-light`}
              >
                {t("experience subtitle")}
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="relative"
            >
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute start-7 top-6 bottom-6 w-px ${
                  isDarkMode ? "bg-gray-800" : "bg-gray-200"
                }`}
              />

              <div className="space-y-8">
                {WORK_EXPERIENCE.map((role) => {
                  const Icon = role.icon;
                  return (
                    <motion.article
                      key={role.id}
                      variants={itemVariants}
                      whileHover={{ y: -2 }}
                      className="relative flex items-start gap-5 sm:gap-6 group"
                    >
                      <div
                        className={`hidden sm:flex relative z-10 shrink-0 w-14 h-14 rounded-2xl ${role.color} items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={22} className="text-white" aria-hidden="true" />
                      </div>

                      <div
                        className={`flex-grow p-6 sm:p-8 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                          isDarkMode
                            ? "bg-gray-800/50 border-gray-700 group-hover:border-gray-600 group-hover:bg-gray-800/70"
                            : "bg-gray-50/80 border-gray-200 group-hover:border-gray-300 group-hover:bg-white shadow-sm"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl font-medium">
                              {t(role.titleKey)}
                            </h3>
                            {role.current && (
                              <span
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full ${
                                  isDarkMode
                                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                }`}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                                  aria-hidden="true"
                                />
                                {t("Current")}
                              </span>
                            )}
                          </div>

                          <span
                            className={`text-xs sm:text-sm px-3 py-1 rounded-full font-medium ${
                              isDarkMode
                                ? "bg-gray-700/80 text-gray-200"
                                : "bg-white text-gray-700 border border-gray-200"
                            }`}
                          >
                            {t(role.periodKey)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span
                            className={`text-sm font-medium ${
                              isDarkMode ? "text-blue-400" : "text-blue-600"
                            }`}
                          >
                            {t(role.companyKey)}
                          </span>
                          <span
                            aria-hidden="true"
                            className={
                              isDarkMode ? "text-gray-600" : "text-gray-400"
                            }
                          >
                            ·
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              isDarkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                          >
                            {t(role.typeKey)}
                          </span>
                        </div>

                        <p
                          className={`text-sm sm:text-base leading-relaxed mb-4 ${
                            isDarkMode ? "text-gray-300" : "text-gray-600"
                          }`}
                        >
                          {t(role.summaryKey)}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {role.highlights.map((tagKey) => (
                            <span
                              key={tagKey}
                              className={`text-xs px-3 py-1 rounded-full ${
                                isDarkMode
                                  ? "bg-gray-900/70 text-gray-300 border border-gray-700/60"
                                  : "bg-white text-gray-700 border border-gray-200"
                              }`}
                            >
                              {t(tagKey)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
};

export default ExperienceSection;
