
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

ScrollTrigger.matchMedia({

    /*****************************************************
     *                      1230px
     *                   ▼▼▼▼▼▼▼▼▼▼▼▼
     *             Anpassung an Bildschirmgröße
     *                   ▼▼▼▼▼▼▼▼▼▼▼▼
     *
     *   Hier beginnt der Abschnitt zur Anpassung der
     *   Trigger je nach Bildschirmgröße oder Auflösung.
     *
     *****************************************************/

    "(min-width:1300px) and (max-width:1999px)": () => {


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
/*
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

*/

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
            invalidateOnRefresh:true,
            markers: {
                startColor:  "#3fb1b1",  // Farbe für "start"-Label (oben/links)
                endColor:    "#887a7a", // Farbe für "end"-Label (unten/rechts)
                fontSize:    "14px",     // Schriftgröße der Marker-Labels
                indent:      20,         // Abstand vom linken Rand der Seite
                fontWeight: "bold"       // Schriftgewicht der Marker-Labels
            },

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

    },






    /*****************************************************
     *                      2000px
     *                   ▼▼▼▼▼▼▼▼▼▼▼▼
     *             Anpassung an Bildschirmgröße
     *                   ▼▼▼▼▼▼▼▼▼▼▼▼
     *
     *   Hier beginnt der Abschnitt zur Anpassung der
     *   Trigger je nach Bildschirmgröße oder Auflösung.
     *
     *****************************************************/
    "(min-width:2000px) and (max-width:3639px)": () => {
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


        // axt
        ScrollTrigger.create({
            trigger: '#steinzeit',
            start:  'bottom+=250 center+=-60',
            end:    'bottom+=1800 center+=-60',
            markers: {
                startColor: "#51cfe0",
                endColor:   "#de58dc",
                fontSize:   "14px",
                indent:     20,
                fontWeight: "bold"
            },
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo('#steinzeit .axt',
                { bottom: '-150px', opacity: 0 },
                { bottom: '30%',    opacity: 1, duration: 1, ease: 'power4.out' }
            ),
            onLeaveBack: () => gsap.to('#steinzeit .axt', {
                bottom: '-150px', opacity: 0, duration: 0.5, ease: 'power1.in'
            })
        });

        // uhr
        ScrollTrigger.create({
            trigger: '#steinzeit',
            start:  'bottom+=4900 center+=-750',
            end:    'bottom+=7600 center+=-900',
            invalidateOnRefresh: true,
            markers: {
                startColor: "#6ae051",
                endColor:   "#de586c",
                fontSize:   "14px",
                indent:     20,
                fontWeight: "bold"
            },
            onEnter: () => gsap.fromTo('#steinzeit .transition1',
                { opacity: 0, scale: 0 },
                { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
            ),
            onLeave: () => gsap.to('#steinzeit .transition1', {
                bottom: '-150px', opacity: 0, duration: 0.5, ease: 'power1.in'
            }),
            onEnterBack: () => gsap.fromTo('#steinzeit .transition1',
                { opacity: 0, scale: 0 },
                { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
            ),
            onLeaveBack: () => gsap.to('#steinzeit .transition1', {
                opacity: 0, scale: 0, duration: 0.5, ease: 'power1.in'
            })
        });

        // textfeld
        ScrollTrigger.create({
            trigger: '#steinzeit',
            start:  'bottom+=250 center+=-60',
            end:    'bottom+=300 center+=-60',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
            markers: {
                id:         "Textfeld",
                startColor: "#517ae0",
                endColor:   "#58de77",
                fontSize:   "14px",
                indent:     20,
                fontWeight: "bold"
            },
            onEnter: () => gsap.fromTo('#steinzeit .textfeld',
                { bottom: '-150px', opacity: 0 },
                { bottom: '30%',    opacity: 1, duration: 0.8, ease: 'back.out(2)' }
            ),
            onLeaveBack: () => gsap.to('#steinzeit .textfeld', {
                bottom: '-150px', opacity: 0, duration: 0.5, ease: 'power1.in'
            })
        });

        // textfeld2
        ScrollTrigger.create({
            trigger: '#steinzeit',
            start:  'bottom+=3000 center+=-200',
            end:    '+=1',
            toggleActions: 'play none none reverse',
            markers: {
                startColor: "#edf2ff",
                endColor:   "#887a7a",
                fontSize:   "14px",
                indent:     20,
                fontWeight: "bold"
            },
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo('#steinzeit .textfeld2',
                { bottom: '-150px', opacity: 0 },
                { bottom: '30%',    opacity: 1, duration: 0.8, ease: 'back.out(2)' }
            ),
            onLeaveBack: () => gsap.to('#steinzeit .textfeld2', {
                bottom: '-150px', opacity: 0, duration: 0.5, ease: 'power1.in'
            })
        });
    },

    "(min-width: 4640px)": () => {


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
            start:  'bottom+=5000 center+=-600',
            end:    'bottom+=7300 center+=-650',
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
            start:  'bottom+=2500 center+=-400',
            end:    '+=1',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh:true,
            markers: {
                startColor:  "#edf2ff",  // Farbe für "start"-Label (oben/links)
                endColor:    "#887a7a", // Farbe für "end"-Label (unten/rechts)
                fontSize:    "14px",     // Schriftgröße der Marker-Labels
                indent:      20,         // Abstand vom linken Rand der Seite
                fontWeight: "bold"       // Schriftgewicht der Marker-Labels
            },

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

    }



});


//---------------------------Steinzeit ende ------------------------------