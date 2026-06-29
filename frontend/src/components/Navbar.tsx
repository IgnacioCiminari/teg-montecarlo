import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, Swords } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <NavLink to="/simulator" className="flex items-center gap-2 font-bold text-xl text-zinc-900 dark:text-white transition-transform hover:scale-105">
            <Swords className="h-6 w-6 text-red-500" />
            <span className="tracking-tight">TEG Monte Carlo</span>
          </NavLink>
          <div className="hidden md:flex gap-2 ml-4">
            <NavLink
              to="/simulator"
              className={({ isActive }) =>
                isActive
                  ? "text-sm font-medium text-zinc-900 dark:text-zinc-50 bg-zinc-100 dark:bg-zinc-800/60 px-4 py-2 rounded-full transition-all"
                  : "text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 px-4 py-2 transition-colors"
              }
            >
              Simulador
            </NavLink>
            <NavLink
              to="/analysis"
              className={({ isActive }) =>
                isActive
                  ? "text-sm font-medium text-zinc-900 dark:text-zinc-50 bg-zinc-100 dark:bg-zinc-800/60 px-4 py-2 rounded-full transition-all"
                  : "text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 px-4 py-2 transition-colors"
              }
            >
              Análisis
            </NavLink>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 transition-all hover:rotate-12"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </nav>
  );
}
