 gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const sections = gsap.utils.toArray(".panel");

  gsap.to(".horizontal-content", {
    xPercent: -100 * (sections.length - 1),
    ease: "none",
    scrollTrigger: {
      id: "horizontal", //ergänzt
      trigger: ".horizontal-wrapper",
      pin: true,
      scrub: 1,
      snap: {
        snapTo: 'labels',
        duration: { min: 1, max: 2 },
        delay: 0.3,
        ease: 'power1.inOut'
      },
      end: () => "+=" + document.querySelector(".horizontal-content").scrollWidth,
      onUpdate: self => {
        const progress = self.progress;
        const totalPanels = document.querySelectorAll(".panel").length;
        const activeIndex = Math.round(progress * (totalPanels - 1));

        document.querySelectorAll(".timeline-item").forEach((el, i) => {
          el.classList.toggle("active", i === activeIndex);
        });
      }
    }
  });

  // Klicks auf Timeline-Punkte
  const horizontalWrapperTop = document.querySelector(".horizontal-wrapper").offsetTop;

document.querySelectorAll(".timeline-item").forEach(item => {
  item.addEventListener("click", () => {
    const index = parseInt(item.dataset.index);

     // Entferne alle active-Klassen und setze neu
    document.querySelectorAll(".timeline-item").forEach(el => el.classList.remove("active"));
    item.classList.add("active");

    if (index === 0) {
    gsap.to(window, {
        scrollTo: {
        y: 0 // Ganz nach oben scrollen
        },
        duration: 1.2,
        ease: "power2.inOut"
    });
    } else {
    const panelWidth = document.querySelector(".panel").offsetWidth;
    const scrollTarget = horizontalWrapperTop + (index * panelWidth);

    // Scrolle dorthin
    gsap.to(window, {
        scrollTo: {
            y: document.querySelector(".horizontal-wrapper").offsetTop + scrollTarget
        },
        duration: 1.2,
        ease: "power2.inOut"
    });
    }
  });
});