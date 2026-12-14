import { useState } from "react";
import { setDarkMode } from "../theme.js";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

    function toggleTheme() {
        const nextIsDark = !isDark;
        setDarkMode(nextIsDark);
        setIsDark(nextIsDark);
    }

    return (
        <button
            type="button"
            aria-label="Dark mode"
            aria-pressed={isDark}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm text-2xl leading-none hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:text-night-signal motion-safe:transition-colors"
        >
            <span
                aria-hidden="true"
                className="col-start-1 row-start-1 dark:opacity-0 motion-safe:transition motion-safe:duration-300 motion-safe:dark:rotate-90"
            >
                ☾
            </span>
            <span
                aria-hidden="true"
                className="col-start-1 row-start-1 opacity-0 dark:opacity-100 motion-safe:-rotate-90 motion-safe:transition motion-safe:duration-300 motion-safe:dark:rotate-0"
            >
                ☀︎
            </span>
        </button>
    );
}
