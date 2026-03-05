"use client";

import { useTheme } from "@/lib/theme-context";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const tooltipText =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center justify-center rounded-md p-2 text-foreground/70 hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
      title={tooltipText}
      aria-label={tooltipText}
    >
      {theme === "light" ? (
        <LightModeIcon sx={{ fontSize: 20 }} />
      ) : (
        <DarkModeIcon sx={{ fontSize: 20 }} />
      )}
    </button>
  );
}
