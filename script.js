gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);


const container = document.getElementById('container');
const panels    = gsap.utils.toArray('.panel');
const totalX = container.scrollWidth - window.innerWidth;





// 1) Horizontal scroll auf container (pixel-basiert)

const horiz = gsap.to(container, {
    x: () => -totalX,
    ease: 'none',
    scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${totalX}`
    }
});

//Parallax Layer
const layer = document.querySelector('#Panel1 .STP-layer');

gsap.to(layer, {
    xPercent: -30,
    ease: 'none',
    scrollTrigger: {
        trigger: '#Panel1 ',
        start: 'left center',
        end: 'left+=7300 center+=10',
        scrub: true,
        markers: true,
    }
});


// Character
const runner    = document.querySelector('#Panel1 .runner');

gsap.fromTo(runner, { x: 0 }, {
    x: totalX,
    ease: 'none',
    scrollTrigger: {
        containerAnimation: horiz,
        trigger: panels[1],
        start: 'left center',
        end: () => totalX + 'center',
        scrub: true,
        markers: true,
        invalidateOnRefresh:true
    }
});


//axt
ScrollTrigger.create({
    containerAnimation: horiz,
    trigger: '#Panel1',
    start:  'left+=900 center',
    end:    'left+=2000 center+=10',
    markers: true,
    invalidateOnRefresh:true,
    onEnter: () => gsap.fromTo('#Panel1 .axt',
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
    onLeaveBack: () => gsap.to('#Panel1 .axt', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    })
});





ScrollTrigger.create({
    containerAnimation: horiz,
    trigger: '#Panel1',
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
    onEnter: () => gsap.fromTo('#Panel1 .transition1',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
    ),

    onLeave: () => gsap.to('#Panel1 .transition1', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    }),
    onEnterBack: () => {
        gsap.fromTo('#Panel1 .transition1',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
        );
    },
    onLeaveBack: () => {
        gsap.to('#Panel1 .transition1', {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            ease: 'power1.in'
        });
    }

});

//textfeld
ScrollTrigger.create({
    containerAnimation: horiz,
    trigger: '#Panel1',
    start:  'left+=1500 center',
    end:    'left+=2000 center+=10',
    markers: true,
    invalidateOnRefresh:true,
    onEnter: () => gsap.fromTo('#Panel1 .textfeld',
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
    onLeaveBack: () => gsap.to('#Panel1 .textfeld', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    })
});

//textfeld2
ScrollTrigger.create({
    containerAnimation: horiz,
    trigger: '#Panel1',
    start:  'left+=2800 center',
    end:    'left+=3200 center+=10',
    markers: true,
    invalidateOnRefresh:true,
    onEnter: () => gsap.fromTo('#Panel1 .textfeld2',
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
    onLeaveBack: () => gsap.to('#Panel1 .textfeld2', {
        bottom: '-150px',
        opacity: 0,
        duration: 0.5,
        ease: 'power1.in'
    })
});
