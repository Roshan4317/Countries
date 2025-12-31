import { useEffect, useState } from "react";

export function useWindowSize() {
  const [windowsize, setwindowsize] = useState([
    window.innerWidth,
    window.innerHeight,
  ]);

  useEffect(() => {
    window.addEventListener("resize", () => {
      setwindowsize([window.innerWidth, window.innerHeight]);
    });
  }, []);

  return windowsize;
}
