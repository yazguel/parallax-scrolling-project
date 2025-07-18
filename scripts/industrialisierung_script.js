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

  const button = document.getElementById("toggleButton");
  const lokImage = document.querySelector(".lok_spritesheet");

  function toggleLok() {
  const currentSrc = lokImage.getAttribute("src");

  if (currentSrc.includes("aussen")) {
    lokImage.setAttribute("src", "/images/industrialisierung/Lok_spriteSheet64_innen.png");
    button.innerHTML = "Außenansicht<br>Lok";
  } else {
    lokImage.setAttribute("src", "/images/industrialisierung/Lok_spriteSheet64_aussen.png");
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


