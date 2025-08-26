// This file will hold our theme logic

import React, { createContext, useContext, useState } from 'react';

// Step 1: Create the context
const ThemeContext = createContext();

// Step 2: Create the provider
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // start with light mode

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* This will change class based on theme */}
      <div className={theme === "light" ? "light-mode" : "dark-mode"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// Step 3: Create a custom hook so it's easy to use
export const useTheme = () => useContext(ThemeContext);
