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

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

window.addEventListener("DOMContentLoaded", () => {
    // Himmel bewegt sich nach oben
    gsap.to("#sky", {
        scrollTrigger: {
            trigger: "#sky",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        },
        y: "-100vh"
    });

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
    // Zoom auf Höhle
    gsap.to(".zoom-target", {
        scale: 4,
        x: 300,     // weiter nach rechts
        y: -150,    // nach oben verschieben (negativer Wert!)
        transformOrigin: "center center",
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".zoom-section",
            start: "top+=150 top",
            end: "+=1000",
            scrub: true,
            pin: true,
            anticipatePin: 1
        }
    });

    // Elemente am Ende des Zooms ausblenden
    gsap.to([".jungle-character", ".pixel-sprechblase", ".info1", ".info2"], {
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".zoom-section",
            start: "center center", // << früherer Startpunkt
            end: "bottom top",
            scrub: true
        }
    });


    // horizontale scroll-logik vorbereiten
    const horizontalSection = document.querySelector(".horizontal-scroll-section");
    // alle slides (also epochen) in ein array holen
    const slides = document.querySelectorAll(".horizontal-slide");
    // gesamter scrollweg berechnen: (anzahl - 1) * bildschirmbreite
    const totalScroll = window.innerWidth * (slides.length - 1);

    // animiere die horizontale bewegung beim scrollen
    gsap.to(horizontalSection, {
        x: `-${totalScroll}px`,            // bewege container nach links
        ease: "none",                      // keine easing kurve
        scrollTrigger: {
            trigger: ".horizontal-wrapper",  // startet wenn horizontale section beginnt
            start: "top top",                // oben im viewport
            end: `+=${totalScroll}`,         // so lang wie gesamter scrollbereich
            scrub: true,                     // bewegt sich mit dem scrollen
            pin: true,                       // fixiert den bereich beim scrollen

            // aktualisiert den aktiven punkt in der timeline
            onUpdate: self => {
                // berechne, welcher slide gerade aktiv ist basierend auf scrollfortschritt
                const index = Math.round(self.progress * (slides.length - 1));
                // für jeden punkt in der timeline:
                document.querySelectorAll(".timeline-item").forEach((el, i) => {
                    // setze die klasse "active", wenn aktueller index übereinstimmt
                    el.classList.toggle("active", i === index);
                });
            }
        }
    });


    // Scroll zu Abschnitt bei Klick auf Timeline
    document.querySelectorAll(".timeline-item").forEach(item => {
        item.addEventListener("click", () => {
            const index = parseInt(item.dataset.index);
            const panelWidth = window.innerWidth;
            const scrollTo = document.querySelector(".horizontal-scroll-section").offsetTop + index * panelWidth;

            gsap.to(window, {
                scrollTo: scrollTo,
                duration: 1.2,
                ease: "power2.inOut"
            });
        });
    });





//Parallax Layer
const layer = document.querySelector('#steinzeit .STP-layer');

gsap.to(layer, {
    xPercent: -30,
    ease: 'none',
    scrollTrigger: {
        trigger: '#steinzeit ',
        start: 'left center+=20',
        end: 'left+=7300 center+=10',
        scrub: true,
        markers: true,
    }
});


// Character
const runner    = document.querySelector('#steinzeit .runner');

gsap.fromTo(runner, { x: 0 }, {
    x: totalScroll,
    ease: 'none',
    scrollTrigger: {
        trigger: '#steinzeit ',
        start: 'left center',
        end: () => totalScroll + 'center right',
        scrub: true,
        markers: true,
        invalidateOnRefresh:true
    }
});


//axt
ScrollTrigger.create({
    trigger: '#steinzeit',
    start:  'bottom+=250 center+=-60',
    end:    'bottom+=1800 center+=-60',
    markers: {
        startColor:  "#51cfe0",  // Farbe für "start"-Label (oben/links)
        endColor:    "#de58dc", // Farbe für "end"-Label (unten/rechts)
        fontSize:    "14px",     // Schriftgröße der Marker-Labels
        indent:      20,         // Abstand vom linken Rand der Seite
        fontWeight: "bold"       // Schriftgewicht der Marker-Labels
    },
    invalidateOnRefresh:true,
    onEnter: () => gsap.fromTo('#steinzeit .axt',
        {
            bottom: '-150px',
            opacity: 0
        },
        {
            bottom: '30%',
            opacity: 1,
            duration: 1,
            ease: 'power4.out'
        }
    ),
    onLeaveBack: () => gsap.to('#steinzeit .axt', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    })
});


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


//uhr
ScrollTrigger.create({

    trigger: '#steinzeit',
    start:  'bottom+=3600 center+=-500',
    end:    'bottom+=6300 center+=-650',
    invalidateOnRefresh:true,
    markes: false,
    markers: {
        startColor:  "#6ae051",  // Farbe für "start"-Label (oben/links)
        endColor:    "#de586c", // Farbe für "end"-Label (unten/rechts)
        fontSize:    "14px",     // Schriftgröße der Marker-Labels
        indent:      20,         // Abstand vom linken Rand der Seite
        fontWeight: "bold"       // Schriftgewicht der Marker-Labels
    },
    onEnter: () => gsap.fromTo('#steinzeit .transition1',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
    ),

    onLeave: () => gsap.to('#steinzeit .transition1', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    }),
    onEnterBack: () => {
        gsap.fromTo('#steinzeit .transition1',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
        );
    },
    onLeaveBack: () => {
        gsap.to('#steinzeit .transition1', {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            ease: 'power1.in'
        });
    }

});



//textfeld
    ScrollTrigger.create({
        trigger: '#steinzeit',
        start:  'bottom+=250 center+=-60',
        end:    'bottom+=250 center+=-60',
        markers: {
            id: "Textfeld",
            startColor:  "#517ae0",  // Farbe für "start"-Label (oben/links)
            endColor:    "#58de77", // Farbe für "end"-Label (unten/rechts)
            fontSize:    "14px",     // Schriftgröße der Marker-Labels
            indent:      20,         // Abstand vom linken Rand der Seite
            fontWeight: "bold"       // Schriftgewicht der Marker-Labels
        },
        onEnter: () => gsap.fromTo('#steinzeit .textfeld',
            {
                bottom: '-150px',
                opacity: 0
            },
            {
                bottom: '30%',
                opacity: 1,
                duration: 0.8,
                ease: 'back.out(2)'
            }
        ),
        onLeaveBack: () => gsap.to('#steinzeit .textfeld', {
            bottom: '-150px',
            opacity: 0,
            duration: 0.5,
            ease: 'power1.in'
        })
    });

//textfeld2
ScrollTrigger.create({

    trigger: '#steinzeit',
    start:  'bottom+=2000 center+=-200',
    end:    'bottom+=2000 center+=-200',
    markers: {
        startColor:  "#edf2ff",  // Farbe für "start"-Label (oben/links)
        endColor:    "#887a7a", // Farbe für "end"-Label (unten/rechts)
        fontSize:    "14px",     // Schriftgröße der Marker-Labels
        indent:      20,         // Abstand vom linken Rand der Seite
        fontWeight: "bold"       // Schriftgewicht der Marker-Labels
    },
    invalidateOnRefresh:true,
    onEnter: () => gsap.fromTo('#steinzeit .textfeld2',
        {
            bottom: '-150px',
            opacity: 0
        },
        {
            bottom: '30%',
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(2)'
        }
    ),
    onLeaveBack: () => gsap.to('#steinzeit .textfeld2', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    })
});


    // Spacer unten
    const spacer = document.createElement("div");
    spacer.style.height = `${totalScroll + 1500}px`;
    document.body.appendChild(spacer);
});

