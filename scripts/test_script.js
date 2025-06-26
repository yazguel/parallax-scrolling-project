// Warten bis DOM vollständig geladen ist
window.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const slides = document.querySelectorAll(".horizontal-slide");
    const timelineItems = document.querySelectorAll(".timeline-item");

    // Breiten berechnen
    const totalWidth = Array.from(slides).reduce((sum, slide) => {
        return sum + slide.getBoundingClientRect().width;
    }, 0);

    const horizontalScrollSection = document.querySelector(".horizontal-scroll-section");

    // Horizontales Scrollen einrichten
    gsap.to(horizontalScrollSection, {
        x: () => -(totalWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-wrapper",
            start: "top top",
            end: () => "+=" + (totalWidth - window.innerWidth),
            scrub: true,
            pin: true,
            anticipatePin: 1
        }
    });

    // Aktive Timeline-Elemente synchronisieren
    let slideStartX = 0;
    slides.forEach((slide, index) => {
        const width = slide.getBoundingClientRect().width;

        ScrollTrigger.create({
            trigger: slide,
            start: () => `top top+=${slideStartX}`,
            end: () => `top top+=${slideStartX + width}`,
            onEnter: () => setActive(index),
            onEnterBack: () => setActive(index),
            horizontal: true,
            scroller: window
        });

        slideStartX += width;
    });

    // Aktivität setzen
    function setActive(index) {
        timelineItems.forEach(item => item.classList.remove("active"));
        timelineItems[index].classList.add("active");
    }

    // Klickverhalten der Timeline-Elemente
    timelineItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            // Scroll-Ziel berechnen
            let scrollX = 0;
            for (let i = 0; i < index; i++) {
                scrollX += slides[i].getBoundingClientRect().width;
            }

            // Scrollen per gsap
            gsap.to(window, {
                scrollTo: {
                    y: window.innerHeight + scrollX,
                    autoKill: false
                },
                duration: 1,
                ease: "power2.inOut"
            });
        });
    });
});
