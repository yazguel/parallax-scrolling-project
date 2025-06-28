 gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
 
 // horizontale elemente vorbereiten
    const horizontalWrapper = document.querySelector(".horizontal-wrapper");
    const horizontalSection = document.querySelector(".horizontal-scroll-section");
    const slides = document.querySelectorAll(".horizontal-slide");
    const timelineItems = document.querySelectorAll(".timeline-item");
    const panelWidth = window.innerWidth;
    const totalScroll = panelWidth * (slides.length - 1);


        //Berechnung der Scroll-Weite
    function getScrollAmount(){
        let horizontalSectionWidth = horizontalSection.scrollWidth; //scrollWidth --> width of an element, including padding, excluding borders, scrollbars or margins
        return -(horizontalSectionWidth - window.innerWidth);
    }
      // horizontales scrollen für die slides (epochen)
    const horizontalScrollTween = gsap.to(horizontalSection, {
        x: getScrollAmount,
        duration: 3, //hier nicht relevant, da die Animation mit Scrub im Scroll Trigger an die Scroll-Position geknüpft wird
        ease: "none"
    });

    ScrollTrigger.create({
        trigger:".horizontal-wrapper",
        start:"top",
        end: () => `+=${getScrollAmount() * -1}`, //bestimmt die Schnelligkeit der Animation
        pin:true,
        animation:horizontalScrollTween,
        scrub:1,
        invalidateOnRefresh:true,
        markers:true
    })


        // timelinepunkt „ursprung“ aktiv halten solange der bereich sichtbar ist
    ScrollTrigger.create({
        trigger: ".zoom-section",
        start: "top top",
        end: "bottom bottom",
        onEnter: () => {
            timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
        },
        onEnterBack: () => {
            timelineItems.forEach((el, i) => el.classList.toggle("active", i === 0));
        }
    });

  

    // bei klick auf timelinepunkte zur passenden epoche scrollen
    timelineItems.forEach(item => {
        item.addEventListener("click", () => {
            const index = parseInt(item.dataset.index);
            if (index === 0) {
                gsap.to(window, {
                    scrollTo: {
                        y: document.querySelector(".zoom-section").offsetTop
                    },
                    duration: 1,
                    ease: "power2.inOut"
                });
                return;
            }

            const panelIndex = index - 1;
            const targetX = panelIndex * panelWidth;
            const scrollStart = horizontalScrollTween.scrollTrigger.start;
            const scrollEnd = horizontalScrollTween.scrollTrigger.end;
            const scrollRange = scrollEnd - scrollStart;
            const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
            const scrollRatio = targetX / totalScrollableWidth;
            const targetScrollY = scrollStart + scrollRange * scrollRatio;

            gsap.to(window, {
                scrollTo: {
                    y: targetScrollY,
                    autoKill: false
                },
                duration: 0.5
            });
        });
    });

    // nach dem zoom automatisch zur ersten epoche scrollen
    /*
    ScrollTrigger.create({
        trigger: ".zoom-section",
        start: "bottom bottom",
        once: true,
        onEnter: () => {
            const panelIndex = 0;
            const targetX = panelIndex * panelWidth;
            const scrollStart = horizontalScrollTween.scrollTrigger.start;
            const scrollEnd = horizontalScrollTween.scrollTrigger.end;
            const scrollRange = scrollEnd - scrollStart;
            const totalScrollableWidth = horizontalSection.scrollWidth - panelWidth;
            const scrollRatio = targetX / totalScrollableWidth;
            const targetScrollY = scrollStart + scrollRange * scrollRatio;

            gsap.to(window, {
                scrollTo: {
                    y: targetScrollY,
                    autoKill: false
                },
                duration: 1,
                ease: "power2.inOut"
            });
        }
    });
*/
    // timeline zurücksetzen, wenn man nach oben scrollt
    ScrollTrigger.create({
        trigger: horizontalWrapper,
        start: "top top",
        onEnter: () => {
            if (horizontalScrollTween.progress() < 0.01) {
                horizontalScrollTween.invalidate().progress(0);
            }
        },
        onLeaveBack: () => {
            timelineItems.forEach(btn => btn.classList.remove("active"));
        }
    });

    /*Übergang Uhr*/
    

/*schon oben: const slides = document.querySelectorAll(".horizontal-slide");*/
/*
slides.forEach((slide) => {
    ScrollTrigger.create({
        trigger: slide,
        start: "right right", 
        end: "right left", 
        containerAnimation: horizontalScrollTween,
        onEnter: () => {
            gsap.fromTo("#uhr",
                { width: "auto", height: "100%" },
                { width: "100vw", height: "auto", opacity: 1, duration: 0.5, ease: "power1.in" }
            );
        },
        onLeave: () => {
            gsap.fromTo("#uhr",
                { width: "100vw", height: "auto" },
                { width: "auto", height: "100%", opacity: 0, duration: 0.5, ease: "power1.out" }
            );
        },
        onEnterBack: () => {
            gsap.fromTo("#uhr",
                { width: "auto", height: "100%" },
                { width: "100vw", height: "auto", opacity: 1, duration: 0.5, ease: "power1.in" }
            );
        },
        onLeaveBack: () => {
            gsap.fromTo("#uhr",
                { width: "100vw", height: "auto" },
                { width: "auto", height: "100%", opacity: 0, duration: 0.5, ease: "power1.out" }
            );
        },
        markers: true, // true für Debug-Zwecke
    });
});
*/
  ScrollTrigger.create({
    trigger: "#steinzeit",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.to("#uhr1",  
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr1", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr1", 
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr1", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

  ScrollTrigger.create({
    trigger: "#antike",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.to("#uhr2",  
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr2", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr2", 
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr2", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });

   ScrollTrigger.create({
    trigger: "#mittelalter",
    start: "right right",
    end: "right left",
    containerAnimation: horizontalScrollTween,
    markers: true,
    onEnter: () => {
      gsap.to("#uhr3",  
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeave: () => {
      gsap.to("#uhr3", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    },
    onEnterBack: () => {
      gsap.to("#uhr3", 
        { opacity: 1, duration: 0.4, ease: "power1.in" }
      );
    },
    onLeaveBack: () => {
      gsap.to("#uhr3", 
        { opacity: 0, duration: 0.4, ease: "power1.in" }
      );
    }
  });
