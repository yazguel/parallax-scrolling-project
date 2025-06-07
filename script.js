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

stadt.style.width = `${getImageWidth()}px`;
skyline.style.width = `${getImageWidth()}px`;
container.style.width = `${getImageWidth()}px`;



//=== Horizontales Scrollen ==========================================
//Den #container nach links bewegen und den .Wrapper pinnen, damit der Scroll in diesem Bereich bleibt.

//Scrollweite berechnen: Differenz zwischen Viewport und gesamten Container.
function getScrollAmount() {
    return container.scrollWidth-window.innerWidth;
}


const tween = gsap.to (container, {
                x: () => `-${getScrollAmount()}px`, //negativ, da nach links verschieben
                ease: "none",
                paused: true,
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
function getCityScrollAmount() {
  return (stadt.scrollWidth - window.innerWidth);
}

//Jede Ebene scrollt unterschiedlich schnell: 
//je kleiner die Zahl, desto kleiner die Verschiebung, desto langsamer

//Array mit selector-Elementen, die jeweils eine eigene Geschwindigkeit haben
const settings = [
  {selector: ".z1", speed: 0.1 }, //vgl Verschiebung um -10%
  {selector: ".z2", speed: 0.3 },
  {selector: ".z3", speed: 0.5 },
  {selector: ".z4", speed: 0.7 },
];

//Für jedes Selector-Element mache gsap.to(...)
settings.forEach(({selector,speed}) => {
  const element = document.querySelector(selector); //Element holen
  gsap.to (element, {
    //default ist left top. Ich will left bottom also "...% 100%".
    backgroundPosition: () =>`-${getCityScrollAmount()*speed}px 100%`, 
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "left left",
      end: "right right",
      scrub: true,
      containerAnimation: tween,
      invalidateOnRefresh: true,
      markers: true,
    }
  });
});


//Skyline 
// gsap.fromTo (".z1", //hinten
//         {
//             backgroundPosition: "0% 100%", //default ist left top. Ich will left bottom also 0 100.
//         } , { 
//             backgroundPosition: "-10% 100%", //je kleiner die Zahl, desto kleiner die Verschiebung, desto langsamer
//             ease: "none",
//             scrollTrigger: {
//                 trigger: ".z1",
//                 start: "top top",
//                 end: () => `+=${getScrollAmount()+50}`,
//                 scrub: true,
//                 id: "z1",
//             }
//         });

// gsap.fromTo(".z2", 
//         {
//             backgroundPosition: "0% 100%",
//         } , {
//             backgroundPosition: "-25% 100%",
//             ease: "none",
//             scrollTrigger: {
//                 trigger: ".z2",
//                 start: "top top",
//                 end: () => `+=${getScrollAmount()+50}`,
//                 scrub: true,
//                 id: "z2",
//             }
//         });

// gsap.fromTo(".z3", 
//         {
//             backgroundPosition: "0% 100%",
//         } , {
//             backgroundPosition: "-50% 100%",
//             ease: "none",
//             scrollTrigger: {
//                 trigger: ".z3",
//                 start: "top top",
//                 end: () => `+=${getScrollAmount()+50}`,
//                 scrub: true,
//                 id: "z3",
//             }
//         });

// //Stadtgebäude bewegen sich am schnellsten im Vordergrund 
// gsap.fromTo(".z4",
//   { 
//     backgroundPosition: "0% 100%",
//   } , {
//     backgroundPosition: "-70% 100%",
//     ease: "none",
//     scrollTrigger: {
//       trigger: ".z4", // wichtig: dieselbe Scrollfläche wie der Container
//       start: "top top",
//       end: () => `+=${getScrollAmount()-window.innerWidth}`,
//       scrub: true,
//       id: "stadt-parallax"
//     }
//   }
// );


//=== TIMELINE.AUTO ==========================================
let timeline = gsap.timeline({});

//Einfahrt-Animation abspielen wenn:
ScrollTrigger.create({
  trigger: container,
  containerAnimation: tween,
  start: "left left",
  onEnter: () => gsap.to(".auto", { left: "5vw", duration: 2, ease: "power1.out" }),
  onLeaveBack: () => gsap.to(".auto", {left: "5vw", duration:0}),
});

//Auto Spritesheet-Animation
//startet NACH Einfahren 
  timeline.to (".auto_spritesheet", {
    x: "-100%",             //Bild bewegen
    ease: "steps(20)",      //in 20 Schritten, da 20 Frames
    scrollTrigger: {
      trigger: "#container",
      start: "left left",
      end: "right+=500 right",
      containerAnimation: tween,
      scrub: 1,  
      toggleActions: "play pause resume reset",
      id: "auto",
    }
  });

  //Ausfahrt-Animation abspielen wenn:
  ScrollTrigger.create({
    trigger: container,
    containerAnimation: tween,
    start: "right right",
    end: "right right",
    onEnter: () => gsap.to(".auto", { left: "100vw", duration: 1, ease: "power1.out" }),
    onLeaveBack: () => gsap.to(".auto", {left: "5vw", duration:2}),
  });

  
//Auto korrekt auf der Straße positionieren
//Man kann auf die einzelnen Eigenschaften width, height, top, left ... zugreifen 
const straße = stadt.getBoundingClientRect();
const auto = document.querySelector(".auto");

//Auto höher auf die Straße setzen
const autoHeight = auto.offsetHeight*0.1;  //relativ zur Bildschirmgröße
auto.style.bottom = `${window.innerHeight-straße.bottom-autoHeight}px`
//!!!! hier nochmal ran

//Autogröße an die Fensterbreite anpassen
auto.style.width = `${straße.width*0.15}px`

//=== ZOOM ==========================================
/*ScrollTrigger.create({
  trigger: container,
    containerAnimation: tween,
    start: "left+=100 left",
    end: "right right",
    onEnter: () => gsap.to(".a", {backgroundSize: "+=50%", duration:2,}),
});
*/


//=== DEBUG ==========================================
console.log("container: "+container.scrollWidth);
console.log("stadt: "+stadt.scrollWidth);
console.log("skyline: "+skyline.scrollWidth);
console.log("window: "+window.innerWidth);
console.log("scroll: "+getScrollAmount());
console.log("image: "+getImageWidth());

console.log("--------------");
console.log("straße: "+ straße.top);
console.log("auto positioniert: "+ auto.offsetWidth);

/* Syntax: Arrow function 
    alte vs neue Syntax
    function name() {...} vs const name = () => {...}
                              ^ Rückgabewert steht rechts nach "=> wert"
    - BSP. ---------------------------------------------------------
    ()=> `-${getCityScrollAmount()}px`,
    ----------------------------------------------------------------
    ()=> Funktion, die zurück gibt, was rechts steht
         Dynamischer Wert, sodass die Funktion bei jeder Resize-Aktualisierung aufgerufen wird
    `...` für eine Zeichenkette
    $ steht für den Wert, der "hier" eingesetzt werden soll
*/