(function () {
    "use strict";

    const STORAGE_KEY = "toolverse-theme";

    // Saved theme load karo
    function getSavedTheme() {
        try {
            return localStorage.getItem(STORAGE_KEY) || "light";
        } catch (error) {
            return "light";
        }
    }

    // Theme apply karo
    function applyTheme(theme) {
        const selectedTheme =
            theme === "dark" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        try {
            localStorage.setItem(
                STORAGE_KEY,
                selectedTheme
            );
        } catch (error) {
            // Storage unavailable hone par bhi theme chalegi.
        }

        // Button sirf homepage par hoga.
        const button = document.getElementById("themeToggle");

        if (button) {
            button.textContent =
                selectedTheme === "dark" ? "Light" : "Dark";

            button.setAttribute(
                "aria-label",
                selectedTheme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );
        }
    }

    // Har page par saved theme apply karo.
    applyTheme(getSavedTheme());

    // Homepage button ka click event.
    document.addEventListener("DOMContentLoaded", function () {

        const button = document.getElementById("themeToggle");

        if (!button) {
            return;
        }

        button.addEventListener("click", function () {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);
        });

        applyTheme(getSavedTheme());
    });

})();