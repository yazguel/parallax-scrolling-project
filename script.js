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
    end: () => `+=${getScrollAmount() * -1}`, //bestimmt die Schnelligkeit der Animation
    pin:true,
    animation:tween,
    scrub:1,
    invalidateOnRefresh:true,
    markers:false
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

const zukunft = document.querySelector("#zukunfth");

ScrollTrigger.create({
    trigger: "#zukunft",
    containerAnimation: tween,
    start: "left left",
    end: "right left",
    onEnter: () => zukunft.style.opacity = 1,
    onLeave: () => zukunft.style.opacity = 0,
    onEnterBack: () => zukunft.style.opacity = 1,
    onLeaveBack: () => zukunft.style.opacity = 0,
    markers: false
});

const hgt = document.querySelector("#hg2");

ScrollTrigger.create({
    trigger: "#zukunft",
    containerAnimation: tween,
    start: "left+=200vw left",
    end: "right left",
    onEnter: () => hgt.style.opacity = 1,
    onLeave: () => hgt.style.opacity = 0,
    onEnterBack: () => hgt.style.opacity = 1,
    onLeaveBack: () => hgt.style.opacity = 0,
    markers: true
});

/*const heute = document.querySelector("#jetzth");
ScrollTrigger.create({
    trigger: "#heute",
    containerAnimation: tween,
    start: "left left",
    end: "right right",
    onEnter: () => heute.style.opacity = 1,
    onLeave: () => heute.style.opacity = 0,
    onEnterBack: () => heute.style.opacity = 1,
    onLeaveBack: () => heute.style.opacity = 0,
    markers: false
});*/


//Falcos JS Abschnitt
const totalVH = 40000;
const totalDuration = 80; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
const vhToSec = totalDuration / totalVH;

const sb1 = document.querySelector('#sb1')
const cloud1 = document.querySelector('#cloud')
const cloud2 = document.querySelector('#cloud2')

const heute = document.querySelector('#heute')

const tlToday = gsap.timeline({
    scrollTrigger: {
      trigger: heute,
      start: "top top",
      end: () => `+=${totalVH}vh`, // wie lange der Scrollbereich sein soll
      pin: true,
      pinSpacing: true,
      scrub: false, //kein scrolling in der Haltezeit
      markers: true, // nur zur visuellen Kontrolle
    }
})
tlToday
.to({}, { duration: 2 })  // Freeze
.to("#cloud", { x: "100vw", duration: 5000  * vhToSec }, 2200 * vhToSec)
.to("#cloud2", { x: "50vw", duration: 5000  * vhToSec }, 2200 * vhToSec)
