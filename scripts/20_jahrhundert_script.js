//=== Variablendefinitionen ==========================================
const stadt = document.querySelector(".stadt");
const skyline = document.querySelector(".skyline");
const container = document.querySelector("#zwanzigstes_jahrhundert");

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




//=== Parallax Effekt ==========================================
function getCityScrollAmount() {
  return (container.scrollWidth - window.innerWidth);
}

//Jede Ebene scrollt unterschiedlich schnell: 
//je kleiner die Zahl, desto kleiner die Verschiebung, desto langsamer

//Array mit selector-Elementen, die jeweils eine eigene Geschwindigkeit haben
const zwanzigstes_Jhr_settings = [
  {selector: ".z1", speed: 0.2 }, //vgl Verschiebung um -10%
  {selector: ".z2", speed: 0.7 },
  {selector: ".z3", speed: 1.1 },
  {selector: ".z4", speed: 1.5 },
];

//Für jedes Selector-Element mache gsap.to(...)
zwanzigstes_Jhr_settings.forEach(({selector,speed}) => {
  const element = document.querySelector(selector); //Element holen
  gsap.to (element, {
    //default ist left top. Ich will left bottom also "...% 100%".
    backgroundPosition: () =>`-${getCityScrollAmount()*speed}px bottom`, 
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "left-=1500 left",
      end: "right+=1500 right",
      scrub: true,
      containerAnimation: horizontalScrollTween,
      invalidateOnRefresh: true,
      markers: true,
    }
  });
});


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


//=== AUTO.ANIMATIION ==========================================
//Fahrt
gsap.to(".autoWrapper, .box1", {
    x: () => `${getCityScrollAmount() * 2.2}px`,
    ease: "none",
    scrollTrigger: {
        trigger: container,
        start: "left-=100vw left",
        end: "right+=10vw left",
        scrub: true,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

//Auto Spritesheet-Animation
gsap.to (".auto_spritesheet", {
    opacity: 1,
    x: "-100%",             //Bild bewegen
    ease: "steps(20)",      //in 20 Schritten, da 20 Frames
    scrollTrigger: {
      trigger: container,
      start: "left-=1500 left",
      end: "right+=1500 right",
      containerAnimation: horizontalScrollTween,
      scrub: 1,  
      toggleActions: "play pause resume reset",
      invalidateOnRefresh: true,
      id: "auto",
    }
});
  
  //console.log("Hier");
  
// Auto korrekt auf der Straße positionieren
// Man kann auf die einzelnen Eigenschaften width, height, top, left ... zugreifen 
const straße = stadt.getBoundingClientRect();
const auto = document.querySelector(".autoWrapper");

//Auto höher auf die Straße setzen
const autoHeight = auto.offsetHeight*0.2;  //relativ zur Bildschirmgröße
auto.style.bottom = `${window.innerHeight-straße.bottom-autoHeight}px`

//Autogröße an die Fensterbreite anpassen
auto.style.width = `${straße.width*0.2}px`
//console.log("bis hier");



// /*---------------------------------------------------------------------------------------------------------------------------------------------*/ 
// //Arrays für die korrekte Positionierung definieren. Die Position richtet sich je nach Fenstergröße


// /*---------------------------------------------------------------------------------------------------------------------------------------------*/


// //Ab hier taucht die nächste Box auf
// //Das sind die realen Pixelwerte 

// //>>TEXT1
// function getFirstTarget() {
//   const posProzent1 = 500 / straße.width;
//       const target1 = getCityScrollAmount() * posProzent1;
//       return target1;
// }

// //Ausblenden
// gsap.to(".box1", {
//   opacity: 0,
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     scrub: true,
//     start: () => `${getFirstTarget()}px left`,
//     end:() => `${getFirstTarget()}px left`,
//     invalidateOnRefresh: true,
//     markers: true,
//     id: "box",
//   }
// });



// /*=========================================================================================================================*/
// //>>Text2, 3, 4 für die 20TH CENTURY TECHNOLOGY
// ScrollTrigger.create({
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     start: "left+=40% center", // Startet etwas früher als das Schwert
//     end: "left+=45% center",   // Endet kurz danach
//     toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
//     invalidateOnRefresh: true,
//     onEnter: () => gsap.fromTo(".box2, .box3, .box4",
//         {
//             opacity: 0,
//             y: 20, // Startet leicht unterhalb und wird hochbewegt
//         },
//         {
//             opacity: 1,
//             y: 0,
//             duration: 0.6, // Schnell einblenden
//             ease: "power2.out",
//         }
//     ),
//     onLeaveBack: () => gsap.to(".box2, .box3, .box4", {
//         opacity: 0,
//         y: 20,
//         duration: 0.3, // Schnell ausblenden
//         ease: "power1.in"
//     }),

//     // onEnterBack: () => gsap.to(".box2, .box3, .box4", {
//     //     opacity: 1,
//     //     y: 0,
//     //     duration: 0.6, // Schnell einblenden
//     //     ease: "power2.out",
//     //   }
//     // ),
    
//     // onLeave: () => gsap.to(".box2, .box3, .box4", {
//     //     opacity: 0,
//     //     duration: 0.3,
//     //     ease: "power1.in"
//     // }),
// });

// gsap.to(".box2, .box3, .box4", {
//   x: 350, // exakt entgegengesetzt zur containerAnimation
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: horizontalScrollTween,  // deine Timeline
//     start: "left+=1500 left",
//     end: "right right",     // passe nach Bedarf an
//     scrub: true                  // wichtig: kontinuierliche Bewegung!
//   }
// });

// //>>Text5, 6 für das INTERNET
// ScrollTrigger.create({
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     start: "left+=51% center", // Startet etwas früher als das Schwert
//     end: "left+=58% center",   // Endet kurz danach
//     toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
//     invalidateOnRefresh: true,
//     markers: { startColor: "black", endColor: "purple"},
//     onEnter: () => gsap.fromTo(".box5, .box6",
//         {
//             opacity: 0,
//             y: 20, // Startet leicht unterhalb und wird hochbewegt
//         },
//         {
//             opacity: 1,
//             y: 0,
//             duration: 0.6, // Schnell einblenden
//             ease: "power2.out",
//         }),
//     onLeaveBack: () => gsap.to(".box5, .box6", {
//         opacity: 0,
//         y: 20,
//         duration: 0.3, // Schnell ausblenden
//         ease: "power1.in"
//     }),

//     // onEnterBack: () => gsap.to(".box5, .box6", {
//     //     opacity: 1,
//     //     y: 0,
//     //     duration: 0.6, // Schnell einblenden
//     //     ease: "power2.out",
//     //   }
//     // ),
    
//     // onLeave: () => gsap.to(".box5, .box6", {
//     //     opacity: 0,
//     //     y: 0,
//     //     duration: 0.3,
//     //     ease: "power1.in"
//     // }),
// });

// gsap.to(".box6", {
//   x: -350, //entgegengesetzt zum horizontalen Scroll
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     start: "left left",
//     end: "right right",     // passe nach Bedarf an
//     scrub: true                  // wichtig: kontinuierliche Bewegung!
//   }
// });

// //>>Text7, 9 für das WWW
// ScrollTrigger.create({
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     start: "left+=63% center", // Startet etwas früher als das Schwert
//     end: "left+=67% center",   // Endet kurz danach
//     toggleActions: 'play none none reverse', // Hier ist das restart-Verhalten
//     invalidateOnRefresh: true,
//     markers: { startColor: "black", endColor: "purple"},
//     onEnter: () => gsap.fromTo(".box7, .box9",
//         {
//             opacity: 0,
//             y: 20, // Startet leicht unterhalb und wird hochbewegt
//         },
//         {
//             opacity: 1,
//             y: 0,
//             duration: 0.6, // Schnell einblenden
//             ease: "power2.out",
//     }),
//     onLeaveBack: () => gsap.to(".box7, .box9", {
//         opacity: 0,
//         y: 20,
//         duration: 0.3, // Schnell ausblenden
//         ease: "power1.in"
//     }),
    
//     // onEnterBack: () => gsap.to(".box7, .box9", {
//     //     opacity: 1,
//     //     y: 0,
//     //     duration: 0.6, // Schnell einblenden
//     //     ease: "power2.out",
//     //   }
//     // ),
    
//     // onLeave: () => gsap.to(".box7, .box9", {
//     //     opacity: 0,
//     //     y: 0,
//     //     duration: 0.3,
//     //     ease: "power1.in"
//     // }),
// });

// gsap.to(".box9", {
//   x: -350,  //entgegengesetzt zum scroll
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     start: "left left",
//     end: "right right",
//     scrub: true                  
//   }
// });


// //>>TEXT8
// function getLastTarget() {
//   const posProzent1 = 2600 / straße.width;
//       const target1 = getCityScrollAmount() * posProzent1;
//       return target1;
// }
// const lastTarget = getLastTarget();

// //Einblenden
// gsap.to(".box8", {
//   opacity: 1,
//   scrollTrigger: {
//     trigger: container,
//     containerAnimation: horizontalScrollTween,
//     scrub: true,
//     start:  () => `+=${lastTarget}px left`,
//     end:() => `+=${lastTarget+150}px left`,
//     invalidateOnRefresh: true,
//   }
// });

//=== TEXTBOX.ANIMATION ==========================================
//Größe der Textbox je nach Fenstergröße skalieren
const box = document.querySelectorAll(".text");
const boxWidth = straße.width * 0.25;
//NUR Schriftgröße proportional zur Box skalieren
//und nicht die Breite. Sie passt sich automatisch an den Inhalt an :)
box.forEach(box => {
  box.style.fontSize = `${boxWidth*0.015}px`;
})

//=== SPRECHBLASEN.ANIMATION ==========================================
let box1 = document.querySelector(".box1");

// function changeTextWithFade(newText) {
//   gsap.to(box1, {
//     opacity: 0,
//     duration: 0.3,
//     onComplete: () => {
//       box1.innerHTML = newText;
//       gsap.to(box1, { opacity: 1, duration: 0.3 });
//     }
//   });
// }

ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left-=1500 left",
  end: "left+=" + (container.scrollWidth * 0.01) + " left",
  onEnter: () => box1.innerHTML = "Willkommen im 20. Jahrhundert!<br>Ein Zeitalter voller Fortschritte<br>und Erfindungen, die das Leben der<br> Menschen nachhaltig verändert haben.",
  onEnterBack: () => box1.innerHTML = "Willkommen im 20. Jahrhundert!<br>Ein Zeitalter voller Fortschritte<br>und Erfindungen, die das Leben der<br> Menschen nachhaltig verändert haben.",
  markers: true
});

ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.009) + " left",
  end: "left+=" + (container.scrollWidth * 0.2) + " left",
  onEnter: () => gsap.to (box1, {
    opacity:0
  }),
  onLeaveBack: () => gsap.to(box1, {
    opacity:1
  }),

  markers: true,
});

ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.2) + " left",
  end: "left+=" + (container.scrollWidth * 0.4) + " left",
  onEnter: () => {box1.innerHTML = "Das Internet ist ein riesiges<br>Netzwerk aus Computern und zählt<br>zu den bedeutesten Erfindungen.", 
                 gsap.to(box1, {opacity:1})},
  onEnterBack: () => box1.innerHTML = "Das Internet ist ein riesiges<br>Netzwerk aus Computern und zählt<br>zu den bedeutesten Erfindungen.",
  markers: true
});

ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.4) + " left",
  end: "left+=" + (container.scrollWidth * 0.7) + " left",
  onEnter: () => box1.innerHTML = "Klicke hier, um die allererste<br>Webseite zu sehen.",
  onEnterBack: () => box1.innerHTML = "Klicke hier, um die allererste<br>Webseite zu sehen.",
  markers: true
});

ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.7) + " left",
  end: "right right",
  onEnter: () => box1.innerHTML = "Und die technologische Entwicklung<br>ist noch lange nicht am Ende…",
  onEnterBack: () => box1.innerHTML = "Und die technologische Entwicklung<br>ist noch lange nicht am Ende…",
  markers: true
});


//=== INFOBOX.ANIMATION ==========================================
//>>Fernsehen, Radio Text
ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.024) + " left",
  end: "left+=" + (container.scrollWidth * 0.1) + " left",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo(".box2",
      //Wenn man den Triggerbereich betritt, tauchen die Boxen von unten nach oben auf
      {
      bottom: "-100px",
      opacity: 0
      },
      {
      bottom:"67vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)"
      }
  ),
  onLeaveBack: () => gsap.to(".box2", {
      bottom: "-100px",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  })
  //Kein onLeave/onEnterBack, weil der Text einfach stehen bleiben soll. Der Nutzer scrollt aus dem Bereich einfach heraus, an den Infoboxen vorbei. 
});


//>>Telefon Text
ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.026) + " left",
  end: "left+=" + (container.scrollWidth * 0.1) + " left",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo(".box3",
      //Wenn man den Triggerbereich betritt, tauchen die Boxen von unten nach oben auf
      {
      bottom: "-100px",
      opacity: 0
      },
      {
      bottom: "55vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)"
      }
  ),
  onLeaveBack: () => gsap.to(".box3", {
      bottom: "-100px",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  })
  //Kein onLeave/onEnterBack, weil der Text einfach stehen bleiben soll. Der Nutzer scrollt aus dem Bereich einfach heraus, an den Infoboxen vorbei. 
});

//>>Computer Text
ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.028) + " left",
  end: "left+=" + (container.scrollWidth * 0.1) + " left",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo(".box4",
      //Wenn man den Triggerbereich betritt, tauchen die Boxen von unten nach oben auf
      {
      bottom: "-100px",
      opacity: 0
      },
      {
      bottom:"43vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)"
      }
  ),
  onLeaveBack: () => gsap.to(".box4", {
      bottom: "-100px",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  })
  //Kein onLeave/onEnterBack, weil der Text einfach stehen bleiben soll. Der Nutzer scrollt aus dem Bereich einfach heraus, an den Infoboxen vorbei. 
});

//>>>ARPANET Text
ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.2) + " left",
  end: "left+=" + (container.scrollWidth * 0.3) + " left",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo(".box6",
      {
      bottom:"-100px",
      opacity: 0
      },
      {
      bottom: "59vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)",
      }
  ),
  onLeaveBack: () => gsap.to(".box6", {
      bottom: "-100px",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  })
});

//>>>WWW Text
ScrollTrigger.create({
  trigger: container,
  containerAnimation: horizontalScrollTween,
  start: "left+=" + (container.scrollWidth * 0.4) + " left",
  end: "left+=" + (container.scrollWidth * 0.45) + " left",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo(".box7",
      {
      bottom:"-100px",
      opacity: 0
      },
      {
      bottom: "53vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)",
      }
  ),
  onLeaveBack: () => gsap.to(".box7", {
      bottom: "-100px",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  })
});


//=============================================
//=== Responsiv ===============================
//=============================================
//Autofahrt ist ab 600 langsamer

//die letzte Sprechblase erscheint früher


//=== POPUP ==========================================
//Wenn man auf die box9 klickt, dann wird das Fenster sichtbar.
document.getElementById("openPopup").addEventListener("click", () => {
  console.log("Popup öffnen!"),
  document.getElementById("popup").style.display = "block";
});

//Wenn man auf den Button klickt, dann wird das Fenster geschlossen.
document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("popup").style.display = "none";
});

//Fenster skalieren
const img = document.querySelector(".popup");
const zwanzigbutton = document.getElementById("closePopup");

if(window.innerWidth > 1000) {
  img.style.width = `${window.innerWidth * 0.3}px`;
  zwanzigbutton.style.width = `${window.innerWidth * 0.03}px`;
} else {
  img.style.width = `${window.innerWidth * 0.6}px`;
}




// //=== DEBUG ==========================================
// console.log("container: "+container.scrollWidth);
// console.log("stadt: "+stadt.scrollWidth);
// console.log("skyline: "+skyline.scrollWidth);
// console.log("window: "+window.innerWidth);
// console.log("scroll: "+getScrollAmount());
// console.log("image: "+getImageWidth());

// console.log("--------------");
// console.log("straßetop: "+ straße.top);
// console.log("straßebottom: "+ straße.bottom);
// console.log("auto positioniert: "+ auto.offsetWidth);

// console.log("--------------");
// console.log("Breite der Straße: "+ straße.width);
// console.log("Breite der Box: "+ boxWidth);
// console.log("Schriftart: "+ boxWidth*0.01);

// console.log("--------------");
// console.log("ScrollBreite der Stadt: "+ getCityScrollAmount());
// console.log("Ziel liegt hier: "+ getFirstTarget());
// console.log("Ziel liegt hier: "+ getSecondTarget());

// console.log("--------------");
// console.log("Fensterhöhe x Fensterbreite: "+ window.innerHeight + " x " + window.innerWidth);

// console.log("--------------");
// console.log("Containerbreite: "+ container.scrollWidth);
// console.log("Straßenbreite: "+ straße.width);

// console.log("--------------");
// console.log("Relative Zielposition von der ersten Box:" + getFirstTarget());
// console.log("Relative Zielposition:" + stadt.getBoundingClientRect().width);

// console.log("--------------");
// console.log("Popup:" + document.getElementById("openPopup"));

