/* ──────────────── Theme Toggle Script ────────────────
   Pattern: IIFE (no globals). The toggle flips data-theme on <html>
     and saves the choice to localStorage so it persists across visits.
  */

(function () {
  const STORAGE_KEY = "theme"; // localStorage key
  const root = document.documentElement; // <html>
  const btn = document.getElementById("themeToggle"); // toggle button

  // Load saved preference and apply token set if present
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  // Apply + persist + sync accessible state/label
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    btn.setAttribute("aria-pressed", String(theme === "dark")); // reflect state
    btn.querySelector("span").textContent =
      theme === "dark" ? "Light Mode" : "Dark Mode"; // user-friendly label
  }

  // Initialize UI from current attribute or default to light
  applyTheme(root.getAttribute("data-theme") || "light");

  // Click handler flips theme
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
})();
