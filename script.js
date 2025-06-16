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
        left: "200vw", // Bewegung nach rechts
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