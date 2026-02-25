/**
 * ISIS — Shared JS (Refactored)
 * Futuristic Medical Theme Interaction Suite
 */

(function () {
    "use strict";

    // --- UTILITIES ---
    const $ = (set, root = document) => root.querySelector(set);
    const $$ = (set, root = document) => Array.from(root.querySelectorAll(set));

    // --- CORE UI CONTROLLER ---
    const UI = {
        init() {
            this.handleScroll();
            this.handleNavbar();
            this.handleReveal();
            this.handleMagneticButtons();
            this.handleFooterYear();
            this.initSmoothScroll();
        },

        // Sticky & Scrolled Header
        handleScroll() {
            const header = $(".site-header");
            if (!header) return;

            const updateHeader = () => {
                const scrolled = window.scrollY > 50;
                header.setAttribute("data-scrolled", scrolled ? "true" : "false");
            };

            window.addEventListener("scroll", updateHeader, { passive: true });
            updateHeader();
        },

        // Premium Mobile Navbar
        handleNavbar() {
            const toggle = $(".nav__toggle");
            const menu = $(".nav__menu");
            if (!toggle || !menu) return;

            const setOpen = (open) => {
                menu.classList.toggle("is-open", open);
                toggle.classList.toggle("is-active", open);
                toggle.setAttribute("aria-expanded", open);
                document.body.style.overflow = open ? "hidden" : "";
            };

            toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));

            // Close on link click
            $$(".nav__link", menu).forEach(link => {
                link.addEventListener("click", () => setOpen(false));
            });

            // Close on outside click
            document.addEventListener("click", (e) => {
                if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("is-open")) {
                    setOpen(false);
                }
            });
        },

        // Advanced Reveal Observer
        handleReveal() {
            const reveals = $$(".reveal");
            const observerOptions = {
                threshold: 0.15,
                rootMargin: "0px 0px -50px 0px"
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // Staggered delay for elements in same view
                        setTimeout(() => {
                            entry.target.classList.add("is-visible");
                        }, index * 100);
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            reveals.forEach(el => observer.observe(el));
        },

        // Magnetic Hover Effect for Buttons
        handleMagneticButtons() {
            const btns = $$(".btn--primary, .btn--ghost, .nav__link");
            
            btns.forEach(btn => {
                btn.addEventListener("mousemove", (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
                });

                btn.addEventListener("mouseleave", () => {
                    btn.style.transform = `translate(0px, 0px)`;
                });
            });
        },

        // Smooth Anchor Scrolling with offset
        initSmoothScroll() {
            $$('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener("click", function(e) {
                    const id = this.getAttribute("href");
                    if (id === "#") return;
                    
                    const target = $(id);
                    if (target) {
                        e.preventDefault();
                        const offset = 100;
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: "smooth"
                        });
                    }
                });
            });
        },

        handleFooterYear() {
            const yearEl = $("[data-year]");
            if (yearEl) yearEl.textContent = new Date().getFullYear();
        }
    };

    // Initialize on DOM ready
    document.addEventListener("DOMContentLoaded", () => UI.init());

})();
