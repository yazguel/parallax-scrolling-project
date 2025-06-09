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
    start:"top top",
    end: () => `+=${Math.abs(getScrollAmount())}`, //bestimmt die Schnelligkeit der Animation
    pin:true,
    animation:tween,
    scrub:1,
    invalidateOnRefresh:true,
    markers:false,
    anticipatePin: 1
})

function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings = [
  { selector: "#ebene1", speed: 0 },
  { selector: "#ebene2", speed: 0.3 },
  { selector: "#ebene3", speed: 0.1 },
  { selector: "#ebene4", speed: 0.5 },
  { selector: "#ebene5", speed: 0.8 },
  { selector: "#ebene6", speed: 1.2 },
  { selector: "#ebene7", speed: 1.7 },
  { selector: "#ebene8", speed: 2.3 },
  { selector: "#ebene9", speed: 0 },
];

settings.forEach(({ selector, speed }) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getIndustrieScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left right",
        end: "right left",
        scrub: true,
        containerAnimation: tween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: false
    }
  });
}); 

//Lok
const lok = document.querySelector("#lok");

ScrollTrigger.create({
    trigger: "#industrialisierung",
    containerAnimation: tween,
    start: "left left",
    end: "right right",
    onEnter: () => lok.style.opacity = 1,
    onLeave: () => lok.style.opacity = 0,
    onEnterBack: () => lok.style.opacity = 1,
    onLeaveBack: () => lok.style.opacity = 0,
    markers: false
});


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

const totalVH = 20000;
const totalDuration = 200; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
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
  .to(sb1, { opacity: 0, duration: 1000  * vhToSec}, 3300 * vhToSec)
  .to(auto3, { left: "-40vw", duration: 4000  * vhToSec}, 4320 * vhToSec)
  .to(auto2, { right: "-40vw", duration: 4500  * vhToSec}, 6140 * vhToSec)
  .to(hg2, { opacity: 1, duration: 2000  * vhToSec}, 12000 * vhToSec)
  .to(uni, { opacity: 1, duration: 2000  * vhToSec}, 18000 * vhToSec);
    

