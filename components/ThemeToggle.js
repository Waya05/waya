"use client";

import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="grid h-10 w-10 place-items-center rounded-full border border-[#dba5b7] text-xl text-[#a94f70] hover:bg-[#fff0f5] dark:border-[#725762] dark:text-[#ffc3d4] dark:hover:bg-[#34262d]"
    >
      {theme === "light" ? "☀︎" : "⏾"}
    </button>
  );
}
