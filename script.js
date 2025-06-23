

//Falcos JS Abschnitt
const totalVH = 10000;
const totalDuration = 100; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
const vhToSec = totalDuration / totalVH;

const sb1 = document.querySelector('#sb1')
const cloud1 = document.querySelector('#cloud')
const cloud2 = document.querySelector('#cloud2')

const heute = document.querySelector('#heute')

const tlToday = gsap.timeline({
    scrollTrigger: {
      trigger: heute,
      start: "top top",
      end: `+=${totalVH}vh`, // wie lange der Scrollbereich sein soll
      pin: true,
      scrub: true,
      markers: true, // nur zur visuellen Kontrolle
      invalidateOnRefresh: true,
    }
})
tlToday
.to("#cloud", { x: "100vw", duration: 5000  * vhToSec }, 2200 * vhToSec)
.to("#cloud2", { x: "50vw", duration: 5000  * vhToSec }, 2200 * vhToSec)
