// theme.js

// Select the toggle button (must have id="theme-toggle" in HTML)
const toggleButton = document.getElementById("theme-toggle");

// Apply the saved theme on page load
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
}

// Handle toggle click
if (toggleButton) {
    toggleButton.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });
}
