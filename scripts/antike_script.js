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
            markers: false,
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
            markers: false,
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
            markers: false,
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
                }, "+=5"); // Wartezeit, bevor es verschwindet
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
            markers: false,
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
                }, "+=6"); // bleibt 6 Sekunden sichtbar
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
    markers: false,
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
    markers: false,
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
    markers: false,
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
    markers: false,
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

   //-----------------------------Antike ende ------------------------------------
