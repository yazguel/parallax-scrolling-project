/* Bestimmt wie lange in der Epoche Industrialisierung gescollt werden muss */
function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings_industrialisierung = [
  { selector: "#ebene1", speed: -1.28 },
  //{ selector: "#ebene2", speed: -0.7 },
  { selector: "#ebene3", speed: -1.26 },
  { selector: "#ebene4", speed: -1.1 },
  { selector: "#ebene5", speed: -0.9 },
  { selector: "#ebene6", speed: -0.3 },
  { selector: "#ebene7", speed: 0.3 },
  { selector: "#ebene8", speed: 0.6 },
  //{ selector: "#ebene9", speed: -1 },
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

//Wolken
gsap.to("#ebene2", {
    backgroundPosition: () => `${getIndustrieScrollAmount()}px bottom`,
    ease: "none",
    duration: 100,
    repeat: -1,
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left right",
        end: "right left",
        scrub: false,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

  gsap.to("#ebene9", {
    backgroundPosition: () => `${getIndustrieScrollAmount()}px bottom`,
    ease: "none",
    duration: 300,
    repeat: -1,
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left right",
        end: "right left",
        scrub: false,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: true
    }
  });

//Lok
/*const lok = document.querySelector("#lok");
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
  });*/
  
  gsap.to(".lok_wrapper", {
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


   gsap.to(".lok_spritesheet", {
    x: "-100%",
    ease: "steps(64)",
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
  // Bilder für die Lok-Ansichten vorladen
  //const preloadAussen = new Image();
  //preloadAussen.src = "/images/industrialisierung/Lok_spriteSheet64_aussen.png";

  //const preloadInnen = new Image();
  //preloadInnen.src = "/images/industrialisierung/Lok_spriteSheet64_innen.png";

  
  const button = document.getElementById("toggleButton");
  const lokImage = document.querySelector(".lok_spritesheet");

  function toggleLok() {
  const currentSrc = lokImage.getAttribute("src");

  if (currentSrc.includes("aussen")) {
    lokImage.setAttribute("src", "/images/industrialisierung/Lok_innen_final_spritesheet.png");
    button.innerHTML = "Außenansicht<br>Lok";
  } else {
    lokImage.setAttribute("src", "/images/industrialisierung/Lok_aussen_final_spritesheet.png");
    button.innerHTML = "Innenansicht<br>Dampfmaschine";
  }
}
/*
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
*/  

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

      //Position alle Sprechblasen
  gsap.to(".industrialisierung_sprechblase", {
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
    //Sprechblase 1
        //Opacity... Einblenden
  ScrollTrigger.create({
    trigger: "#trigger_marker1",
    start: "left left",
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
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#industrialisierung_sprechblase1", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

      //Sprechblase 2
        //Opacity... Einblenden
  ScrollTrigger.create({
    trigger: "#trigger_marker2",
    start: "left left",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.fromTo("#industrialisierung_sprechblase2", 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeave: () => {
      gsap.to("#industrialisierung_sprechblase2", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#industrialisierung_sprechblase2", 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#industrialisierung_sprechblase2", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

       //Sprechblase 3
        //Opacity... Einblenden
  ScrollTrigger.create({
    trigger: "#trigger_marker3",
    start: "left left",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.fromTo("#industrialisierung_sprechblase3", 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeave: () => {
      gsap.to("#industrialisierung_sprechblase3", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#industrialisierung_sprechblase3", 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#industrialisierung_sprechblase3", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

       //Sprechblase 4
        //Opacity... Einblenden
  ScrollTrigger.create({
    trigger: "#trigger_marker4",
    start: "left left",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.fromTo("#industrialisierung_sprechblase4", 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeave: () => {
      gsap.to("#industrialisierung_sprechblase4", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#industrialisierung_sprechblase4", 
        { opacity: 1, duration: 0.4, ease: "power1.out" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#industrialisierung_sprechblase4", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

  //Infoboxen
    //Infobox 1
ScrollTrigger.create({
  trigger: "#industrialisierung_info1",
  containerAnimation: horizontalScrollTween,
  start: "right right",
  end: "left right",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo("#industrialisierung_info1",
      {
      top: "+5vh",
      opacity: 0
      },
      {
      top:"20vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)"
      }
  ),
  onLeaveBack: () => gsap.to("#industrialisierung_info1", {
      top: "+5vh",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  }) 
});
      //Infobox 2
ScrollTrigger.create({
  trigger: "#industrialisierung_info2",
  containerAnimation: horizontalScrollTween,
  start: "right right",
  end: "left right",
  toggleActions: "play none none reverse",
  invalidateOnRefresh: true,
  onEnter: () => gsap.fromTo("#industrialisierung_info2",
      {
      top: "+5vh",
      opacity: 0
      },
      {
      top:"20vh",
      opacity: 1,
      duration: 0.8,
      ease: "back.out(2)"
      }
  ),
  onLeaveBack: () => gsap.to("#industrialisierung_info2", {
      top: "+5vh",
      opacity: 0,
      duration: 0.4,
      ease: "power1.in"
  }) 
});
  /*
const trigger_marker1 = document.querySelector("#trigger_marker1");
gsap.to(trigger_marker1, {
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
  const trigger_marker1_center = trigger_marker1.offsetLeft + trigger_marker1.offsetWidth / 2;
  const trigger_marker2 = document.querySelector("#trigger_marker2");
  const trigger_marker2_center = trigger_marker2.offsetLeft + trigger_marker2.offsetWidth / 2;
  
  const abstand_trigger_marker1_2 = trigger_marker2_center - trigger_marker1_center;
  
  const industrialisierung_sprechblase1_scrollAmount = abstand_trigger_marker1_2 - industrialisierung_sprechblase1.scrollWidth;

  gsap.to(industrialisierung_sprechblase1, {
      x: industrialisierung_sprechblase1_scrollAmount * 0.1,
      ease: "none",
      scrollTrigger: {
          trigger: "#industrialisierung_sprechblase1",
          start: () => {
            
            return `left left+=${trigger_marker1_center}`;
          },
          end: () => {
            
            return `left+=${abstand_trigger_marker1_2} left+=${trigger_marker2_center}`;
          },
          
          scrub: true,
          containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
          invalidateOnRefresh: true,
          markers: true
      }
    });
  
    ScrollTrigger.create({
      trigger: "#industrialisierung_sprechblase1",
      start: () => {
            
            return `left left+=${trigger_marker1_center}`;
      },
      end: () => {
            
            return `left+=${abstand_trigger_marker1_2} left+=${trigger_marker2_center}`;
          },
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
*/

