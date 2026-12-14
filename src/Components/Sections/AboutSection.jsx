import React, { useRef } from "react";
import {
  // eslint-disable-next-line no-unused-vars
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import {
  containerVariants,
  getChangeLangDuration,
  itemVariants,
} from "../../utils/helper";
import { PASSIONS } from "../../utils/data";
import { useTranslation } from "react-i18next";
import { useLang } from "../../context/LangContext";

const AboutSection = () => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useTranslation('about');
  const { lang } = useLang();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, 50]);

  return (
    <div
      className={`transition-all duration-500 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
      ref={sectionRef}
    >
      <AnimatePresence mode="wait">
        <motion.section
          id="about"
          className={`py-24 px-6 ${
            isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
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
          <motion.div
            style={{ y }}
            className="absolute inset-0 overflow-hidden"
          >
            <div
              className={`absolute top-40 right-1/3 w-80 h-80 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-blue-500" : "bg-blue-400"
              }`}
            />
            <div
              className={`absolute bottom-20 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-5 ${
                isDarkMode ? "bg-purple-500" : "bg-purple-400"
              }`}
            />
          </motion.div>

          <div className="max-w-6xl mx-auto relative z-10">
            {/* section header */}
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
                {t("Get to Know Me")}
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-5xl font-light mb-6"
              >
                {t("About title")}
                <span className="text-blue-500 font-medium">
                  {" "}
                  {t("Me")}
                </span>
              </motion.h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* personal story */}
              <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={containerVariants}
                className="space-y-8"
              >
                <motion.div
                  variants={itemVariants}
                  className={`p-8 rounded-2xl border ${
                    isDarkMode
                      ? "bg-gray-900/60 border-gray-800 backdrop-blur-sm"
                      : "bg-white/80 border-gray-200 backdrop-blur-sm shadow-sm"
                  }`}
                >
                  <h3 className="text-2xl font-medium mb-6">
                    {t("My Mission")}
                  </h3>
                  <p
                    className={`text-lg leading-relaxed mb-6 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {t("about subtitle")}
                  </p>
                  <p
                    className={`text-base leading-relaxed ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {t("about subtitle2")}
                  </p>
                </motion.div>

                {/* digital signature */}
                <motion.div
                  variants={itemVariants}
                  className="text-center lg:text-start px-2"
                >
                  <div
                    className={`text-sm ${
                      isDarkMode ? "text-gray-500" : "text-gray-600"
                    } mb-1`}
                  >
                    {t("Crafted with passion by")}
                  </div>
                  <div className="text-lg font-medium text-blue-500">
                    {t("my name")}
                  </div>
                </motion.div>
              </motion.div>

              {/* what i love building */}
              <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={containerVariants}
                className="space-y-4"
              >
                <h3 className="text-2xl font-medium mb-6 text-center lg:text-start">
                  {t("What I Love Building")}
                </h3>
                <div className="grid gap-4">
                  {PASSIONS.map((passion) => (
                    <motion.div
                      key={passion.title}
                      variants={itemVariants}
                      whileHover={{ x: 4 }}
                      className={`flex items-center gap-4 p-5 rounded-xl border ${
                        isDarkMode
                          ? "bg-gray-900/50 border-gray-800 hover:border-gray-700 hover:bg-gray-900/80"
                          : "bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white shadow-sm"
                      } transition-all duration-300`}
                    >
                      <div
                        className={`p-3 rounded-lg shrink-0 ${
                          isDarkMode ? "bg-gray-800" : "bg-gray-100"
                        }`}
                      >
                        <passion.icon size={20} className="text-blue-500" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">
                          {t(passion.title)}
                        </h4>
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          {t(passion.description)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* call to action  */}
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="text-center mt-20"
            >
              <motion.div
                variants={itemVariants}
                className="flex flex-col items-center space-y-6"
              >
                <p
                  className={`text-lg ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {t("Ready to bring your ideas to life?")}
                </p>

                <motion.button
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-sm uppercase ${
                    lang === "En" ? "tracking-wider" : ""
                  } font-medium transition-all duration-300`}
                  onClick={() => {
                    const element = document.getElementById("contact");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {t("Let's Work Together")}
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
};

export default AboutSection;
