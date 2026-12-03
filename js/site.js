// Carlos Ramos ePortfolio: mobile menu, light/dark toggle, footer year.
(function () {
    var root = document.documentElement;

    // Theme: the inline script in <head> already set data-theme before paint.
    var themeButton = document.querySelector(".theme-toggle");
    if (themeButton) {
        var sync = function () {
            var dark = root.getAttribute("data-theme") === "dark";
            themeButton.setAttribute("aria-pressed", String(dark));
            themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
        };
        sync();
        themeButton.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
            sync();
        });
    }

    // Mobile menu
    var menuButton = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (menuButton && nav) {
        var setOpen = function (open) {
            nav.classList.toggle("open", open);
            menuButton.setAttribute("aria-expanded", String(open));
        };
        menuButton.addEventListener("click", function () {
            setOpen(!nav.classList.contains("open"));
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && nav.classList.contains("open")) {
                setOpen(false);
                menuButton.focus();
            }
        });
        document.addEventListener("click", function (e) {
            if (nav.classList.contains("open") && !nav.contains(e.target) && !menuButton.contains(e.target)) {
                setOpen(false);
            }
        });
    }

    // Footer year
    var year = document.getElementById("year");
    if (year) { year.textContent = new Date().getFullYear(); }
})();
