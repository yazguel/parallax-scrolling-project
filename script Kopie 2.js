

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
//--------------------------Ursprung--------------------------------
window.addEventListener("DOMContentLoaded", () => {
    // Himmel bewegt sich nach oben
    gsap.to("#sky", {
        scrollTrigger: {
            trigger: "#sky",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        },
        y: "-100vh"
    });

    // Zoom auf Höhle
    gsap.to(".zoom-target", {
        scale: 4,
        x: 300,     // weiter nach rechts
        y: -150,    // nach oben verschieben (negativer Wert!)
        transformOrigin: "center center",
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".zoom-section",
            start: "top+=150 top",
            end: "+=1000",
            scrub: true,
            pin: true,
            anticipatePin: 1
        }
    });

    // Elemente am Ende des Zooms ausblenden
    gsap.to([".jungle-character", ".pixel-sprechblase", ".info1", ".info2"], {
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".zoom-section",
            start: "center center", // << früherer Startpunkt
            end: "bottom top",
            scrub: true
        }
    });

//--------------------------Ursprung--------------------------------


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


    // Scroll zu Abschnitt bei Klick auf Timeline
    document.querySelectorAll(".timeline-item").forEach(item => {
        item.addEventListener("click", () => {
            const index = parseInt(item.dataset.index);
            const panelWidth = window.innerWidth;
            const scrollTo = document.querySelector(".horizontal-scroll-section").offsetTop + index * panelWidth;

            gsap.to(window, {
                scrollTo: scrollTo,
                duration: 1.2,
                ease: "power2.inOut"
            });
        });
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
    x: totalScroll,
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
        end:    'bottom+=250 center+=-60',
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
    end:    'bottom+=2000 center+=-200',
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