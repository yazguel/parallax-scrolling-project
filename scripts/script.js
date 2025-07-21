gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

 // horizontale elemente vorbereiten
    const horizontalWrapper = document.querySelector(".horizontal-wrapper");
    const horizontalSection = document.querySelector(".horizontal-scroll-section");
    const slides = document.querySelectorAll(".horizontal-slide");
    const timelineItems = document.querySelectorAll(".timeline-item");
    const panelWidth = window.innerWidth;
    const totalScroll = panelWidth * (slides.length - 1);


        //Berechnung der Scroll-Weite
    function getScrollAmount(){
        let horizontalSectionWidth = horizontalSection.scrollWidth; //scrollWidth --> width of an element, including padding, excluding borders, scrollbars or margins
        return -(horizontalSectionWidth - window.innerWidth);
    }

      // horizontales Scrollen für die Slides (Epochen)
    const horizontalScrollTween = gsap.to(horizontalSection, {
        x: getScrollAmount,
        duration: 3, //hier nicht relevant, da die Animation mit Scrub im Scroll Trigger an die Scroll-Position geknüpft wird
        ease: "none"
    });

    ScrollTrigger.create({
        trigger:".horizontal-wrapper",
        start:"top",
        end: () => `+=${getScrollAmount() * -1}`, //bestimmt die Schnelligkeit der Animation
        pin:true,
        animation:horizontalScrollTween,
        scrub:1,
        invalidateOnRefresh:true,
        markers: false
    })


        // timelinepunkt „ursprung“ aktiv halten solange der bereich sichtbar ist
    ScrollTrigger.create({
        trigger: ".zoom-section",
        start: "top top",
        end: "bottom bottom",
        markers: false,
        onEnter: () => {
            timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
        },
        onEnterBack: () => {
            timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
        }
    });


// ==============================
// ScrollTrigger für Timeline
// ==============================

// Alle Abschnitte (vertikal & horizontal) in Reihenfolge
const sections = [
    document.querySelector(".zoom-section"),
    ...document.querySelectorAll(".horizontal-slide")
];

// Setzt den active-State beim Scrollen
sections.forEach((section, i) => {
    if (i === 0) {
        // vertikaler Teil (ursprung)
        ScrollTrigger.create({
            trigger: section,
            start: "top center",
            end: "bottom center",
            markers: false,
            onEnter: () => setActive(i),
            onEnterBack: () => setActive(i)
        });
    } else {
        // horizontale Slides
        ScrollTrigger.create({
            trigger: section,
            containerAnimation: horizontalScrollTween,
            start: "left center",
            end: "right center",
            markers: false,
            onEnter: () => setActive(i),
            onEnterBack: () => setActive(i)
        });
    }
});

// Hilfsfunktion zum Active setzen
function setActive(index) {
    timelineItems.forEach((item, idx) => {
        item.classList.toggle('active', idx === index);
    });
}

// ==============================
// Timeline-Scroll bei Klick
// ==============================

timelineItems.forEach(item => {
    item.addEventListener("click", () => {
        const index = parseInt(item.dataset.index);

        if (index === 0) {
            // Ursprung (vertikal)
            gsap.to(window, {
                scrollTo: {
                    y: sections[0].offsetTop
                },
                duration: 1,
                ease: "power2.inOut",
                onComplete: () => {
                    setActive(index); // ← manuell setzen
                }
            });
        } else {
            // Horizontal scrollen
            const panel = sections[index];
            const targetX = panel.offsetLeft;
            const totalScrollableWidth = horizontalSection.scrollWidth - window.innerWidth;

            let scrollRatio = targetX / totalScrollableWidth;

            // Sicherheit: bei Steinzeit (erste Slide nach zoom) → min. offset
            if (index === 1) {
                scrollRatio = 0.0001; // minimaler Offset, um Trigger auszulösen
            }

            const scrollStart = horizontalScrollTween.scrollTrigger.start;
            const scrollEnd = horizontalScrollTween.scrollTrigger.end;
            const scrollRange = scrollEnd - scrollStart;
            const targetScrollY = scrollStart + scrollRange * scrollRatio;

            gsap.to(window, {
                scrollTo: {
                    y: targetScrollY,
                    autoKill: false
                },
                duration: 1,
                ease: "power2.inOut",
                onComplete: () => {
                    setActive(index); // ← manuell aktiv setzen
                }
            });
        }
    });
});


    // timeline zurücksetzen, wenn man nach oben scrollt
    ScrollTrigger.create({
        trigger: horizontalWrapper,
        start: "top top",
        markers: false,
        onEnter: () => {
            if (horizontalScrollTween.progress() < 0.01) {
                horizontalScrollTween.invalidate().progress(0);
            }
        },
        onLeaveBack: () => {
            timelineItems.forEach(btn => btn.classList.remove("active"));
        }
    });


    // UHR
     ScrollTrigger.create({
    trigger: "#steinzeit",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr1",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr1",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr1",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr1",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

  ScrollTrigger.create({
    trigger: "#antike",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr2",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr2",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr2",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr2",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

   ScrollTrigger.create({
    trigger: "#mittelalter",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr3",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr3",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr3",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr3",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

  ScrollTrigger.create({
    trigger: "#industrialisierung",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr4",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr4",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr4",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr4",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });
  ScrollTrigger.create({
    trigger: "#zwanzigstes_jahrhundert",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr5",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr5",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr5",
        { opacity: 1, duration: 0.00000001, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr5",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });
  ScrollTrigger.create({
    trigger: "#heute",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
    onEnter: () => {
      gsap.to("#uhr6",
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr6",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr6",
        { opacity: 1, duration: 0.00000001, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr6",
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });
