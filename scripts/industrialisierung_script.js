function getIndustrieScrollAmount() {
    const industrie = document.querySelector("#industrialisierung");
    return -(industrie.scrollWidth - window.innerWidth);
}

const settings_industrialisierung = [
  { selector: "#ebene1", speed: -1.28 },
  //{ selector: "#ebene2", speed: -0.7 },
  { selector: "#ebene3", speed: -1.27 },
  { selector: "#ebene4", speed: -1.12 },
  { selector: "#ebene5", speed: -1.02 },
  { selector: "#ebene6", speed: -0.8 },
  { selector: "#ebene7", speed: -0.4 },
  { selector: "#ebene8", speed: 0 },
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
        markers: false
    }
  });
}); 

//Wolken
gsap.to("#ebene2", {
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
        markers: false
    }
  });

  gsap.to("#ebene9", {
    backgroundPosition: () => `${getIndustrieScrollAmount()}px bottom`,
    ease: "none",
    duration: 500,
    repeat: -1,
    scrollTrigger: {
        trigger: "#industrialisierung",
        start: "left right",
        end: "right left",
        scrub: false,
        containerAnimation: horizontalScrollTween, //stellt sicher, dass das div für Industrialisierung mit Markern erkannt wird. Marker relativ zur horizontalen tween Animation
        invalidateOnRefresh: true,
        markers: false
    }
  });

//Lok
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
        markers: false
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
        markers: false
    }
  });


  //Schalterbutton Lok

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
        markers: false
    }
  });

  //zum Debuggen
document.addEventListener("click", e => {
  console.log("Klick erkannt auf:", e.target);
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
        markers: false
    }
  });
    //Sprechblase 1
        //Opacity... Einblenden
  ScrollTrigger.create({
    trigger: "#trigger_marker1",
    start: "left left",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: false,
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
    markers: false,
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
    markers: false,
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
    markers: false,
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
    markers: false,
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
    markers: false,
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
