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
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings = [
  { selector: "#ebene1", speed: 0 },
  { selector: "#ebene2", speed: -0.5 },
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
        markers: true
    }
  });
}); 

//Lok
const lok = document.querySelector("#lok");
gsap.to(lok, {
    backgroundPosition: () => `${getIndustrieScrollAmount() * -1.5}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left left",
        end: "right left",
        scrub: true,
        containerAnimation: tween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

  //Schalterbutton Lok

  const button = document.getElementById("toggleButton");

  function toggleLok() {
  let bgimage = getComputedStyle(lok).backgroundImage;

  if (bgimage.includes("aussen")) {
    lok.style.backgroundImage = "url('images/Lok_gif_innen.gif')";
    button.innerHTML = "Außenansicht<br>Lok";
  } else {
    lok.style.backgroundImage = "url('images/Lok_gif_aussen.gif')";
    button.innerHTML = "Innenansicht<br>Dampfmaschine";
  }
}

gsap.to(button, {
    x: () => getIndustrieScrollAmount() * -1.5,
    ease: "none",
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left left",
        end: "right left",
        scrub: true,
        containerAnimation: tween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

/*Lok*/
/*
const lok1 = document.querySelector("#lokGif");
gsap.to(lok1, {
  x: () => `${getIndustrieScrollAmount() * 1}`,
  ease: "none",
  scrollTrigger: {
      trigger: "#industrialisierung",
      start: "left left",
      end: "right left",
      scrub: true,
      containerAnimation: tween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
      invalidateOnRefresh: true,
      markers: true
  }
}); 
*/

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

//Lok
/*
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
    markers: true
});
*/