gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

window.addEventListener("DOMContentLoaded", () => {

  const zoomTarget = document.querySelector(".zoom-target"); 

  // timeline für den ursprungsabschnitt (sprechblase, charakterwechsel, zoom)
  const zoomTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".zoom-section", // trigger ist der ursprungsbereich
      start: "top top",         // startpunkt ganz oben
      end: "+=700%",           // länge der scrollanimation
      scrub: true,              // synchron zur scrollposition
      pin: true,                // section bleibt fixiert
      anticipatePin: 1,          // verhindert layout-sprünge
      markers: false,
    }
  });

  zoomTimeline
    //  Sprechblase & Infoboxen einblenden
    .fromTo(".ursprung-sprechblase", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 })
    .fromTo(".ursprung-info1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.5")
    .fromTo(".ursprung-info2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.5")

    //  Erste Sprechblase verschwindet – neuer Text kommt
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Uga uga! Wir konnten noch keine Werkzeuge benutzen.";
    })

    //  Char1 verschwindet, Char2 erscheint mit Pop-Effekt
    .to(".char1", { opacity: 0, duration: 0.8 }, "+=0.8")
    .fromTo(".char2",
      { scale: 0, opacity: 1 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
      "<+0.2"
    )

    //  Sprechblase mit neuem Text erscheint
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    //  Nächster Text nach längerer Wartezeit
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Sondern nur Steine!";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    //  Noch ein Textwechsel
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Erst später konnten wir Werkzeuge benutzen.";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    //  Weiterer Text
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Willst du wissen, wie wir dazu kamen?";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    //  Noch ein letzter Zwischensatz
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Ich erzähle es dir.";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

    //  Char2 verschwindet, Char3 kommt ins Bild
    .to(".char2", { opacity: 0, duration: 0.8 }, "+=1")
    .fromTo(".char3",
      { scale: 0, opacity: 1 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
      "<+0.2"
    )

    //  Finaler Sprechblasen-Text
    .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=4")
    .add(() => {
      document.querySelector(".ursprung-sprechblase").innerText = "Wir machen eine Zeitreise!";
    })
    .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })


    // zoom in die höhle
   .to(".zoom-target", {
      scale: 15,                      // starker Zoom
      x: 1200,                        // an Höhlenposition anpassen
      y: -800,
      transformOrigin: "center center",
      ease: "power1.inOut",           // weicheres Timing
      duration: 5                  // langsamerer Zoom (vorher: 1)
    }, "+=1")

    // alles ausblenden
    .to([".ursprung-sprechblase", ".ursprung-info1", ".ursprung-info2", ".char3"], {
      opacity: 0,
      duration: 0.5
    }, "<+0.5")

    //  Overlay-Fade erscheint
    .to(".zoom-fade-layer", {
      opacity: 1,
      duration: 1,
      ease: "power1.inOut"
    }, "+=0.5") // leicht verzögert nach Ausblenden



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

  // unsichtbarer spacer, damit man überhaupt scrollen kann
  const spacer = document.createElement("div");
  spacer.style.height = `${totalScroll + 1500}px`;
  document.body.appendChild(spacer);
});
