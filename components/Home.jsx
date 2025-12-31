import { useState } from "react";
import CountriesList from "./CountriesList";
import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import "/App.css";
import { useThemeContext } from "../Hooks/useThemeContext";

export default function Home() {
  const [query, setQuery] = useState("");


  // (useWindowSize())

const [isDark , setisDark] =   useThemeContext()

  return (
    <main className={`${isDark ? "dark" : ""}`}>
      {/* <h1 style={{ textAlign: "center" }}>
        {window.innerWidth} X {window.innerHeight}
      </h1> */}
      <div className="search-filter-container">
        <SearchBar setQuery={setQuery} />
        <SelectMenu  setQuery={setQuery}  />
      </div>
      <CountriesList query={query} />
    </main>
  );
}
