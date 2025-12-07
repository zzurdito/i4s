// ======================================================
// UTILIDAD: Scroll suave a secciones
// ======================================================
function smoothScrollTo(targetSelector) {
    var targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;
    var top = targetEl.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: top, behavior: "smooth" });
}

// ======================================================
// //cabecera: Menú móvil (abrir/cerrar)
// ======================================================
(function initMobileMenu() {
    var toggleBtn = document.querySelector(".top-bar-menu-toggle");
    var mobileNav = document.querySelector(".mobile-nav");

    if (!toggleBtn || !mobileNav) return;

    toggleBtn.addEventListener("click", function () {
        mobileNav.classList.toggle("mobile-nav--open");
    });

    mobileNav.addEventListener("click", function (e) {
        if (e.target.matches("a[href^='#']")) {
            mobileNav.classList.remove("mobile-nav--open");
        }
    });
})();

// ======================================================
// //sub-navegación: navegación por secciones
// ======================================================
(function initSubnavScroll() {
    var links = document.querySelectorAll(".subnav-link");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            var target = this.getAttribute("data-scroll-target");
            if (target) {
                links.forEach(function (l) {
                    l.classList.remove("subnav-link--active");
                });
                this.classList.add("subnav-link--active");
                smoothScrollTo(target);
            }
        });
    });
})();

// ======================================================
// //tabs ventajas: manejo de pestañas
// ======================================================
(function initTabs() {
    var tabButtons = document.querySelectorAll(".tab-btn");
    var panels = document.querySelectorAll(".tab-panel");

    if (!tabButtons.length) return;

    tabButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var tabId = this.getAttribute("data-tab");
            if (!tabId) return;

            tabButtons.forEach(function (b) {
                b.classList.remove("tab-btn--active");
            });
            panels.forEach(function (p) {
                p.classList.remove("tab-panel--active");
            });

            this.classList.add("tab-btn--active");
            var panel = document.querySelector('[data-tab-panel="' + tabId + '"]');
            if (panel) panel.classList.add("tab-panel--active");
        });
    });
})();

// ======================================================
// //carrusel: controles Anterior / Siguiente
// ======================================================
(function initTourCarousel() {
    var slides = document.querySelectorAll(".tour-slide");
    var dots = document.querySelectorAll(".tour-dot");
    var prevBtn = document.querySelector("[data-tour-prev]");
    var nextBtn = document.querySelector("[data-tour-next]");
    var currentIndex = 0;

    if (!slides.length) return;

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {
            slide.classList.toggle("tour-slide--active", i === currentIndex);
        });
        dots.forEach(function (dot, i) {
            dot.classList.toggle("tour-dot--active", i === currentIndex);
        });
    }

    prevBtn && prevBtn.addEventListener("click", function () {
        showSlide(currentIndex - 1);
    });

    nextBtn && nextBtn.addEventListener("click", function () {
        showSlide(currentIndex + 1);
    });

    dots.forEach(function (dot, idx) {
        dot.addEventListener("click", function () {
            showSlide(idx);
        });
    });
})();

// ======================================================
// //pricing: toggle anual / mensual
// ======================================================
(function initPricingToggle() {
    var billingButtons = document.querySelectorAll(".billing-btn");
    var priceEls = document.querySelectorAll("[data-price-yearly]");

    if (!billingButtons.length || !priceEls.length) return;

    var currentMode = "yearly";

    function updatePrices(mode) {
        priceEls.forEach(function (el) {
            var yearly = el.getAttribute("data-price-yearly");
            var monthly = el.getAttribute("data-price-monthly");
            el.textContent = mode === "yearly" ? yearly : monthly;
        });
    }

    billingButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var mode = this.getAttribute("data-billing");
            if (!mode || mode === currentMode) return;
            currentMode = mode;

            billingButtons.forEach(function (b) {
                b.classList.remove("billing-btn--active");
            });
            this.classList.add("billing-btn--active");

            updatePrices(mode);
        });
    });

    // Inicializar por defecto (anual)
    updatePrices(currentMode);
})();

// ======================================================
// //faq: acordeones desplegables
// ======================================================
(function initFaqAccordions() {
    var items = document.querySelectorAll(".faq-item");

    items.forEach(function (item) {
        var header = item.querySelector(".faq-header");
        if (!header) return;

        header.addEventListener("click", function () {
            var isOpen = item.classList.contains("faq-item--open");

            // cerrar todos
            items.forEach(function (it) {
                it.classList.remove("faq-item--open");
                var icon = it.querySelector(".faq-toggle-icon");
                if (icon) icon.textContent = "+";
            });

            // si no estaba abierto, abrir
            if (!isOpen) {
                item.classList.add("faq-item--open");
                var icon = item.querySelector(".faq-toggle-icon");
                if (icon) icon.textContent = "–";
            }
        });
    });
})();

// ======================================================
// //animaciones: revelar secciones al hacer scroll
// ======================================================
(function initScrollAnimations() {
    var animatedEls = document.querySelectorAll(".fade-in-up");

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        animatedEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback: mostrar todo si no hay soporte para IntersectionObserver
        animatedEls.forEach(function (el) {
            el.classList.add("is-visible");
        });
    }
})();
