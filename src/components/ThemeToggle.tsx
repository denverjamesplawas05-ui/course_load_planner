"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  // After the page loads, read the theme the init script in layout.tsx already applied
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function handleToggle() {
    const nextValue = !isDark;
    setIsDark(nextValue);
    document.documentElement.classList.toggle("dark", nextValue);
    try {
      localStorage.setItem("theme", nextValue ? "dark" : "light");
    } catch {
      // Storage can be blocked (e.g. some private windows); the toggle still works for this visit
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="min-h-12 rounded-md border-2 border-slate-300 bg-white px-4 py-2 text-base font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1f2b] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 dark:focus-visible:outline-[#f0a8b3]"
    >
      {isDark ? "Switch to light mode" : "Switch to dark mode"}
    </button>
  );
}
