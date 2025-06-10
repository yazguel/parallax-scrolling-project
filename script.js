gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

window.addEventListener("DOMContentLoaded", () => {
  // horizontale elemente vorbereiten
  const horizontalWrapper = document.querySelector(".horizontal-wrapper");
  const horizontalSection = document.querySelector(".horizontal-scroll-section");
  const slides = document.querySelectorAll(".horizontal-slide");
  const timelineItems = document.querySelectorAll(".timeline-item");
  const panelWidth = window.innerWidth;
  const totalScroll = panelWidth * (slides.length - 1);

  // timeline für den ursprungsabschnitt (sprechblase, charakterwechsel, zoom)
  const zoomTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".zoom-section", // trigger ist der ursprungsbereich
      start: "top top",         // startpunkt ganz oben
      end: "+=550%",            // länge der scrollanimation
      scrub: true,              // synchron zur scrollposition
      pin: true,                // section bleibt fixiert
      anticipatePin: 1          // verhindert layout-sprünge
    }
  });

  zoomTimeline
    // sprechblase und infoboxen einblenden
    .fromTo(".ursprung-sprechblase", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(".ursprung-info1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.3")
    .fromTo(".ursprung-info2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.3")

    // sprechblase zeigt 4 verschiedene texte nacheinander
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.2")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Uga uga! Wir konnten noch keine Werkzeuge benutzen.";
    })

    // char1 ausblenden, char2 ploppt auf
    .to(".char1", { opacity: 0, duration: 0.8 }, "+=0.5")
    .fromTo(".char2", 
      { scale: 0, opacity: 1 }, 
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 
      "<+0.2"
    )

    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Sondern nur Steine!";
    })

    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Erst später konnten wir Werkzeuge benutzen.";
    })

    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Willst du wissen, wie wir dazu kamen?";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Ich erzähle es dir.";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    // später: char2 ausblenden, char3 ploppt auf
    .to(".char2", { opacity: 0, duration: 0.8 }, "+=0.5")
    .fromTo(".char3", 
      { scale: 0, opacity: 1 }, 
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }, 
      "<+0.2"
    )

    // letzter sprechblasen-text
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Wir machen eine Zeitreise!";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    // zoom in die höhle
    .to(".zoom-target", {
      scale: 4,
      x: 300,
      y: -150,
      transformOrigin: "center center",
      ease: "power2.out",
      duration: 1
    }, "+=1")

    // alles ausblenden
    .to([".ursprung-sprechblase", ".ursprung-info1", ".ursprung-info2", ".char3"], {
      opacity: 0,
      duration: 0.5
    }, "<+0.5");

  // timelinepunkt „ursprung“ aktiv halten solange der bereich sichtbar ist
  ScrollTrigger.create({
    trigger: ".zoom-section",
    start: "top top",
    end: "bottom bottom",
    onEnter: () => {
      timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
    },
    onEnterBack: () => {
      timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
    }
  });

  // horizontales scrollen für die slides (epochen)
  const horizontalScrollTween = gsap.to(horizontalSection, {
    x: `-${totalScroll}px`,
    ease: "none",
    scrollTrigger: {
      trigger: horizontalWrapper,
      start: "top top",
      end: `+=${totalScroll}`,
      scrub: true,
      pin: true,
      onUpdate: self => {
        if (ScrollTrigger.isInViewport(horizontalWrapper)) {
          const index = Math.round(self.progress * (slides.length - 1));
          timelineItems.forEach((el, i) => {
            el.classList.toggle("active", i === index + 1); // +1, da ursprung nicht mitzählt
          });
        }
      }
    }
  });

  // bei klick auf timelinepunkte zur passenden epoche scrollen
  timelineItems.forEach(item => {
    item.addEventListener("click", () => {
      const index = parseInt(item.dataset.index);
      if (index === 0) {
        gsap.to(window, {
          scrollTo: {
            y: document.querySelector(".zoom-section").offsetTop
          },
          duration: 1,
          ease: "power2.inOut"
        });
        return;
      }

      const panelIndex = index - 1;
      const targetX = panelIndex * panelWidth;
      const scrollStart = horizontalScrollTween.scrollTrigger.start;
      const scrollEnd = horizontalScrollTween.scrollTrigger.end;
      const scrollRange = scrollEnd - scrollStart;
      const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
      const scrollRatio = targetX / totalScrollableWidth;
      const targetScrollY = scrollStart + scrollRange * scrollRatio;

      gsap.to(window, {
        scrollTo: {
          y: targetScrollY,
          autoKill: false
        },
        duration: 0.5
      });
    });
  });

  // nach dem zoom automatisch zur ersten epoche scrollen
  ScrollTrigger.create({
    trigger: ".zoom-section",
    start: "bottom bottom",
    once: true,
    onEnter: () => {
      const panelIndex = 0;
      const targetX = panelIndex * panelWidth;
      const scrollStart = horizontalScrollTween.scrollTrigger.start;
      const scrollEnd = horizontalScrollTween.scrollTrigger.end;
      const scrollRange = scrollEnd - scrollStart;
      const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
      const scrollRatio = targetX / totalScrollableWidth;
      const targetScrollY = scrollStart + scrollRange * scrollRatio;

      gsap.to(window, {
        scrollTo: {
          y: targetScrollY,
          autoKill: false
        },
        duration: 1,
        ease: "power2.inOut"
      });
    }
  });

  // timeline zurücksetzen, wenn man nach oben scrollt
  ScrollTrigger.create({
    trigger: horizontalWrapper,
    start: "top top",
    onEnter: () => {
      if (horizontalScrollTween.progress() < 0.01) {
        horizontalScrollTween.invalidate().progress(0);
      }
    },
    onLeaveBack: () => {
      timelineItems.forEach(btn => btn.classList.remove("active"));
    }
  });

  // unsichtbarer spacer, damit man überhaupt scrollen kann
  const spacer = document.createElement("div");
  spacer.style.height = `${totalScroll + 1500}px`;
  document.body.appendChild(spacer);
});

