gsap.registerPlugin(ScrollTrigger);

//=== Variablendefinitionen ==========================================
const stadt = document.querySelector(".stadt");
const skyline = document.querySelector(".skyline");
const container = document.querySelector("#container");

//=== Bildbreite setzen ==========================================
function getImageWidth() {
    const originalBreite = 5287;    //Das Stadt-Image ist 5287x1604 px
    const originalHoehe = 1604;
    const seitenverhaeltnis = originalBreite / originalHoehe;

    const aktuelleHoehe = window.innerHeight; 
    const aktuelleBreite = aktuelleHoehe * seitenverhaeltnis;   //Seitenverhältnis = Breite / Höhe

  return aktuelleBreite;
}

stadt.style.width = `${getImageWidth()+window.innerWidth}px`;
skyline.style.width = `${getImageWidth()}px`;
container.style.width = `${getImageWidth()}px`;



//=== Horizontales Scrollen ==========================================
//Den #container nach links bewegen und den .Wrapper pinnen, damit der Scroll in diesem Bereich bleibt.

//Scrollweite berechnen: Differenz zwischen Viewport und gesamten Container.
function getScrollAmount() {
    return container.scrollWidth-window.innerWidth;
}


gsap.to (container, {
    x: () => `-${getScrollAmount()}px`, //negativ, da nach links verschieben
  ease: "none",
  scrollTrigger: {
    trigger: ".Wrapper",
    //es soll in dem Bereich gescrollt werden
    pin: true,
    scrub: true,
    start: "top top", //trigger scroller(viewport)
    end: () => `+=${getScrollAmount()}`,
    invalidateOnRefresh: true,
    id: "stadt-scroll",
  }
});


//=== Parallax Effekt ==========================================
//Jede Ebene scrollt unterschiedlich schnell

//Skyline 
gsap.fromTo (".z1", //hinten
        {
            backgroundPosition: "0% 100%", //default ist left top. Ich will left bottom also 0 100.
        } , { 
            backgroundPosition: "-10% 100%", //je kleiner die Zahl, desto kleiner die Verschiebung, desto langsamer
            ease: "none",
            scrollTrigger: {
                trigger: ".z1",
                start: "top top",
                end: () => `+=${getScrollAmount()+50}`,
                scrub: true,
                id: "z1",
            }
        });

gsap.fromTo(".z2", 
        {
            backgroundPosition: "0% 100%",
        } , {
            backgroundPosition: "-25% 100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".z2",
                start: "top top",
                end: () => `+=${getScrollAmount()+50}`,
                scrub: true,
                id: "z2",
            }
        });

gsap.fromTo(".z3", 
        {
            backgroundPosition: "0% 100%",
        } , {
            backgroundPosition: "-50% 100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".z3",
                start: "top top",
                end: () => `+=${getScrollAmount()+50}`,
                scrub: true,
                id: "z3",
            }
        });

//Stadtgebäude bewegen sich am schnellsten im Vordergrund 
gsap.fromTo(".z4",
  { 
    backgroundPosition: "0% 100%",
  } , {
    backgroundPosition: "-70% 100%",
    ease: "none",
    scrollTrigger: {
      trigger: ".z4", // wichtig: dieselbe Scrollfläche wie der Container
      start: "top top",
      end: () => `+=${getScrollAmount()-window.innerWidth}`,
      scrub: true,
      id: "stadt-parallax"
    }
  }
);

// [".z1", ".z2", ".z3", ".z4"].forEach((selector, index) => {
//   const speedFactor = [100, 75, 50, 50][index]; // passt nicht wirklich
//   gsap.fromTo(selector,
//     { backgroundPosition: "0% 100%" },
//     {
//       backgroundPosition: `-${speedFactor}% 100%`,
//       ease: "none",
//       scrollTrigger: {
//         trigger: selector,
//         start: "top top",
//         end: () => `+=${getScrollAmount()}`, // <-- Einheitlich!
//         scrub: true,
//         id: selector,
//       }
//     }
//   );
// });



console.log("container: "+container.scrollWidth);
console.log("stadt: "+stadt.scrollWidth);
console.log("skyline: "+skyline.scrollWidth);
console.log("window: "+window.innerWidth);
console.log("scroll: "+getScrollAmount());
console.log("image: "+getImageWidth());

//Syntax: x: ()