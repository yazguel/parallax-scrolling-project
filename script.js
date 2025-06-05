

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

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


    // Horizontal Scroll
    const horizontalSection = document.querySelector(".horizontal-scroll-section");
    const slides = document.querySelectorAll(".horizontal-slide");
    const totalScroll = window.innerWidth * (slides.length - 1);

    gsap.to(horizontalSection, {
        x: `-${totalScroll}px`,
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-wrapper",
            start: "top top",
            end: `+=${totalScroll}`,
            scrub: true,
            pin: true,
            onUpdate: self => {
                const index = Math.round(self.progress * (slides.length - 1));
                document.querySelectorAll(".timeline-item").forEach((el, i) => {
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
            const scrollTo = document.querySelector(".horizontal-wrapper").offsetTop + index * panelWidth;

            gsap.to(window, {
                scrollTo: scrollTo,
                duration: 1.2,
                ease: "power2.inOut"
            });
        });
    });





//Parallax Layer
const layer = document.querySelector('#steinzeit .STP-layer');

gsap.to(layer, {
    xPercent: -30,
    ease: 'none',
    scrollTrigger: {
        trigger: '#steinzeit ',
        start: 'left center',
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
        containerAnimation:horizontalSection,

        trigger: panels[1],
        start: 'left center',
        end: () => totalScroll + 'center',
        scrub: true,
        markers: true,
        invalidateOnRefresh:true
    }
});


//axt
ScrollTrigger.create({
    containerAnimation:horizontalSection,
    trigger: '#steinzeit',
    start:  'left+=900 center',
    end:    'left+=2000 center+=10',
    markers: true,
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
    containerAnimation:horizontalSection,
    trigger: '#steinzeit',
    start:  'left+=-200 center+=20',
    end:    'left+=400 center+=20',
    invalidateOnRefresh:true,
    markers: {
        startColor:  "#6ae051",  // Farbe für "start"-Label (oben/links)
        endColor:    "#de586c",  // Farbe für "end"-Label (unten/rechts)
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
    containerAnimation:horizontalSection,
    trigger: '#steinzeit',
    start:  'left+=1500 center',
    end:    'left+=2000 center+=10',
    markers: true,
    invalidateOnRefresh:true,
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
    containerAnimation:horizontalSection,
    trigger: '#steinzeit',
    start:  'left center',
    end:    'left+=3200 center+=10',
    markers: true,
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


    // Spacer unten
    const spacer = document.createElement("div");
    spacer.style.height = `${totalScroll + 1500}px`;
    document.body.appendChild(spacer);
});