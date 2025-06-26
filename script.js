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
//------------------Antike-------------------------------------------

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

    // Spacer unten
    const spacer = document.createElement("div");
    spacer.style.height = `${totalScroll + 1500}px`;
    document.body.appendChild(spacer);


//-----------------------------Antike------------------------------------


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
    { x: "-90vw", opacity: 1}, // Startet 
    {
        x: "200vw", 
        opacity: 1, // Wird beim Hereinkommen sichtbar
        ease: "none",
        scrollTrigger: {
            trigger: "#antike",
            containerAnimation: horizontalScrollTween,
            start: "left right", 
            end: "right+=100vw left",    
            scrub: true,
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

    // --- SCHWERT Animation ---
       ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=23% center", // Startet
            end: "left+=25% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', 
            invalidateOnRefresh: true,
            onEnter: () => {
                const tl = gsap.timeline();

                tl.fromTo(".schwert",
                {
                    top: "-20%",
                    opacity: 0
                },
                {
                    top: "60%",
                    opacity: 1,
                    duration: 0.6,
                    ease: "back.out(2)"
                }
                )
                .to(".schwert", {
                top: "20%",           // oder wieder höher wie "-20%" wenn du willst
                opacity: 0,
                duration: 0.4,
                ease: "power1.in"
                }, "+=3"); // Wartezeit, bevor es verschwindet 
            },
            onLeaveBack: () => gsap.to(".schwert", {
                top: "-20%", // Geht wieder nach oben
                opacity: 0,
                duration: 0.3, // Schnell ausblenden
                ease: "power1.in"
            })
        });
    

// --- SPRECHBLASE Animation (antike-sprechblase) ---
        ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=20% center", // Startet etwas früher als das Schwert
            end: "left+=80% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
            invalidateOnRefresh: true,
            onEnter: () => {
                const tl = gsap.timeline();

                tl.fromTo(".antike-sprechblase",
                {
                    opacity: 0,
                    y: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: "power2.out"
                }
                )
                .to(".antike-sprechblase", {
                opacity: 0,
                y: 20,
                duration: 0.4,
                ease: "power1.in"
                }, "+=5"); // ⏱️ bleibt 3 Sekunden sichtbar
            },
            onLeaveBack: () => gsap.to(".antike-sprechblase", {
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
    start: 'left+=25% center',
    end: 'left+=60% center',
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
    start: 'left+=30% center',
    end: 'left+=60% center',
    toggleActions: 'play none none reverse',
    invalidateOnRefresh: true,
    onEnter: () => gsap.fromTo('#antike .info2_a',
        {
        bottom: '-100px',
        opacity: 0
        },
        {
        bottom: '53%',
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
    start: 'left+=70% center',
    end: 'left+=100% center',
    toggleActions: 'play none none reverse',
    invalidateOnRefresh: true,
    onEnter: () => gsap.fromTo('#antike .info3_a',
        {
        bottom: '-100px',
        opacity: 0
        },
        {
        bottom: '64%',
        opacity: 1,
        duration: 0.6,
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
    start: 'left+=75% center',
    end: 'left+=100% center',
    toggleActions: 'play none none reverse',
    invalidateOnRefresh: true,
    onEnter: () => gsap.fromTo('#antike .info4_a',
        {
        bottom: '-100px',
        opacity: 0
        },
        {
        bottom: '52%', //ziel
        opacity: 1,
        duration: 0.6,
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

  } //-----------------------------Antike ende ------------------------------------
}); //scroll ende
