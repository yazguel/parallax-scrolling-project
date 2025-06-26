gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const sprechblase = document.querySelector(".sprechblase");
const horizontalSection = document.querySelector(".horizontal-scroll-section");
const panelWidth = window.innerWidth;
const slides = document.querySelectorAll(".horizontal-slide");

const scrollAmount = () => -(horizontalSection.scrollWidth - window.innerWidth);

// Ursprungs-Zoom-Timeline
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".zoom-section",
    start: "top top",
    end: "+=550%",
    scrub: true,
    pin: true,
    anticipatePin: 1,
    onLeave: () => scrollToFirstPanel() // automatisch zur Steinzeit scrollen
  }
});

tl
  .to(sprechblase, { opacity: 1, duration: 0.5 })
  .to(sprechblase, { opacity: 0, duration: 0.3 }, "+=1")
  .add(() => sprechblase.innerText = "Uga uga! Wir konnten noch keine Werkzeuge benutzen.")
  .to(sprechblase, { opacity: 1, duration: 0.5 })

  .to(".char1", { opacity: 0, duration: 0.5 }, "+=1")
  .fromTo(".char2", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" })

  .to(sprechblase, { opacity: 0, duration: 0.3 }, "+=1")
  .add(() => sprechblase.innerText = "Sondern nur Steine!")
  .to(sprechblase, { opacity: 1, duration: 0.5 })

  .to(".char2", { opacity: 0, duration: 0.5 }, "+=1")
  .fromTo(".char3", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" })

  .to(sprechblase, { opacity: 0, duration: 0.3 }, "+=1")
  .add(() => sprechblase.innerText = "Wir machen eine Zeitreise!")
  .to(sprechblase, { opacity: 1, duration: 0.5 });

// Funktion: Automatisch zur ersten Epoche scrollen (Steinzeit)
function scrollToFirstPanel() {
  const scrollStart = ScrollTrigger.getById("horizontalScroll")?.start || 0;
  const scrollEnd = ScrollTrigger.getById("horizontalScroll")?.end || window.innerHeight * 2;
  const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;

  const panelIndex = 0;
  const targetX = panelIndex * panelWidth;
  const scrollRatio = targetX / totalScrollableWidth;
  const targetScrollY = scrollStart + (scrollEnd - scrollStart) * scrollRatio;

  gsap.to(window, {
    scrollTo: {
      y: targetScrollY,
      autoKill: false
    },
    duration: 1.2,
    ease: "power2.inOut"
  });
}
