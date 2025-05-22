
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
    /*gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".container",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + document.querySelector(".container").offsetWidth
        }            
    })*/

    gsap.to(sections, {
        yPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".container",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + window.innerHeight * sections.length
        }
    });


});


/*const cloudNumber = 4;
const sky = document.getElementById("sky");

for (let index = 0; index < cloudNumber; index++) {
    //objekt wählen
    const cloud = document.getElementById("cloud");

    //objekt klonen
    const clone = cloud.cloneNode(true);

    //random position
    const x = Math.random() * sky.clientWidth;
    const y = Math.random() * sky.clientHeight;

    //positionieren
    clone.style.left = `${x}px`;
    clone.style.top = `${y}px`;
    clone.style.position = "absolute";

    //id entfernen (ids nicht doppelt)
    clone.removeAttribute("id");

    //anhängen
    sky.appendChild(clone);
}
document.getElementById("cloud").style.display = "none";*/