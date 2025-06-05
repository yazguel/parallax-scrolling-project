gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Hole alle 'layer'-Elemente, die jeweils eine Epoche repräsentieren
const layers = gsap.utils.toArray(".layer");
// Hole alle Timeline-Buttons
const timelineItems = document.querySelectorAll(".timeline-item");
// Hole den horizontalen Wrapper
const horizontalWrapper = document.querySelector(".horizontal-wrapper");
// Hole das horizontal-content Element, das sich bewegt
const horizontalContent = document.querySelector(".horizontal-content");

// Konfiguriere die horizontale Scroll-Animation
const horizontalScrollTween = gsap.to(horizontalContent, {
    //x: () => `-${(layers.length * 200 - 100)}vw`, // Gesamte Breite abzüglich einer Viewport-Breite, um das letzte Panel korrekt auszurichten
    x: () => {
    let totalWidth = 0;
      layers.forEach((layer, index) => {
        // Ursprung hat 100vw, alle anderen 200vw
        totalWidth += (index === 0 ? 100 : 200);
      });
      return `-${totalWidth - 100}vw`; // Letzte 100vw bleiben im Viewport
    },
    ease: "none",
    scrollTrigger: {
        id: "horizontalScroll", // Eine ID für diesen ScrollTrigger
        trigger: horizontalWrapper, // Trigger ist der horizontale Wrapper
        start: "top top", // Startet, wenn der obere Rand des horizontalen Wrappers den oberen Rand des Viewports erreicht
        //end: () => `+=${window.innerWidth * layers.length * 2}`, // Scroll-Distanz basierend auf der Gesamtbreite der Panels
        end: () =>`+=${window.innerWidth * layers.length * 2}`,
        scrub: true, // Sanftes Scrubbing der Animation
        pin: true, // Pinnt den Wrapper während des horizontalen Scrolls
        anticipatePin: 1, // Hilft bei einem sanfteren Pinning
        markers: true, // <-- HIER: Aktiviere die Marker für diesen ScrollTrigger
        onUpdate: self => {
    const scrollFraction = self.progress;
    const currentUnit = scrollFraction * totalUnits;

    scrollStops.forEach(stop => {
        const isActive = currentUnit >= stop.startUnit && currentUnit < stop.endUnit;
        timelineItems[stop.index].classList.toggle("active", isActive);
    });
}

    }
});
// Erstelle einen Array mit Startgrenzen in Prozent (0.0 bis 1.0)
let scrollStops = [];
let totalUnits = 0;

// 1 Einheit = 100vw
layers.forEach((layer, index) => {
    const units = index === 0 ? 1 : 2;
    scrollStops.push({ index, startUnit: totalUnits, endUnit: totalUnits + units });
    totalUnits += units;
});
[
  { index: 0, startUnit: 0, endUnit: 1 },   // Ursprung: 1 Seite (100vw)
  { index: 1, startUnit: 1, endUnit: 3 },   // Epoche 1: 2 Seiten (200vw)
  { index: 2, startUnit: 3, endUnit: 5 },   // Epoche 2: 2 Seiten
  { index: 3, startUnit: 5, endUnit: 7 }    // Epoche 3: 2 Seiten
]


// --- Timeline-Klickfunktion ---
timelineItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        // Breite eines Panels (in px)
        const panelWidthPx = window.innerWidth;

        // Anzahl Panels vor dieser Epoche zählen:
        let panelsBefore = 0;
        for (let i = 0; i < index; i++) {
            panelsBefore += (i === 0 ? 1 : 2); // Epoche 0 = 1 Panel, Rest = 2 Panels
        }

        // Ziel-X-Position in px innerhalb der horizontalen Scrollstrecke
        const targetX = panelsBefore * panelWidthPx;

        // ScrollTrigger-Werte holen
        const scrollStart = horizontalScrollTween.scrollTrigger.start;
        const scrollEnd = horizontalScrollTween.scrollTrigger.end;
        const scrollRange = scrollEnd - scrollStart;

        // Gesamtbreite des horizontal scrollbaren Bereichs
        const totalScrollableWidth = horizontalContent.scrollWidth - panelWidthPx;

        // Verhältnis des Zielpunkts zur Gesamtstrecke
        const scrollRatio = targetX / totalScrollableWidth;
        const targetScrollY = scrollStart + scrollRange * scrollRatio;

        // Sanft zum berechneten Scrollpunkt scrollen
        gsap.to(window, {
            scrollTo: {
                y: targetScrollY,
                autoKill: false
            },
            duration: 0.3
        });
    });
});




// Stelle sicher, dass beim Start der Seite der erste Timeline-Punkt aktiv ist
timelineItems[0].classList.add("active");

// Ein ScrollTrigger, der beim Laden der Seite den ersten Punkt aktiv setzt,
// falls man direkt in den horizontalen Bereich springt (z.B. durch Lesezeichen)
// Und um die Timeline zu initialisieren, wenn der horizontale Bereich in den Viewport kommt.
ScrollTrigger.create({
    trigger: horizontalWrapper,
    start: "top top",
    markers: true, // <-- HIER: Aktiviere die Marker für diesen ScrollTrigger
    onEnter: () => {
        // Stelle sicher, dass die Timeline auf den Anfang des horizontalen Bereichs zeigt
        if (horizontalScrollTween.progress() < 0.01) {
            horizontalScrollTween.invalidate().progress(0);
        }
    },
    onLeaveBack: () => {
        // Deaktiviere den aktiven Punkt, wenn man den horizontalen Bereich verlässt
        timelineItems.forEach(btn => btn.classList.remove("active"));
    }
});