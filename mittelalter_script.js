//Allgemeines horizontales Scrollen aller Zeitalter

const eras = document.querySelector(".eras"); //gibt erstes Element mit der Klasse "eras" zurück
console.log(eras.offsetWidth) //schreibt auf die debugging Konsole des Browsers //offsetWidth --> viewable width including padding, border and scrollbar, but not the margin

function getScrollAmount(){
    let erasWidth = eras.scrollWidth; //scrollWidth --> width of an element, including padding, excluding borders, scrollbars or margins
    return -(erasWidth - window.innerWidth);
}


const tween = gsap.to(eras, {
    x: getScrollAmount,
    duration: 3, //hier nicht relevant, da die Animation mit Scrub im Scroll Trigger an die Scroll-Position geknüpft wird
    ease: "none"
});

ScrollTrigger.create({
    trigger:".erasWrapper",
    start:"top",
    end: () => `+=${getScrollAmount() * -1}`, //bestimmt die Schnelligkeit der Animation
    pin:true,
    animation:tween,
    scrub:1,
    invalidateOnRefresh:true,
    markers:true
})




function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#mittelalter");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings = [
  { selector: "#wolken", speed: -1},
  { selector: "#markt", speed: -0.9927},
  { selector: "#presse", speed: -0.9927},
  { selector: "#mönch", speed: -0.9927},
];

settings.forEach(({ selector, speed }) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getIndustrieScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#trigger",
        start: "left right",
        end: "right left",
        scrub: true,
        containerAnimation: tween, 
        invalidateOnRefresh: true,
        markers: true
    }
  });
}); 

const sb1 = document.querySelector("#sb1m"); // Ersetze "#sb1" mit dem korrekten Selektor für sb1
const sb2 = document.querySelector("#sb2m");
const sb3 = document.querySelector("#sb3m");
const sb4 = document.querySelector("#sb4m");
const sb5 = document.querySelector("#sb5m");
const sb6 = document.querySelector("#sb6m");
const sb7 = document.querySelector("#sb7m");
const dude = document.querySelector("#charecter");
const totalVH = 40000;
const totalDuration = 400;
const vhToSec = totalDuration / totalVH;

const tlmittelalter = gsap.timeline({
    scrollTrigger: {
      trigger:'#trigger',
      start: 'left right',
      end:'right left',
      pin: true,
      scrub: true,
      markers: true,
      containerAnimation: tween,
    }
});

tlmittelalter
.to(sb1, {opacity: 1, duration: 10 * vhToSec}, 1 * vhToSec)
.to(sb1, {opacity: 0, duration: 5 * vhToSec}, 51 * vhToSec)
.to(sb2, {opacity: 1, duration: 10 * vhToSec}, 51 * vhToSec)
.to(sb2, {opacity: 0, duration: 5 * vhToSec}, 101 * vhToSec)
.to(sb3, {opacity: 1, duration: 10 * vhToSec}, 101 * vhToSec)
.to(sb3, {opacity: 0, duration: 5 * vhToSec}, 151 * vhToSec)
.to(sb4, {opacity: 1, duration: 10 * vhToSec}, 151 * vhToSec)
.to(sb4, {opacity: 0, duration: 5 * vhToSec}, 201 * vhToSec)
.to(sb5, {opacity: 1, duration: 10 * vhToSec}, 201 * vhToSec)
.to(sb5, {opacity: 0, duration: 5 * vhToSec}, 251 * vhToSec)
.to(sb6, {opacity: 1, duration: 10 * vhToSec}, 251 * vhToSec)
.to(sb6, {opacity: 0, duration: 5 * vhToSec}, 301 * vhToSec)
.to(sb7, {opacity: 1, duration: 10 * vhToSec}, 301 * vhToSec)
.to(sb7, {opacity: 0, duration: 5 * vhToSec}, 351 * vhToSec);
//.to(dude, {opacity: 1, duration: 0 * vhToSec}, 0.01 * vhToSec)

const charakter = document.querySelector("#charecter");

gsap.set(charakter, { autoAlpha: 0 }); // Anfangszustand: unsichtbar

ScrollTrigger.create({
  trigger: "#mittelalter",
  start: "-200px",     // wenn der Mittelalter-Bereich ins Blickfeld kommt
  end: "right 30%",       // wenn er wieder raus ist
  containerAnimation: tween,
  onEnter: () => gsap.to(charakter, { autoAlpha: 1, duration: 0.1 }),
  onLeave: () => gsap.to(charakter, { autoAlpha: 0, duration: 0.1 }),
  onEnterBack: () => gsap.to(charakter, { autoAlpha: 1, duration: 0.1 }),
  onLeaveBack: () => gsap.to(charakter, { autoAlpha: 0, duration: 0.1 }),
});

//Übergang
/*
ScrollTrigger.create({

    trigger: '#mittelalter',
    start:  'bottom+=3600 center+=-500',
    end:    'bottom+=6300 center+=-650',
    invalidateOnRefresh:true,
    markers: {
        startColor:  "#6ae051",
        endColor:    "#de586c",
        fontSize:    "14px",
        indent:      20,
        fontWeight: "bold"
    },
    onEnter: () => gsap.fromTo('.übergang',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
    ),

    onLeave: () => gsap.to('.übergang', {
        opacity: 0,
        scale: 0,
        duration: 0.5,
        ease: 'power1.in'
    }),

    onEnterBack: () => {
        gsap.fromTo('.übergang',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }
        );
    },

    onLeaveBack: () => {
        gsap.to('.übergang', {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            ease: 'power1.in'
        });
    }

});
*/