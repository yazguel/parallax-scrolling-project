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


const scroll = gsap.to (container, {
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
      containerAnimation: scroll,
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


//=== AUTO.ANIMATIION ==========================================

//Einfahrt-Animation abspielen wenn:
ScrollTrigger.create({  //nicht in der Timeline
  trigger: container,
  containerAnimation: scroll,
  start: "left left",
  invalidateOnRefresh: true,
  onEnter: () => {
    gsap.to(".auto", {left: "5vw", duration: 2, ease: "power1.out" }); //Auto fährt ein
    gsap.to(".box1", {left: "15vw", duration: 2, ease: "power1.out" }); //Text einblenden
  },
  onLeaveBack: () => {
    gsap.to(".auto", {left: "5vw", duration:0});
    gsap.to(".box1", {left: "15vw"});
  }
});

//Auto Spritesheet-Animation
//startet NACH Einfahren 
  gsap.to (".auto_spritesheet", {
    x: "-100%",             //Bild bewegen
    ease: "steps(20)",      //in 20 Schritten, da 20 Frames
    scrollTrigger: {
      trigger: "#container",
      start: "left left",
      end: "right+=500 right",
      containerAnimation: scroll,
      scrub: 1,  
      toggleActions: "play pause resume reset",
      invalidateOnRefresh: true,
      id: "auto",
    }
  });

  //Ausfahrt-Animation abspielen wenn:
  ScrollTrigger.create({
    trigger: container,
    containerAnimation: scroll,
    start: "right right",
    end: "right right",
    invalidateOnRefresh: true,
    onEnter: () => {
      gsap.to(".auto", {left: "100vw", duration: 1, ease: "power1.out" });
      gsap.to(".box8", {left: "100vw", duration: 0.5, ease: "power1.out" });
    },
    onLeaveBack: () => {
      gsap.to(".auto", {left: "5vw", duration:2});
      gsap.to(".box8", {left: "15vw", duration:2})
    }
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


//=== WOLKEN.ANIMATIION ==========================================
//Die Größe der Wolken je nach Fenstergröße skalieren
const clouds = document.querySelectorAll(".sky");
clouds.forEach(cloud => {
  const cloudWidth = cloud.offsetWidth;  

  // Nur skalieren, wenn Fenster kleiner 500px ist
  if (window.innerHeight < 500) {
    cloud.style.width  = `${cloudWidth*0.5}px`;
  } else {
    cloud.style.width = ""; //Originalgröße aus CSS bleibt
  }
});


//=== TEXTBOX.ANIMATION ==========================================
//Größe der Textbox je nach Fenstergröße skalieren
const box = document.querySelectorAll(".text");
const boxWidth = straße.width * 0.25;
//NUR Schriftgröße proportional zur Box skalieren
//und nicht die Breite. Sie passt sich automatisch an den Inhalt an :)
box.forEach(box => {
  box.style.fontSize = `${boxWidth*0.015}px`;
})


/*---------------------------------------------------------------------------------------------------------------------------------------------*/ 
//Arrays für die korrekte Positionierung definieren. Die Position richtet sich je nach Fenstergröße


/*---------------------------------------------------------------------------------------------------------------------------------------------*/


//Ab hier taucht die nächste Box auf
//Das sind die realen Pixelwerte 
/*
//>>TEXT1
function getFirstTarget() {
  const posProzent1 = 500 / straße.width;
      const target1 = getCityScrollAmount() * posProzent1;
      return target1;
}



//Ausblenden
gsap.to(".box1", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start: () => `${getFirstTarget()}px left`,
    end:() => `${getFirstTarget()}px left`,
    invalidateOnRefresh: true,
    markers: true,
    id: "box",
  }
});


//>>TEXT2
function getSecondTarget() {
  const posProzent2 = 600 / straße.width;
      const target2 = getCityScrollAmount() * posProzent2;
      return target2;
}
const secondTarget = getSecondTarget();


//Einblenden
gsap.to(".box2", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget}px left`,
    end:() => `+=${secondTarget+150}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box2", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget+150}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT3

//Einblenden
gsap.to(".box3", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget+20}px left`,
    end:() => `+=${secondTarget+170}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box3", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget+170}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT4

//Einblenden
gsap.to(".box4", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget+40}px left`,
    end:() => `+=${secondTarget+190}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box4", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${secondTarget+190}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT5
function getFifthTarget() {
  const posProzent1 = 1700 / straße.width;
      const target1 = getCityScrollAmount() * posProzent1;
      return target1;
}
const fifthTarget = getFifthTarget();

//Einblenden
gsap.to(".box5", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${fifthTarget}px left`,
    end:() => `+=${fifthTarget+120}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box5", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${fifthTarget+120}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT6

//Einblenden
gsap.to(".box6", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${fifthTarget+20}px left`,
    end:() => `+=${fifthTarget+140}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box6", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${fifthTarget+140}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT7
function getSeventhTarget() {
  const posProzent1 = 2200 / straße.width;
      const target1 = getCityScrollAmount() * posProzent1;
      return target1;
}
const seventhTarget = getSeventhTarget();

//Einblenden
gsap.to(".box7", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${seventhTarget}px left`,
    end:() => `+=${seventhTarget+125}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box7", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${seventhTarget+125}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT9

//Einblenden
gsap.to(".box9", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${seventhTarget}px left`,
    end:() => `+=${seventhTarget+125}px left`,
    invalidateOnRefresh: true,
  }
});

//Ausblenden
gsap.to(".box9", {
  opacity: 0,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${seventhTarget+125}px left`,
    end: "right right",
    invalidateOnRefresh: true,
  }
});


//>>TEXT8
function getLastTarget() {
  const posProzent1 = 2600 / straße.width;
      const target1 = getCityScrollAmount() * posProzent1;
      return target1;
}
const lastTarget = getLastTarget();

//Einblenden
gsap.to(".box8", {
  opacity: 1,
  scrollTrigger: {
    trigger: container,
    containerAnimation: scroll,
    scrub: true,
    start:  () => `+=${lastTarget}px left`,
    end:() => `+=${lastTarget+150}px left`,
    invalidateOnRefresh: true,
  }
});*/

// //Ausblenden
// gsap.to(".box8", {
//   opacity: 0,
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: scroll,
//     scrub: true,
//     start:  () => `+=${lastTarget+150}px left`,
//     end: "right right",
//     invalidateOnRefresh: true,
//   }
// });


/*=========================================================================================================================*/

ScrollTrigger.create({
    trigger: container,
    containerAnimation: scroll,
    start: "center center", // Startet etwas früher als das Schwert
    end: "center+=10% center",   // Endet kurz danach
    toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
    invalidateOnRefresh: true,
    onEnter: () => gsap.fromTo(".box2",
        {
            opacity: 0,
            y: 20 // Startet leicht unterhalb und wird hochbewegt
        },
        {
            opacity: 1,
            y: 0,
            //duration: 0.6, // Schnell einblenden
            ease: "power2.out"
        }
    ),
    onLeaveBack: () => gsap.to(".box2", {
        opacity: 0,
        y: 20,
        //duration: 0.3, // Schnell ausblenden
        ease: "power1.in"
    })
});

/* // --- SPRECHBLASE Animation (antike-sprechblase) ---
        ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=62% center", // Startet etwas früher als das Schwert
            end: "left+=30% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo(".antike-sprechblase",
                {
                    opacity: 0,
                    y: 20 // Startet leicht unterhalb und wird hochbewegt
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6, // Schnell einblenden
                    ease: "power2.out"
                }
            ),
            onLeaveBack: () => gsap.to(".antike-sprechblase", {
                opacity: 0,
                y: 20,
                duration: 0.3, // Schnell ausblenden
                ease: "power1.in"
            })
        });


    // --- pixel-SPRECHBLASE Animation 
        ScrollTrigger.create({
            trigger: antikePanel,
            containerAnimation: horizontalScrollTween,
            start: "left+=70% center", // Startet etwas früher als das Schwert
            end: "left+=30% center",   // Endet kurz danach
            toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
            invalidateOnRefresh: true,
            onEnter: () => gsap.fromTo(".pixel-sprechblase_a",
                {
                    opacity: 0,
                    y: 20 // Startet leicht unterhalb und wird hochbewegt
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6, // Schnell einblenden
                    ease: "power2.out"
                }
            ),
            onLeaveBack: () => gsap.to(".pixel-sprechblase_a", {
                opacity: 0,
                y: 20,
                duration: 0.3, // Schnell ausblenden
                ease: "power1.in"
            })
        });

    // INFO1 Animation
    ScrollTrigger.create({
    trigger: '#antike',
    containerAnimation: horizontalScrollTween,
    start: 'left+=30% center',
    end: 'left+=40% center',
    toggleActions: 'play none none reverse',
    invalidateOnRefresh: true,
    onEnter: () => gsap.fromTo('#antike .info1_a',
        {
        bottom: '-100px',
        opacity: 0
        },
        {
        bottom: '63%',
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(2)'
        }
    ),
    onLeaveBack: () => gsap.to('#antike .info1_a', {
        bottom: '-100px',
        opacity: 0,
        duration: 0.4,
        ease: 'power1.in'
    })
    }); */

//=== POPUP ==========================================
//Wenn man auf die box9 klickt, dann wird das Fenster sichtbar.
document.getElementById("openPopup").addEventListener("click", () => {
  document.getElementById("popup").style.display = "block";
});

//Wenn man auf den Button klickt, dann wird das Fenster geschlossen.
document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("popup").style.display = "none";
});

//Fenster skalieren
const img = document.querySelector(".popup");
const button = document.getElementById("closePopup");

if(window.innerWidth > 1000) {
  img.style.width = `${window.innerWidth * 0.3}px`;
  button.style.width = `${window.innerWidth * 0.03}px`;
} else {
  img.style.width = `${window.innerWidth * 0.6}px`;
}




//=== DEBUG ==========================================
console.log("container: "+container.scrollWidth);
console.log("stadt: "+stadt.scrollWidth);
console.log("skyline: "+skyline.scrollWidth);
console.log("window: "+window.innerWidth);
console.log("scroll: "+getScrollAmount());
console.log("image: "+getImageWidth());

console.log("--------------");
console.log("straßetop: "+ straße.top);
console.log("straßebottom: "+ straße.bottom);
console.log("auto positioniert: "+ auto.offsetWidth);

console.log("--------------");
console.log("Breite der Straße: "+ straße.width);
console.log("Breite der Box: "+ boxWidth);
console.log("Schriftart: "+ boxWidth*0.01);

console.log("--------------");
console.log("ScrollBreite der Stadt: "+ getCityScrollAmount());
console.log("Ziel liegt hier: "+ getFirstTarget());
console.log("Ziel liegt hier: "+ getSecondTarget());

console.log("--------------");
console.log("Fensterhöhe x Fensterbreite: "+ window.innerHeight + " x " + window.innerWidth);

console.log("--------------");
console.log("Containerbreite: "+ container.scrollWidth);
console.log("Straßenbreite: "+ straße.width);

console.log("--------------");
console.log("Relative Zielposition von der ersten Box:" + getFirstTarget());
console.log("Relative Zielposition:" + stadt.getBoundingClientRect().width);

console.log("--------------");
console.log("Popup:" + document.getElementById("openPopup"));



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

/*Timeline: 
  - scrollabhängige Animationen mit scrub gehören nicht(!) in die Timeline
  - sie kann man stoppen und fortsetzen */

/* - Größe skalieren

30min vorstellung 
orientierurung an doku 
ziel, projektmanangement, bibliothek + gründe, grafik, welche tools wurden verwendet, */