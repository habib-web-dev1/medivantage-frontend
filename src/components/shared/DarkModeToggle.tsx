"use client";
import { Sun, Moon } from "lucide-react";

export function DarkModeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("medivantage:theme", dark ? "dark" : "light");
  };
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="grid size-11 place-items-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
    >
      <Sun className="hidden size-5 text-amber-400 dark:block" />
      <Moon className="size-5 text-slate-700 dark:hidden" />
    </button>
  );
}
