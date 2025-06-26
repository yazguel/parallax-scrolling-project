/* Bestimmt wie lange in der Epoche Industrialisierung gescollt werden muss */
function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings_industrialisierung = [
  { selector: "#ebene1", speed: -2 },
  { selector: "#ebene2", speed: -0.5 },
  { selector: "#ebene3", speed: -1.9 },
  { selector: "#ebene4", speed: -1.5 },
  { selector: "#ebene5", speed: -0.8 },
  { selector: "#ebene6", speed: -0.2 },
  { selector: "#ebene7", speed: 0.4 },
  { selector: "#ebene8", speed: 1 },
  { selector: "#ebene9", speed: 0 },
];

settings_industrialisierung.forEach(({ selector, speed }) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getIndustrieScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left right",
        end: "right left",
        scrub: true,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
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
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

  //Schalterbutton Lok

  const button = document.getElementById("toggleButton");

  function toggleLok() {
  let bgimage = getComputedStyle(lok).backgroundImage;

  if (bgimage.includes("aussen")) {
    lok.style.backgroundImage = "url('../images/industrialisierung/Lok_gif_innen.gif')";
    button.innerHTML = "Außenansicht<br>Lok";
  } else {
    lok.style.backgroundImage = "url('../images/industrialisierung/Lok_gif_aussen.gif')";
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
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

  //Sprechblasen

  const industrialisierung_sprechblase1 = document.getElementById("industrialisierung_sprechblase1");
  gsap.to(industrialisierung_sprechblase1, {
      x: () => getIndustrieScrollAmount() * -1.5,
      duration: 10,
      ease: "none",
      scrollTrigger: {
          trigger: "#industrialisierung_sprechblase1",
          start: "left left",
          endTrigger: "#industrialisierung",
          end: "right left",
          scrub: true,
          containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
          invalidateOnRefresh: true,
          markers: true
      }
    });
