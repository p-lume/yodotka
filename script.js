
/* =========================================================
   YODOTKA — SCRIPT COMPLET
========================================================= */


/* =========================================================
   1. ANIMATION AU SCROLL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const faders = document.querySelectorAll(".fade-up, .dip-card");

    if (!faders.length) return;

    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("appear");
                observer.unobserve(entry.target);

            });

        },
        appearOptions
    );

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});


/* =========================================================
   2. LIRE LA SUITE — ABOUT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector(".btn-toggle");
    const story = document.querySelector(".story");

    if (!btn || !story) return;

    btn.addEventListener("click", () => {

        story.classList.toggle("open");

        btn.textContent = story.classList.contains("open")
            ? "Réduire"
            : "Lire la suite";

    });

});


/* =========================================================
   3. RÉSERVATION DIRECTE VIA CAL.COM
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".service-card");

    if (!cards.length) return;

    const bookingLinks = {

        kobido_30: "https://cal.com/yodotka/kobido-30-min",

        kobido_60: "https://cal.com/yodotka/60min",

        shiatsu_75: "https://cal.com/yodotka/shiatsu-75"

    };

    function openBooking(card) {

        const service = card.dataset.value;
        const url = bookingLinks[service];

        if (url) {
            window.location.href = url;
            return;
        }

        // Yoga : réservation par SMS
        if (service === "yoga_60") {
            window.location.href = "sms:+33651471750";
        }

    }

    cards.forEach(card => {

        card.addEventListener("click", () => {
            openBooking(card);
        });

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openBooking(card);
            }

        });

        card.setAttribute("role", "link");

        card.setAttribute(
            "aria-label",
            `Réserver ${card.querySelector("h3")?.textContent.trim() || "ce soin"}`
        );

    });

});


/* =========================================================
   4. CARROUSEL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".carousel-slide");
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");

    if (!slides.length || !prev || !next) return;

    let index = 0;

    function showSlide(i) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        slides[i].classList.add("active");

    }

    prev.addEventListener("click", () => {

        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);

    });

    next.addEventListener("click", () => {

        index = (index + 1) % slides.length;
        showSlide(index);

    });

    setInterval(() => {

        index = (index + 1) % slides.length;
        showSlide(index);

    }, 5000);

});


/* =========================================================
   5. POP-UP DÉMÉNAGEMENT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("movePopup");

    if (!popup) return;

    setTimeout(() => {
        popup.classList.add("show");
    }, 400);

    const popupButton = popup.querySelector(".popup-btn");

    if (popupButton) {

        popupButton.addEventListener("click", () => {
            popup.classList.remove("show");
        });

    }

    const closeButton = popup.querySelector(".popup-close");

    if (closeButton) {

        closeButton.addEventListener("click", () => {
            popup.classList.remove("show");
        });

    }

    popup.addEventListener("click", event => {

        if (event.target === popup) {
            popup.classList.remove("show");
        }

    });

});


/* =========================================================
   6. MENU BURGER MOBILE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {

        const isOpen = menu.classList.toggle("open");

        toggle.textContent = isOpen ? "✕" : "☰";

    });

    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");
            toggle.textContent = "☰";

        });

    });

});


/* =========================================================
   7. POP-UP BONS CADEAUX
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("giftPopup");
    const closeButton = document.getElementById("closeGiftPopup");

    if (!popup || !closeButton) return;

    setTimeout(() => {
        popup.style.display = "flex";
    }, 1000);

    closeButton.addEventListener("click", () => {
        popup.style.display = "none";
    });

    popup.addEventListener("click", event => {

        if (event.target === popup) {
            popup.style.display = "none";
        }

    });

});
// POP-UP BONS CADEAUX DE NOËL

document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("giftPopup");
    const closeButton = document.getElementById("closeGiftPopup");

    if (!popup || !closeButton) return;

    // Afficher le pop-up après le chargement
    setTimeout(function () {
        popup.classList.add("active");
    }, 800);

    // Fermer avec la croix
    closeButton.addEventListener("click", function () {
        popup.classList.remove("active");
    });

    // Fermer en cliquant sur le fond sombre
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            popup.classList.remove("active");
        }
    });

    // Fermer avec la touche Echap
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            popup.classList.remove("active");
        }
    });

});
