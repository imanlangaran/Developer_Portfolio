import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";

import App from "./App";
import NotFound from "./Pages/NotFound";
import ProjectDetail from "./Pages/ProjectDetail";
import { useEffect } from "react";

function RedirectHandler() {
  const navigate = useNavigate();

  useEffect(() => {
    const key = import.meta.env.BASE_URL + "redirect";
    const redirect = sessionStorage.getItem(key);

    if (redirect) {
      sessionStorage.removeItem(key);
      navigate(redirect, { replace: true });
    }
  }, [navigate]);

  return null;
}

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <RedirectHandler />
      
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<App />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  );
}
