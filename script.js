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

//Lasse Zukunft

const hg2 = document.querySelector("#hg2");
const uni = document.querySelector("#uni");
const hg = document.querySelector("#hg");
const auto = document.querySelector("#auto");
const auto2 = document.querySelector("#auto2");
const typ = document.querySelector("#typ");
const zukunft = document.querySelector("#zukunft");
const auto3 = document.querySelector("#auto3");
const sb1 = document.querySelector("#sb1");
const sb2 = document.querySelector("#sb2");
const sb3 = document.querySelector("#sb3");
const sb4 = document.querySelector("#sb4");
const sb5 = document.querySelector("#sb5");
const sb6 = document.querySelector("#sb6");
const stuhl = document.querySelector("#stuhl");
const lasse = document.querySelector("#lasse");
const yaz = document.querySelector("#yazguel");
const rom = document.querySelector("#rom");
const stuhl2 = document.querySelector("#stuhl2");
const stuhl3 = document.querySelector("#stuhl3");
const stuhl4 = document.querySelector("#stuhl4");
const nils = document.querySelector("#nils");
const emma = document.querySelector("#emma");
const samedcan = document.querySelector("#samedcan");
const maria = document.querySelector("#maria");
const falco = document.querySelector("#falco");
const adelia = document.querySelector("#adelia");

const totalVH = 40000;
const totalDuration = 400; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
const vhToSec = totalDuration / totalVH;

const tlzukunft = gsap.timeline({
    scrollTrigger: {
      trigger: zukunft,
      start: "top top",
      end: `+=${totalVH}vh`, // wie lange der Scrollbereich sein soll
      pin: true,
      scrub: true,
      markers: true, // nur zur visuellen Kontrolle
    }
  });
  
  tlzukunft
  .to(sb1, { opacity: 1, duration: 1000  * vhToSec}, 800 * vhToSec)
  .to(auto, { left: "-40vw", duration: 2000 * vhToSec }, 2200 * vhToSec)
  .to(sb1, { opacity: 0, duration: 800  * vhToSec}, 3300 * vhToSec)
  .to(sb2, { opacity: 1, duration: 1000  * vhToSec}, 4300 * vhToSec)
  .to(auto3, { left: "-40vw", duration: 4000  * vhToSec}, 4320 * vhToSec)
  .to(sb2, { opacity: 0, duration: 800  * vhToSec}, 7800 * vhToSec)
  .to(auto2, { right: "-40vw", duration: 4500  * vhToSec}, 6140 * vhToSec)
  .to(sb3, { opacity: 1, duration: 1000  * vhToSec}, 8800 * vhToSec)
  .to(sb3, { opacity: 0, duration: 800  * vhToSec}, 14000 * vhToSec)
  .to(sb4, { opacity: 1, duration: 1000  * vhToSec}, 15000 * vhToSec)
  .to(sb4, { opacity: 0, duration: 800  * vhToSec}, 21000 * vhToSec)
  .to(sb5, { opacity: 1, duration: 1000  * vhToSec}, 22000 * vhToSec)
  .to(sb5, { opacity: 0, duration: 800  * vhToSec}, 27000 * vhToSec)
  .to(hg2, { opacity: 1, duration: 1500  * vhToSec}, 28000 * vhToSec)
  .to(sb6, { opacity: 1, duration: 1000  * vhToSec}, 30000 * vhToSec)
  .to(sb6, { opacity: 0, duration: 800  * vhToSec}, 34500 * vhToSec)
  .to(uni, { opacity: 1, duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(stuhl, { opacity: 1, duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(stuhl2, { opacity: 1, duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(stuhl3, { opacity: 1, duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(stuhl4, { opacity: 1, duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(typ, { top:"27vh",right:"34vw",backgroundSize: "25vw 50vh", duration: 2000  * vhToSec}, 35500 * vhToSec)
  .to(lasse, { opacity: 1, duration: 1000  * vhToSec}, 36500 * vhToSec)
  .to(yaz, { opacity: 1, duration: 1000  * vhToSec}, 38000 * vhToSec)
  .to(rom, { opacity: 1, duration: 1000  * vhToSec}, 38000 * vhToSec);

  //Lasse Zukunft Ende