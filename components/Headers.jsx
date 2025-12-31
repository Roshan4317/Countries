import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function header() {
  const [isDark, setisDark] = useContext(ThemeContext)
;

  // if (isDark) {
  //   document.body.classList.add("dark");
  // } else{
  //   document.body.classList.remove("dark");
  // }

  return (
    <header className={`header-container ${isDark?'dark':''}`}>
      <div className="header-content">
        <h2 className="title">
          <a href="/">Where in the world?</a>
        </h2>
        <p
          className="theme-changer"
          onClick={() => {
            setisDark(!isDark);
            localStorage.setItem("isDarkMode", !isDark);
          }}
        >
          <i className={`fa-regular fa-${isDark ? "sun" : "moon"}`}></i>
          &nbsp;&nbsp;{isDark ? "Light" : "Dark"} Mode
        </p>
      </div>
    </header>
  );
}
``;
