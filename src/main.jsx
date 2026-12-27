import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// import "github-markdown-css/github-markdown.css";
import "github-markdown-css/github-markdown-light.css";
import "github-markdown-css/github-markdown-dark.css";
import "./index.css";

import { ThemeProvider } from "./context/ThemeContext.jsx";
import { LangProvider } from "./context/LangContext.jsx";

import AnimatedRoutes from "./AnimatedRoutes.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <ThemeProvider>
      <LangProvider>
        <StrictMode>
          <AnimatedRoutes />
        </StrictMode>
      </LangProvider>
    </ThemeProvider>
  </BrowserRouter>,
);
