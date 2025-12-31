const { createContext, useState } = require("react");

export const ThemeContext = createContext(); // it returns an object which has provider inside. provider keeps the passed value.

export function ThemeProvider({ children }) {
  const [isDark, setisDark] = useState(
    JSON.parse(localStorage.getItem("isDarkMode"))
  );

  return (
    <ThemeContext.Provider value={[isDark, setisDark]}>
      {children}
    </ThemeContext.Provider>
  );
}
