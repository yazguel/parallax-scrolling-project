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


//Parallax-Effekt Industrialisierung
/*
const layers = document.querySelectorAll(".ebene"); //gibt alle Elemente der Klasse "ebene" zurück

function getScrollAmountIndustrialisierung(){
    let layersWidth = layers.scrollWidth;
    return -(layersWidth - window.innerWidth);
}
*/

function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#mittelalter");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings = [
  { selector: "#wolken", speed: -1},
  { selector: "#markt", speed: -0.992},
  { selector: "#ebene3", speed: 0},
  { selector: "#ebene4", speed: 0},
  { selector: "#ebene5", speed: 0 },
  { selector: "#ebene6", speed: 0 },
  { selector: "#presse", speed: -0.992},
  { selector: "#mönch", speed: -0.992},
  { selector: "#ebene9", speed: 0 },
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
        containerAnimation: tween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });
}); 

/*  
  gsap.to(el, {
    x: () => getIndustrieScrollAmount() * speed,
    ease: "none",
    scrollTrigger: {
      trigger: "#industrialisierung",
      start: "left center",
      end: "right center",
      containerAnimation: tween,
      scrub: true,
      invalidateOnRefresh: true,
      markers: false
    }
  });
});
*/

/*
const layers = [
  { selector: "#ebene1", speed: 0 },
  { selector: "#ebene2", speed: 0.2 },
  { selector: "#ebene3", speed: 0.4 },
  { selector: "#ebene4", speed: 0.6 },
  { selector: "#ebene5", speed: 0.8 },
  { selector: "#ebene6", speed: 1 },
  { selector: "#ebene7", speed: 1.2 },
  { selector: "#ebene8", speed: 1.4 },
];

layers.forEach(layer => {
  const elem = document.querySelector(layer.selector);
  gsap.to(elem, {
    x: () => getScrollAmount() * layer.speed,
    ease: "none",
    scrollTrigger: {
      trigger: ".erasWrapper",
      start: "top top",
      end: () => `+=${getScrollAmount() * -1}`,
      scrub: true,
      invalidateOnRefresh: true
    }
  });
});
*/

/*
gsap.to(".ebene", {
    backgroundPositionX: (i) => `-${getScrollAmount() * speeds[i]}px`,
    ease: "none",
    scrollTrigger: {
        trigger: ".erasWrapper",
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        scrub: true,
        invalidateOnRefresh: true
    }
});
*/
const sb1 = document.querySelector("#sb1"); // Ersetze "#sb1" mit dem korrekten Selektor für sb1
const sb2 = document.querySelector("#sb2");
const sb3 = document.querySelector("#sb3");
const sb4 = document.querySelector("#sb4");
const sb5 = document.querySelector("#sb5");
const sb6 = document.querySelector("#sb6");
const sb7 = document.querySelector("#sb7");
const sb8 = document.querySelector("#sb8");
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
.to(sb7, {opacity: 0, duration: 5 * vhToSec}, 351 * vhToSec)
.to(sb8, {opacity: 1, duration: 10 * vhToSec}, 351 * vhToSec)
.to(sb8, {opacity: 0, duration: 5 * vhToSec}, 401 * vhToSec);

