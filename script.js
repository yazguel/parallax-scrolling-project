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
const sb3 = document.querySelector("#sb3");
const sb4 = document.querySelector("#sb4");
const sb5 = document.querySelector("#sb5");
const sb6 = document.querySelector("#sb6");
const stuhl = document.querySelector("#stuhl");
const lasse = document.querySelector("#lasse");
const yaz = document.querySelector("#yazguel");
const rom = document.querySelector("#rom");
const stuhl2 = document.querySelector("#stuhl2");
const stuhl3 = document.querySelector("#stuhl3");
const stuhl4 = document.querySelector("#stuhl4");
const nils = document.querySelector("#nils");
const emma = document.querySelector("#emma");
const samedcan = document.querySelector("#samedcan");
const maria = document.querySelector("#maria");
const falco = document.querySelector("#falco");
const adelia = document.querySelector("#adelia");
const mittelalter = document.querySelector("#mittelalter");
const info = document.querySelector("#info");
const steinzeit = document.querySelector("#steinzeit");
const nyc = document.querySelector("#nyc");
const ursprung = document.querySelector("#ursprung");
const auto4 = document.querySelector("#auto4");
const auto5 = document.querySelector("#auto5");
const auto6 = document.querySelector("#auto6");
const auto7 = document.querySelector("#auto7");
const auto8 = document.querySelector("#auto8");
const auto9 = document.querySelector("#auto9");

const totalVH = 25000;
const totalDuration = 250; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
const vhToSec = totalDuration / totalVH;

const tlzukunft = gsap.timeline({
    scrollTrigger: {
      trigger: zukunft,
      start: "top top",
      end: `+=${totalVH}vh`, // wie lange der Scrollbereich sein soll
      pin: true,
      scrub: true,
      markers: true, // nur zur visuellen Kontrolle
      invalidateOnRefresh: true,
    }
  });
  
  tlzukunft
  .to(sb1, { opacity: 1, duration: 1000  * vhToSec}, 800 * vhToSec)
  .to(auto, { left: "-40vw", duration: 2000 * vhToSec }, 2200 * vhToSec)
  .to(sb1, { opacity: 0, duration: 800  * vhToSec}, 2800 * vhToSec)
  .to(sb2, { opacity: 1, duration: 1000  * vhToSec}, 3800 * vhToSec)
  .to(auto3, { left: "-40vw", duration: 4000  * vhToSec}, 4320 * vhToSec)
  .to(sb2, { opacity: 0, duration: 800  * vhToSec}, 5800 * vhToSec)
  .to(auto2, { right: "-40vw", duration: 4500  * vhToSec}, 6140 * vhToSec)
  .to(sb3, { opacity: 1, duration: 1000  * vhToSec}, 6800 * vhToSec)
  .to(auto8, { left: "-40vw", duration: 2000 * vhToSec }, 8800 * vhToSec)
  .to(sb3, { opacity: 0, duration: 800  * vhToSec}, 8800 * vhToSec)
  .to(auto6, { right: "-40vw", duration: 4500  * vhToSec}, 10500 * vhToSec)
  .to(sb4, { opacity: 1, duration: 1000  * vhToSec}, 9800 * vhToSec)
  .to(auto4, { left: "-40vw", duration: 4000  * vhToSec}, 10000 * vhToSec)
  .to(sb4, { opacity: 0, duration: 800  * vhToSec}, 11800 * vhToSec)
  .to(auto9, { left: "-40vw", duration: 2000 * vhToSec },12000 * vhToSec)
  .to(sb5, { opacity: 1, duration: 1000  * vhToSec}, 12800 * vhToSec)
  .to(auto7, { right: "-40vw", duration: 4500  * vhToSec}, 13000 * vhToSec)
  .to(sb5, { opacity: 0, duration: 800  * vhToSec}, 14800 * vhToSec)
  .to(hg2, { opacity: 1, duration: 1500  * vhToSec}, 15100 * vhToSec)
  .to(sb6, { opacity: 1, duration: 1000  * vhToSec}, 15800 * vhToSec)
  .to(sb6, { opacity: 0, duration: 800  * vhToSec}, 17800 * vhToSec)
  .to(uni, { opacity: 1, duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(stuhl, { opacity: 1, duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(stuhl2, { opacity: 1, duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(stuhl3, { opacity: 1, duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(stuhl4, { opacity: 1, duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(typ, { top:"27vh",right:"34vw",backgroundSize: "25vw 50vh", duration: 2000  * vhToSec}, 19000 * vhToSec)
  .to(lasse, { opacity: 1, duration: 1000  * vhToSec}, 21300 * vhToSec)
  .to(yaz, { opacity: 1, duration: 1000  * vhToSec}, 21600 * vhToSec)
  .to(rom, { opacity: 1, duration: 1000  * vhToSec}, 21600 * vhToSec)
  .to(falco, { opacity: 1, duration: 1000  * vhToSec}, 21900 * vhToSec)
  .to(info, { opacity: 1, duration: 1000  * vhToSec}, 21900 * vhToSec)
  .to(samedcan, { opacity: 1, duration: 1000  * vhToSec}, 22200 * vhToSec)
  .to("#steinzeit", { opacity: 1, duration: 1000  * vhToSec}, 22200 * vhToSec)
  .to(maria, { opacity: 1, duration: 1000  * vhToSec}, 22500 * vhToSec)
  .to(nyc, { opacity: 1, duration: 1000  * vhToSec}, 22500 * vhToSec)
  .to(adelia, { opacity: 1, duration: 1000  * vhToSec}, 22800 * vhToSec)
  .to("#ursprung", { opacity: 1, duration: 1000  * vhToSec}, 22800 * vhToSec)
  .to(emma, { opacity: 1, duration: 1000  * vhToSec}, 23100 * vhToSec)
  .to("#zuge", { opacity: 1, duration: 1000  * vhToSec}, 23100 * vhToSec)
  .to(nils, { opacity: 1, duration: 1000  * vhToSec}, 23400 * vhToSec)
  .to("#mittelalter", { opacity: 1, duration: 1000  * vhToSec}, 23400 * vhToSec);

  
  

