/* Bestimmt wie lange in der Epoche Industrialisierung gescollt werden muss */
function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings_industrialisierung = [
  { selector: "#ebene1", speed: -1.28 },
  { selector: "#ebene2", speed: -1.4 },
  { selector: "#ebene3", speed: -1.26 },
  { selector: "#ebene4", speed: -1.1 },
  { selector: "#ebene5", speed: -0.9 },
  { selector: "#ebene6", speed: -0.3 },
  { selector: "#ebene7", speed: 0.3 },
  { selector: "#ebene8", speed: 0.6 },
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
    backgroundPosition: () => `${getIndustrieScrollAmount() * -1.1433}px bottom`,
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
    x: () => getIndustrieScrollAmount() * -1.1433,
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
const trigger_marker = document.querySelector("#trigger_marker1");
gsap.to(trigger_marker, {
    x: () => getIndustrieScrollAmount() * -1.1433,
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

  const industrialisierung_sprechblase1 = document.getElementById("industrialisierung_sprechblase1");
  
  gsap.to(industrialisierung_sprechblase1, {
      x: () => getIndustrieScrollAmount() * -1.1105,
      ease: "none",
      scrollTrigger: {
          trigger: "#industrialisierung_sprechblase1",
          start: () => {
            const trigger_marker_center = trigger_marker.offsetLeft + trigger_marker.offsetWidth / 2;
            return `left left+=${trigger_marker_center}`;
          },
          endTrigger: "#industrialisierung",
          end: "right left",
          scrub: true,
          containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
          invalidateOnRefresh: true,
          markers: true
      }
    });
  
    ScrollTrigger.create({
      trigger: "#industrialisierung_sprechblase1",
      start: () => {
            const trigger_marker_center = trigger_marker.offsetLeft + trigger_marker.offsetWidth / 2;
            return `left left+=${trigger_marker_center}`;
      },
      endTrigger: "#industrialisierung",
      end: "right left",
      containerAnimation: horizontalScrollTween,
      markers: true,
      onEnter: () => {
        gsap.fromTo("#industrialisierung_sprechblase1", 
          { opacity: 0 }, 
          { opacity: 1, duration: 0.4, ease: "power1.out" }
        );
      },
      onLeave: () => {
        gsap.to("#industrialisierung_sprechblase1", 
          { opacity: 0, duration: 0.4, ease: "power1.in" }
        );
      },
      onEnterBack: () => {
        gsap.to("#industrialisierung_sprechblase1", 
          { opacity: 1, duration: 0.1, ease: "power1.out" }
        );
      },
      onLeaveBack: () => {
        gsap.to("#industrialisierung_sprechblase1", 
          { opacity: 0, duration: 0.1, ease: "power1.in" }
        );
      }
    });


