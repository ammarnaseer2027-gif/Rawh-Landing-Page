import { Moon, Sun } from "lucide-react";

export const THEME_STORAGE_KEY = "rawh-theme";

// Runs in <head> before first paint so the saved (or system) theme never flashes.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Private mode: the theme still switches for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تبديل المظهر"
      title="تبديل المظهر"
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary ${className}`}
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}
