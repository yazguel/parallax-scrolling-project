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
            scrub:true,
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



//----------------------------Steinzeit anfang----------------------------------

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
    x: totalScroll ,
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
        end:    'bottom+=300 center+=-60',
        toggleActions: 'play none none reverse',
        invalidateOnRefresh:true,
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
    end:    '+=1',
    toggleActions: 'play none none reverse',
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
//---------------------------Steinzeit ende ------------------------------

    // Spacer unten
    const spacer = document.createElement("div");
    spacer.style.height = `${totalScroll + 1500}px`;
    document.body.appendChild(spacer);
});

//antike
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Hole alle 'layer'-Elemente, die jeweils eine Epoche repräsentieren
const layers = gsap.utils.toArray(".layer");
// Hole alle Timeline-Buttons
const timelineItems = document.querySelectorAll(".timeline-item");
// Hole den horizontalen Wrapper (der gepinnt wird)
const horizontalWrapper = document.querySelector(".horizontal-wrapper");
// Hole das horizontal-content Element, das sich bewegt
const horizontalContent = document.querySelector(".horizontal-content");

// Berechne die Gesamtbreite der horizontalen Inhalte für den Scroll-Endpunkt
let totalUnits = 0;
layers.forEach((layer, index) => {
    // Ursprung hat 100vw, alle anderen 200vw
    totalUnits += (index === 0 ? 1 : 2);
});

// Konfiguriere die horizontale Scroll-Animation
const horizontalScrollTween = gsap.to(horizontalContent, {
    x: () => `-${(totalUnits - 1) * 100}vw`, // Gesamtbreite in vw abzüglich einer Viewport-Breite, um das letzte Panel korrekt auszurichten
    ease: "none",
    scrollTrigger: {
        id: "horizontalScroll", // Eine ID für diesen ScrollTrigger
        trigger: horizontalWrapper, // Trigger ist der horizontale Wrapper
        start: "top top", // Startet, wenn der obere Rand des horizontalen Wrappers den oberen Rand des Viewports erreicht
        end: () => `+=${window.innerWidth * (totalUnits -1) * 1}`, // Scroll-Distanz basierend auf der Gesamtbreite der Panels
        scrub: true, // Sanftes Scrubbing der Animation
        pin: true, // Pinnt den Wrapper während des horizontalen Scrolls
        anticipatePin: 1, // Hilft bei einem sanfteren Pinning
        //markers: true, // Zum Debuggen: Zeigt ScrollTrigger Marker an
        onUpdate: self => {
            const scrollFraction = self.progress;
            // Berechne, welcher "Einheit" des horizontalen Scrolls wir uns befinden
            const currentUnit = scrollFraction * totalUnits;

            // Aktualisiere die aktiven Timeline-Elemente
            timelineItems.forEach((item, i) => {
                let startUnit = 0;
                for (let j = 0; j < i; j++) {
                    startUnit += (j === 0 ? 1 : 2);
                }
                const endUnit = startUnit + (i === 0 ? 1 : 2);

                const isActive = currentUnit >= startUnit && currentUnit < endUnit;
                item.classList.toggle("active", isActive);
            });
        }
    }
});

// --- Timeline-Klickfunktion ---
timelineItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        let panelsBefore = 0;
        for (let i = 0; i < index; i++) {
            panelsBefore += (i === 0 ? 1 : 2); // Epoche 0 = 1 Panel, Rest = 2 Panels
        }

        // Berechne die Ziel-X-Position in vw für den horizontalContent
        const targetX_vw = panelsBefore * 100;

        // Die Gesamtbreite des horizontal scrollbaren Inhalts (in vw)
        const totalScrollableWidth_vw = (totalUnits - 1) * 100;

        // Das Verhältnis der Ziel-X-Position zur Gesamtbreite
        const scrollRatio = targetX_vw / totalScrollableWidth_vw;

        // Berechne den Ziel-ScrollY-Wert
        const scrollStart = horizontalScrollTween.scrollTrigger.start;
        const scrollEnd = horizontalScrollTween.scrollTrigger.end;
        const scrollRange = scrollEnd - scrollStart;
        const targetScrollY = scrollStart + scrollRange * scrollRatio;

        // Sanft zum berechneten Scrollpunkt scrollen
        gsap.to(window, {
            scrollTo: {
                y: targetScrollY,
                autoKill: false // Wichtig, um nicht zu früh abzubrechen
            },
            duration: 0.8, // Längere Dauer für sanfteres Scrollen
            ease: "power2.inOut"
        });
    });
});


// Initialisiere den ersten Timeline-Punkt als aktiv
timelineItems[0].classList.add("active");

// Ein ScrollTrigger, der die Timeline beim Betreten des horizontalen Bereichs initialisiert
ScrollTrigger.create({
    trigger: horizontalWrapper,
    start: "top top",
    // markers: true,
    onEnter: () => {
        // Stelle sicher, dass die Timeline auf den Anfang des horizontalen Bereichs zeigt
        if (horizontalScrollTween.progress() < 0.01) {
            timelineItems.forEach((item, i) => item.classList.toggle("active", i === 0));
        }
    },
    onLeaveBack: () => {
        // Deaktiviere den aktiven Punkt, wenn man den horizontalen Bereich verlässt
        timelineItems.forEach(btn => btn.classList.remove("active"));
        // Optional: Setze einen speziellen Zustand für den vertikalen Bereich, wenn gewünscht
    }
});

// Animationen für die Wolken in der Antike-Sektion
const antikePanel = document.getElementById("antike");

if (antikePanel) {
    gsap.fromTo(".sky-antike img",
    { x: () => -200
    },
    {
        x: () => 800,
        ease: "none",
        scrollTrigger: {
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left right",
            end: "right left",
            scrub: true,
            // markers: true
        }
    }
    );

   gsap.fromTo(".pferd",
    { x: -400, opacity: 1, duration: 0.1}, // Startet 100vw links vom Viewport, unsichtbar
    {
        x: "200vw", // Scrollt bis 250vw rechts vom Viewport (sehr weit raus)
        opacity: 1, // Wird beim Hereinkommen sichtbar
        ease: "none",
        scrollTrigger: {
            trigger: "#antike",
            containerAnimation: horizontalScrollTween,
            start: "left right", // Startet die Animation früher
            end: "right 50%",      // Endet, wenn #antike 150% seiner Breite links vom Viewport ist (verlängert die Scroll-Dauer)
            scrub: true,
            // markers: true
        }
    }
).to(".pferd", {opacity: 0, duration: 0.1}, "<-=0.1"); // Fügt einen Fade-Out kurz vor Ende hinzu


    gsap.to(".pferd", {
        left: "100vw", // Bewegung nach rechts
        opacity: 0, 
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left right",
            end: "right right",
            scrub: 1
        }
    });  

    const pferdTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: antikePanel,
        containerAnimation: horizontalScrollTween,
        start: "left right", // Scroll beginnt, wenn Antike von rechts kommt
        end: "right left",   // Scroll endet, wenn Antike ganz links ist
        scrub: 1,
        // markers: true
    }
    });

    gsap.fromTo(".schwert",
  {
    top: "-30%",   // Startposition über dem Bildschirm
    opacity: 0     // Unsichtbar am Anfang
  },
  {
    top: "60%",    // Zielposition beim Pferd
    opacity: 1,    // Wird eingeblendet
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#antike",
      containerAnimation: horizontalScrollTween,
      start: "left 5%",      // Früh beim Eintreten
      end: "left 20%",       // Früh nach unten bewegen
      scrub: true,
      markers: true          // Marker zum Testen aktivieren
    }
  }
);
       gsap.to(".stimmzettel", {
        y: 100, // Bewegung nach oben
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left 20%", // Startet, wenn das Panel zu 70% hereingescrollt ist
            end: "left 90%", // Endet, wenn das Panel zu 30% hereingescrollt ist
            scrub: 1
        }
    });

    // Timeline für Antike-Infoboxen und Sprechblase
    const antikeTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#antike",
            containerAnimation: horizontalScrollTween,
            start: "left right",       // Früh anfangen
            end: "right 70%",         // Spätestens hier fertig sein
            scrub: false,            // Einmal abspielen statt mit scroll verknüpft
            // markers: true
    }
    });

    ScrollTrigger.create({
        trigger: "#antike",
        containerAnimation: horizontalScrollTween,
        start: "left right",
        end: "left 40%",
        scrub: false,
        onEnter: () => {
            gsap.fromTo(".info1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 });
            gsap.fromTo(".info2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.3 });
            gsap.fromTo(".pixel-sprechblase", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 });
        },
        onLeaveBack: () => {
            gsap.to([".info1", ".info2", ".pixel-sprechblase"], { opacity: 0, y: 30, duration: 0.5 });
        }
    });

}