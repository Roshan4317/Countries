import { useState } from "react";import Header from "./components/Headers";
import "/App.css";
import "./components/country.css";
import { Outlet } from "react-router-dom";
import style from "./components/country.css";
import {ThemeProvider } from "./contexts/ThemeContext";

export default function () {

  return (
    <ThemeProvider>
      <Header />
      <Outlet />
    </ThemeProvider>
  );
}
