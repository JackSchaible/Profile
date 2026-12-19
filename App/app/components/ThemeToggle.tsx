"use client";

import { useTheme } from "../providers/ThemeProvider";

export default function ThemeToggle(): React.ReactElement {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      className="mode"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <i aria-hidden="true" />
    </button>
  );
}
