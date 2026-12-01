"use client";

import { useEffect } from "react";

/** Scrolls to the booking form (#book) once the page has loaded. */
export function ScrollToBook() {
  useEffect(() => {
    const t = setTimeout(() => {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
    return () => clearTimeout(t);
  }, []);
  return null;
}
