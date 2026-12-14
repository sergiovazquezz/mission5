const themeKey = "podium-picks-theme";

export function initializeTheme() {
    let savedTheme;

    try {
        savedTheme = window.localStorage.getItem(themeKey);
    } catch {
        // Storage can be unavailable. The system setting still applies.
    }

    const isDark = savedTheme === "dark"
        || (savedTheme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.classList.toggle("dark", isDark);
}

export function setDarkMode(isDark) {
    document.documentElement.classList.toggle("dark", isDark);

    try {
        window.localStorage.setItem(themeKey, isDark ? "dark" : "light");
    } catch {
        // Keep the current page usable when the preference cannot be saved.
    }
}
