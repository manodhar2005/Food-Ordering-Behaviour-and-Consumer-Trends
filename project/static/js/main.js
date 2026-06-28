/* ===========================================================================
   Food Ordering Behaviour & Consumer Trends — main.js
   Handles: navbar scroll state, animated counters, footer year.
=========================================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initNavbarScroll();
        initCounters();
        initFooterYear();
    });

    /**
     * Toggles a compact / opaque style on the navbar once the page
     * has scrolled past the hero area.
     */
    function initNavbarScroll() {
        const navbar = document.getElementById('siteNavbar');
        if (!navbar) return;

        function updateNavbarState() {
            if (window.scrollY > 24) {
                navbar.classList.add('is-scrolled');
            } else {
                navbar.classList.remove('is-scrolled');
            }
        }

        updateNavbarState();
        window.addEventListener('scroll', updateNavbarState, { passive: true });
    }

    /**
     * Animates elements with class="counter" and data-target="N"
     * from 0 up to N once they enter the viewport. Respects
     * prefers-reduced-motion by jumping straight to the final value.
     */
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        if (!counters.length) return;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const animateCounter = function (el) {
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;

            if (prefersReducedMotion) {
                el.textContent = target.toLocaleString('en-US');
                return;
            }

            const duration = 1400;
            const startTime = performance.now();

            function step(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                // ease-out cubic for a natural deceleration
                const eased = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(eased * target);
                el.textContent = currentValue.toLocaleString('en-US');

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target.toLocaleString('en-US');
                }
            }

            requestAnimationFrame(step);
        };

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.4 }
            );

            counters.forEach(function (counter) {
                observer.observe(counter);
            });
        } else {
            // Fallback for browsers without IntersectionObserver support
            counters.forEach(animateCounter);
        }
    }

    /**
     * Fills in the current year in the footer copyright line.
     */
    function initFooterYear() {
        const yearEl = document.getElementById('footerYear');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }
})();
