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
        markers:true
    })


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
                ease: "power2.inOut"
            });
        } else {
            // Horizontal
            const panel = sections[index];
            let scrollRatio;

            if (index === 1) {
                scrollRatio = 0;
            } else {
                const targetX = panel.offsetLeft;
                const totalScrollableWidth = horizontalSection.scrollWidth - window.innerWidth;
                scrollRatio = targetX / totalScrollableWidth;
            }

            // WICHTIG: hole die aktuellen ScrollTrigger-Bereiche!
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
                ease: "power2.inOut"
            });
        }
    });
});



    // bei klick auf timelinepunkte zur passenden epoche scrollen
    // timelineItems.forEach(item => {
    //     item.addEventListener("click", () => {
    //         const index = parseInt(item.dataset.index);
    //         if (index === 0) {
    //             gsap.to(window, {
    //                 scrollTo: {
    //                     y: document.querySelector(".zoom-section").offsetTop
    //                 },
    //                 duration: 1,
    //                 ease: "power2.inOut"
    //             });
    //             return;
    //         }

    //         const panelIndex = index - 1;
    //         const targetX = panelIndex * panelWidth;
    //         const scrollStart = horizontalScrollTween.scrollTrigger.start;
    //         const scrollEnd = horizontalScrollTween.scrollTrigger.end;
    //         const scrollRange = scrollEnd - scrollStart;
    //         const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
    //         const scrollRatio = targetX / totalScrollableWidth;
    //         const targetScrollY = scrollStart + scrollRange * scrollRatio;

    //         gsap.to(window, {
    //             scrollTo: {
    //                 y: targetScrollY,
    //                 autoKill: false
    //             },
    //             duration: 0.5
    //         });
    //     });
    // });

    // // nach dem zoom automatisch zur ersten epoche scrollen
    // ScrollTrigger.create({
    //     trigger: ".zoom-section",
    //     start: "bottom bottom",
    //     once: true,
    //     onEnter: () => {
    //         const panelIndex = 0;
    //         const targetX = panelIndex * panelWidth;
    //         const scrollStart = horizontalScrollTween.scrollTrigger.start;
    //         const scrollEnd = horizontalScrollTween.scrollTrigger.end;
    //         const scrollRange = scrollEnd - scrollStart;
    //         const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
    //         const scrollRatio = targetX / totalScrollableWidth;
    //         const targetScrollY = scrollStart + scrollRange * scrollRatio;

    //         gsap.to(window, {
    //             scrollTo: {
    //                 y: targetScrollY,
    //                 autoKill: false
    //             },
    //             duration: 1,
    //             ease: "power2.inOut"
    //         });
    //     }
    // });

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


     ScrollTrigger.create({
    trigger: "#steinzeit",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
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
    markers: true,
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
    markers: true,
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
    markers: true,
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

