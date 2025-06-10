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
  { selector: "#ebene1", speed: -1},
  { selector: "#ebene2", speed: -1.1189},
  { selector: "#ebene3", speed: 0},
  { selector: "#ebene4", speed: 0},
  { selector: "#ebene5", speed: 0 },
  { selector: "#ebene6", speed: 0 },
  { selector: "#ebene7", speed: -1.1189},
  { selector: "#ebene8", speed: -1.1189},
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
        end: "right #trigger",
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

gsap.registerPlugin(ScrollTrigger);

// Alle Sprechblasen initial ausblenden
for (let i = 1; i <= 7; i++) {
  gsap.set(`#sprechblase_${i}`, { autoAlpha: 0 });
}

// Konfiguration: Scroll-Bereiche für jede Sprechblase (horizontal, in px)
const sprechblasenConfig = [
  { id: "#sprechblase_1", start: 1000, end: 1600 },
  { id: "#sprechblase_2", start: 1600, end: 2200 },
  { id: "#sprechblase_3", start: 2200, end: 2800 },
  { id: "#sprechblase_4", start: 2800, end: 3400 },
  { id: "#sprechblase_5", start: 3400, end: 4000 },
  { id: "#sprechblase_6", start: 4000, end: 4600 },
  { id: "#sprechblase_7", start: 4600, end: 5200 }
];

// ScrollTrigger für jede Sprechblase erstellen
sprechblasenConfig.forEach(({ id, start, end }) => {
  gsap.to(id, {
    scrollTrigger: {
      trigger: ".erasWrapper",
      start: `${start}px center`,
    end: `${end}px center`,
      scrub: true,
      containerAnimation: tween,
      markers: false, // markers: true für Debug
    },
    autoAlpha: 1,
    ease: "none"
  });
});


