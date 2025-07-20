

function getMittelalterScrollAmount() {
    const mAlter = document.querySelector("#mittelalter");
    return -(mAlter.scrollWidth - window.innerWidth);
}
/*
const settings = [
  { selector: "#wolken", speed: -1},
  { selector: "#markt", speed: -0.9927},
  { selector: "#presse", speed: -0.9927},
  { selector: "#mönch", speed: -0.9927},
];

settings.forEach(({ selector, speed }) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getMittelalterScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#trigger",
        start: "left right",
        end: "right left",
        scrub: true,
        containerAnimation: horizontalScrollTween, 
        invalidateOnRefresh: true,
        markers: true
    }
  });
}); 
*/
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
      containerAnimation: horizontalScrollTween,
    }
});

tlmittelalter
.to(sb1, {opacity: 1, duration: 10 * vhToSec}, 25 * vhToSec)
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
  containerAnimation: horizontalScrollTween,
  onEnter: () => gsap.to(charakter, { autoAlpha: 1, duration: 0.1 }),
  onLeave: () => gsap.to(charakter, { autoAlpha: 0, duration: 0.1 }),
  onEnterBack: () => gsap.to(charakter, { autoAlpha: 1, duration: 0.1 }),
  onLeaveBack: () => gsap.to(charakter, { autoAlpha: 0, duration: 0.1 }),
});
function getMarktMaxScrollX() {
  const mAlter = document.querySelector("#mittelalter");
  const markt = document.querySelector("#markt");
  return mAlter.scrollWidth - window.innerWidth - markt.offsetLeft;
}

gsap.to("#wolken", {
  x: () => -getMarktMaxScrollX() * -0.679,
    xPercent: -30,
  ease: "none",
  scrollTrigger: {
    trigger: "#mittelalter",
    start: "left right-=610",
    end: "right left",
    scrub: true,
    containerAnimation: horizontalScrollTween,
    invalidateOnRefresh: true,
    markers: true
  }
});



  gsap.to("#presse", {
    x: () => -getMarktMaxScrollX() * -0.679,
    ease: "none",
    scrollTrigger: {
        trigger: "#trigger",
        start: "left right-=610",
        end: "right left",
        scrub: true,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });
  gsap.to("#mönch", {
    x: () => -getMarktMaxScrollX() * -0.679,
    ease: "none",
    scrollTrigger: {
        trigger: "#trigger",
        start: "left right-=610",
        end: "right left",
        scrub: true,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });