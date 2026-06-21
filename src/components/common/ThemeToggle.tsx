import { useTheme } from "../../context/ThemeContext";
import { AdinkraSymbol } from "./GhanaMotifs";

interface ThemeToggleProps {
  className?: string;
  size?: number;
}

/**
 * Light/dark theme toggle button. Styling is intentionally minimal so it can be
 * dropped into both the marketing navbar and the admin shell.
 */
export default function ThemeToggle({ className = "", size = 18 }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:bg-surface-muted ${className}`}
    >
      <span className="inline-flex items-center justify-center" style={{ height: size, width: size }}>
        <AdinkraSymbol
          name={isDark ? "nsoromma" : "adinkrahene"}
          className="h-full w-full"
          strokeWidth={isDark ? 7 : 8}
        />
      </span>
    </button>
  );
}
