import { createContext, useContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(savedTheme);
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const [isFlashing, setIsFlashing] = useState(false);

  const toggleTheme = () => {
    setIsFlashing(true);
    setTimeout(() => {
      const newTheme = theme === "dark" ? "light" : "dark";
      setTheme(newTheme);
      localStorage.setItem("theme", newTheme);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(newTheme);
    }, 150); // half-way through the flash

    setTimeout(() => setIsFlashing(false), 600);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {isFlashing && (
        <div
          className="fixed inset-0 z-[9999] pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: theme === "dark" ? "#ffffff" : "#000000",
            animation: "flash 0.6s ease-in-out",
          }}
        />
      )}
      <style>{`
        @keyframes flash {
          0% { opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);