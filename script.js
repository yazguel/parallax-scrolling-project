
 // use a script tag or an external JS file
 document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(Flip,ScrollTrigger,Observer,ScrollToPlugin,Draggable,MotionPathPlugin,EaselPlugin,PixiPlugin,TextPlugin,RoughEase,ExpoScaleEase,SlowMo,CustomEase)
    // gsap code here!
   
    /*gsap.to("#train", {
        scrollTrigger: {
        trigger: "#train",
        troggleActions: "restart pause resume pause",
    },
        x: 980,
        duration: 3,
        delay: 1
    })*/
    
    const tl = gsap.timeline();

    tl.to(".item", { rotateZ: 900, duration: 3 });
    tl.to(".item2", { rotateZ: 900, duration: 3 });
    tl.to(".item3", { rotateZ: 900, duration: 3 });
    tl.to(".item4", { rotateZ: 900, duration: 3 });
    tl.to(".item5", { rotateZ: 900, duration: 3 });

    let sections = gsap.utils.toArray(".parallax");
    gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".container",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + document.querySelector(".container").offsetWidth
        }            
    })

});