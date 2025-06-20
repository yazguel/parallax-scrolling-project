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

// let totalWidthVW = 0; // Verwenden wir einen anderen Namen, um Verwechslungen zu vermeiden
// layers.forEach((layer) => {
//     // Annahme: Ursprung ist 100vw, Antike ist 200vw, andere sind 200vw
//     if (layer.id === "ursprung") { // Oder wie du den Ursprungsbereich identifizierst
//         totalWidthVW += 100;
//     } else if (layer.id === "antike") { // Stelle sicher, dass du dies richtig identifizierst
//         totalWidthVW += 200;
//     } else {
//         totalWidthVW += 200; // Oder was auch immer deine Standardbreite ist
//     }
// });

// const earlierStartAmount = 100; // Wenn du Antike 100vw früher starten willst

// const horizontalScrollTween = gsap.to(horizontalContent, {
//     x: () => `-${(totalWidthVW - 100 + earlierStartAmount)}vw`, // -100 für das letzte Panel, +earlierStartAmount
//     ease: "none",
//     scrollTrigger: {
//         id: "horizontalScroll",
//         trigger: horizontalWrapper,
//         start: "top top",
//         end: () => `+=${(totalWidthVW - 100 + earlierStartAmount) * window.innerWidth / 100}`, // In Pixel umrechnen
//         scrub: true,
//         pin: true,
//         anticipatePin: 1,
//         markers: true,
//         invalidateOnRefresh: true
//     }
// });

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

// ---------------------- PFERDEANIMATION
    let timeout;
    window.addEventListener("scroll", () => {
    clearTimeout(timeout);
    document.querySelector(".pferd-anim").style.opacity = 1;
    document.querySelector(".pferd-stand").style.opacity = 0;

    timeout = setTimeout(() => {
        document.querySelector(".pferd-anim").style.opacity = 0;
        document.querySelector(".pferd-stand").style.opacity = 1;
  }, 180); // 150ms nach dem Scroll endet, wechseln zu Standbild
});

// Animationen für die Wolken in der Antike-Sektion
const antikePanel = document.getElementById("antike");

if (antikePanel) {
    gsap.fromTo(".sky-antike img",
    { x: -200 },
  {
    x: 800,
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
    //pferd scroll
   gsap.fromTo(".pferd-wrapper",
    { x: "-120vw",opacity: 1},
    {
        x: "180vw", // Scrollt bis 250vw rechts vom Viewport (sehr weit raus)
        //opacity: 1, // Wird beim Hereinkommen sichtbar
        ease: "none",
        scrollTrigger: {
            trigger: "#antike",
            containerAnimation: horizontalScrollTween,
            start: "left right", // Startet die Animation früher
            end: "right+=100vw left",      // Endet, wenn #antike 150% seiner Breite links vom Viewport ist (verlängert die Scroll-Dauer)
            scrub: true,
            markers: true,
            onEnter: () => {
                gsap.to(".pferd-wrapper", { opacity: 1, duration: 0.5 }); // Schnell einblenden
                gsap.to(".pferd-anim", { opacity: 0, duration: 0.1 }); // Stelle sicher, dass Lauf-Animation aus ist
                gsap.to(".pferd-stand", { opacity: 1, duration: 0.1 }); // Standbild an
            },
            // Fast Fade-out am ENDE des Bereichs (beim Vorwärts-Scrollen)
            onLeave: () => {
                gsap.to(".pferd-wrapper", { opacity: 0, duration: 0.5 }); // Schnell ausblenden
            },
            // Fast Fade-in beim ZURÜCK-Scrollen in den Bereich
            onEnterBack: () => {
                gsap.to(".pferd-wrapper", { opacity: 1, duration: 0.5 }); // Schnell einblenden
                gsap.to(".pferd-anim", { opacity: 0, duration: 0.1 });
                gsap.to(".pferd-stand", { opacity: 1, duration: 0.1 });
            },
            // Fast Fade-out beim ZURÜCK-Scrollen aus dem Bereich
            onLeaveBack: () => {
                gsap.to(".pferd-wrapper", { opacity: 0, duration: 0.5 }); // Schnell ausblenden
            }
        }
    }
   )

    // pferd links rechts realistisch movement
    let lastX = 0;
    const pferd = document.querySelector(".pferd-wrapper");

    // Animationsverfolgung: prüfe auf Richtungswechsel
    gsap.ticker.add(() => {
    const matrix = window.getComputedStyle(pferd).transform;

    if (matrix && matrix !== "none") {
        const values = matrix.split('(')[1].split(')')[0].split(',');
        const currentX = parseFloat(values[4]);

        if (currentX > lastX + 1) {
        // Scrollt nach rechts
        gsap.set(pferd, { scaleX: -1 });
        } else if (currentX < lastX - 1) {
        // Scrollt nach links
        gsap.set(pferd, { scaleX: 1 });
        }

        lastX = currentX;
    }
    });


    // const pferdTimeline = gsap.timeline({
    // scrollTrigger: {
    //     trigger: antikePanel,
    //     containerAnimation: horizontalScrollTween,
    //     start: "left right", // Scroll beginnt, wenn Antike von rechts kommt
    //     end: "right left",   // Scroll endet, wenn Antike ganz links ist
    //     scrub: 1,
    //     // markers: true
    // }
    // });
   

    // --- SCHWERT Animation ---
        ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=80% center", // Startet
            end: "30% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', 
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo(".schwert",
                {
                    top: "-20%", // Startet über dem Bildschirm
                    opacity: 0
                },
                {
                    top: "61%", // Zielposition (z.B. am Pferd)
                    opacity: 1,
                    duration: 0.8, // Schnell einblenden
                    ease: "back.out(2)"
                }
            ),
            onLeaveBack: () => gsap.to(".schwert", {
                top: "20%", // Geht wieder nach oben
                opacity: 0,
                duration: 0.3, // Schnell ausblenden
                ease: "power1.in"
            })
        });


    // --- SPRECHBLASE Animation (antike-sprechblase) ---
        ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=70% center", // Startet etwas früher als das Schwert
            end: "left+=30% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo(".pixel-sprechblase_a",
                {
                    opacity: 0,
                    y: 20 // Startet leicht unterhalb und wird hochbewegt
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6, // Schnell einblenden
                    ease: "power2.out"
                }
            ),
            onLeaveBack: () => gsap.to(".pixel-sprechblase_a", {
                opacity: 0,
                y: 20,
                duration: 0.3, // Schnell ausblenden
                ease: "power1.in"
            })
        });

 // INFO1 Animation
ScrollTrigger.create({
  trigger: '#antike',
  containerAnimation: horizontalScrollTween,
  start: 'left+=30% center',
  end: 'left+=40% center',
  toggleActions: 'play none none reverse',
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo('#antike .info1_a',
    {
      bottom: '-100px',
      opacity: 0
    },
    {
      bottom: '63%',
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(2)'
    }
  ),
  onLeaveBack: () => gsap.to('#antike .info1_a', {
    bottom: '-100px',
    opacity: 0,
    duration: 0.4,
    ease: 'power1.in'
  })
});

// INFO2 Animation
ScrollTrigger.create({
  trigger: '#antike',
  containerAnimation: horizontalScrollTween,
  start: 'left+=50% center',
  end: 'left+=60% center',
  toggleActions: 'play none none reverse',
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo('#antike .info2_a',
    {
      bottom: '-100px',
      opacity: 0
    },
    {
      bottom: '63%',
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(2)'
    }
  ),
  onLeaveBack: () => gsap.to('#antike .info2_a', {
    bottom: '-100px',
    opacity: 0,
    duration: 0.4,
    ease: 'power1.in'
  })
});

// INFO3 Animation
ScrollTrigger.create({
  trigger: '#antike',
  containerAnimation: horizontalScrollTween,
  start: 'left+=110% center',
  end: 'left+=115% center',
  toggleActions: 'play none none reverse',
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo('#antike .info3_a',
    {
      bottom: '-100px',
      opacity: 0
    },
    {
      bottom: '20%',
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(2)'
    }
  ),
  onLeaveBack: () => gsap.to('#antike .info3_a', {
    bottom: '-100px',
    opacity: 0,
    duration: 0.4,
    ease: 'power1.in'
  })
});

// INFO4 Animation
ScrollTrigger.create({
  trigger: '#antike',
  containerAnimation: horizontalScrollTween,
  start: 'left+=120% center',
  end: 'left+=130% center',
  toggleActions: 'play none none reverse',
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo('#antike .info4_a',
    {
      bottom: '-100px',
      opacity: 0
    },
    {
      bottom: '5%', //ziel
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(2)'
    }
  ),
  onLeaveBack: () => gsap.to('#antike .info4_a', {
    bottom: '-100px',
    opacity: 0,
    duration: 0.4,
    ease: 'power1.in'
  })
});


}