gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  window.addEventListener("DOMContentLoaded", () => {

    // zoom-effekt auf die höhle
    gsap.to(".zoom-target", {
      scale: 4,                     // vierfache vergrößerung der höhle
      x: 300,                       // leichte verschiebung nach rechts
      y: -150,                      // verschiebung nach oben
      transformOrigin: "center center",  // skalierung erfolgt vom zentrum aus
      ease: "power2.out",               // weiche beschleunigung
      scrollTrigger: {
        trigger: ".zoom-section",       // auslöser ist der gesamte dschungel-abschnitt
        start: "top+=150 top",          // startet 150px nach dem oberen rand
        end: "+=1000",                  // animation geht über 1000px scrollweg
        scrub: true,                    // scrollbasiertes animieren
        pin: true,                      // section bleibt fixiert während animation
        anticipatePin: 1               // verhindert springendes layout beim pin
      }
    });

    // blende elemente wie sprechblase, character und infoboxen aus
    gsap.to([".jungle-character", ".ursprung-sprechblase", ".ursprung-info1", ".ursprung-info2"], {
      opacity: 0,                        // transparenz auf 0 setzen
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".zoom-section",        // innerhalb des dschungel-abschnitts
        start: "center center",          // startet in der mitte der section
        end: "bottom top",               // endet wenn die section den oberen viewport verlässt
        scrub: true                      // abhängig vom scrollverlauf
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

    // bei klick auf timeline-item wird zum entsprechenden abschnitt gescrollt
    document.querySelectorAll(".timeline-item").forEach(item => {
      item.addEventListener("click", () => {
        const index = parseInt(item.dataset.index);
        const panelWidth = window.innerWidth;
        const scrollTo = document.querySelector(".horizontal-wrapper").offsetTop + index * panelWidth;

        gsap.to(window, {
          scrollTo: scrollTo,
          duration: 1.2,
          ease: "power2.inOut"
        });
      });
    });

    // füge unsichtbaren abstand unten hinzu, damit alles gescrollt werden kann
    const spacer = document.createElement("div");
    // höhe ist gesamter scrollbereich plus extra platz für den zoom
    spacer.style.height = `${totalScroll + 1500}px`;
    document.body.appendChild(spacer);
  });