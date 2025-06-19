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

   gsap.fromTo(".pferd-wrapper",
    { x: "-120vw", opacity: 1}, // Startet 100vw links vom Viewport, unsichtbar
    {
        x: "180vw", // Scrollt bis 250vw rechts vom Viewport (sehr weit raus)
        opacity: 1, // Wird beim Hereinkommen sichtbar
        ease: "none",
        scrollTrigger: {
            trigger: "#antike",
            containerAnimation: horizontalScrollTween,
            start: "left right", // Startet die Animation früher
            end: "right+=100vw left",      // Endet, wenn #antike 150% seiner Breite links vom Viewport ist (verlängert die Scroll-Dauer)
            scrub: true,
             markers: true
        }
    }
   )
    // pferd links rechts movement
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
        top: "-20%",   // Startposition über dem Bildschirm
        opacity: 0     // Unsichtbar am Anfang
    },
    {
        top: "62%",    // Zielposition beim Pferd
        opacity: 1,    // Wird eingeblendet
        ease: "power2.out",
        scrollTrigger: {
        trigger: "#antike",
        containerAnimation: horizontalScrollTween,
        start: "left+=20% 60%",      // Eintreten
        end: "left+=20% 5%",       // Früh nach unten bewegen
        scrub: true,
        markers: true          // Marker zum Testen aktivieren
        }
    }
    );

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

    gsap.fromTo(".pixel-sprechblase_a",
    { opacity: 0, y: 20 },
    {
        opacity: 1,
        y: 0,
        duration: 0.5,
        scrollTrigger: {
        trigger: antikePanel,
        containerAnimation: horizontalScrollTween,
        start: "left right",
        end: "left right",
        toggleActions: "play none none reverse",
        // markers: true
        }
    });

    
// ---pinning---
const antikeStoryTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".story-antike",
    containerAnimation: horizontalScrollTween,
    start: "left+=30% right",
    end: "+=300%",            // Länge der Szene
    scrub: true,
    pin: true,
    anticipatePin: 1,
    markers: true
  }
});

antikeStoryTimeline
  .fromTo(".pixel-sprechblase_a", 
    { opacity: 0, y: 20 }, 
    { opacity: 1, y: 0, duration: 0.5 }
  )
  .fromTo(".info1_a", 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.5 }, "+=0.3"
  )
  .fromTo(".info2_a", 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.5 }, "+=0.3"
  )
  .to([".pixel-sprechblase_a", ".info1_a", ".info2_a"], 
    { opacity: 0, duration: 0.5 }, "+=1"
  )
  .add(() => {
    document.querySelector(".pixel-sprechblase_a").innerText = "Wir hatten schon gepflasterte Straßen!";
  })
  .to(".pixel-sprechblase_a", 
    { opacity: 1, duration: 0.5 }
  )
  .to(".pixel-sprechblase_a", 
    { opacity: 0, duration: 0.3 }, "+=1.5"
  )
  .add(() => {
    document.querySelector(".pixel-sprechblase_a").innerText = "Heute darf jeder wählen!";
  })
  .to(".pixel-sprechblase_a", 
    { opacity: 1, duration: 0.5 }
  );



}