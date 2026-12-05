/* =========================================================
   YUVATHAARANI RAVANAN | PORTFOLIO INTERACTIONS
   Place this file at: static/portfolio/js/animations.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const nav = document.querySelector(".fixed-nav");
    const navLinks = document.querySelector(".nav-links");

    // -----------------------------------------------------
    // Theme toggle: dark / light
    // -----------------------------------------------------
    const savedTheme = localStorage.getItem("portfolio-theme");
    const preferredLight = window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches;

    root.dataset.theme = savedTheme || (preferredLight ? "light" : "dark");

    if (nav) {
        const themeButton = document.createElement("button");
        themeButton.type = "button";
        themeButton.className = "theme-toggle";
        themeButton.setAttribute("aria-label", "Switch color theme");
        themeButton.setAttribute("title", "Switch color theme");

        const menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.className = "menu-toggle";
        menuButton.setAttribute("aria-label", "Toggle navigation menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = "☰";

        const updateThemeButton = () => {
            const isLight = root.dataset.theme === "light";
            themeButton.innerHTML = isLight ? "☾" : "☀";
            themeButton.setAttribute(
                "aria-label",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
            themeButton.setAttribute(
                "title",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
        };

        updateThemeButton();

        themeButton.addEventListener("click", () => {
            root.dataset.theme =
                root.dataset.theme === "light" ? "dark" : "light";

            localStorage.setItem("portfolio-theme", root.dataset.theme);
            updateThemeButton();
        });

        nav.appendChild(menuButton);
        nav.appendChild(themeButton);

        // Mobile menu
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks && navLinks.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
            menuButton.innerHTML = isOpen ? "✕" : "☰";
        });
    }

    // Close mobile menu after selecting a navigation link
    if (navLinks) {
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");

                const menuButton = document.querySelector(".menu-toggle");
                if (menuButton) {
                    menuButton.setAttribute("aria-expanded", "false");
                    menuButton.innerHTML = "☰";
                }
            });
        });
    }

    if (navLinks) {
    navLinks.classList.remove("open");
}

const menuButton = nav?.querySelector(".menu-toggle");
if (menuButton) {
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-expanded", "false");
}

        // -----------------------------------------------------
    // Smooth scroll reveal animation
    // -----------------------------------------------------
    const revealTargets = document.querySelectorAll(
        ".section-heading, .about-container, .skill-card, " +
        ".experience-card, .project-card, .education-card, " +
        ".certification-card, .contact-frame"
    );

    revealTargets.forEach((element) => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        revealTargets.forEach((element) => {
            revealObserver.observe(element);
        });

    } else {
        revealTargets.forEach((element) => {
            element.classList.add("is-visible");
        });
    }

    // -----------------------------------------------------
    // Active navigation link while scrolling
    // -----------------------------------------------------
    const sections = document.querySelectorAll("main section[id], header[id]");

    if ("IntersectionObserver" in window && sections.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    document.querySelectorAll(".nav-links a").forEach((link) => {
                        const isCurrent = link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isCurrent);

                        if (isCurrent) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                });
            },
            {
                threshold: 0,
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    // -----------------------------------------------------
    // Subtle card pointer glow
    // -----------------------------------------------------
    const glowCards = document.querySelectorAll(".glow-trigger");

    glowCards.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const bounds = card.getBoundingClientRect();
            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;

            card.style.backgroundImage =
                `radial-gradient(350px circle at ${x}px ${y}px, ` +
                `rgba(128, 101, 232, 0.10), transparent 65%)`;
        });

        card.addEventListener("pointerleave", () => {
            card.style.backgroundImage = "";
        });
    });

    // -----------------------------------------------------
    // Current year in footer (keeps copyright up to date)
    // -----------------------------------------------------
    const footerText = document.querySelector("footer p");
    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Yuvathaarani Ravanan. Built with curiosity and code.`;
    }
});
