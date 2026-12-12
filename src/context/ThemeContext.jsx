import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext();

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    /* ignore */
  }
  return 'light';
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, toggleDarkMode] = useState(getInitialTheme)

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', isDarkMode);
  }, [isDarkMode])

  return (
    <ThemeContext.Provider
      value={{ isDarkMode: isDarkMode === 'dark', toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext);