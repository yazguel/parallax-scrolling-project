//Falcos JS Abschnitt
//const totalVH = 10000;
//const totalDuration = 100; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
//const vhToSec = totalDuration / totalVH;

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
.to("#sb1Heute", {opacity: "1", duration: 800  * vhToSec}, 600 * vhToSec)
.to("#cloud", { left: "80vw", duration: 5000  * vhToSec }, 750 * vhToSec)
.to("#sb1Heute", {opacity: "0", duration: 800  * vhToSec}, 1450 * vhToSec)
.to("#sb2Heute", {opacity: "1", duration: 800  * vhToSec}, 2500 * vhToSec)
.to("#cloud2", { x: "100vw", duration: 5000  * vhToSec }, 1050 * vhToSec)
.to("#sb2Heute", {opacity: "0", duration: 800  * vhToSec}, 3500 * vhToSec)
.to("#sb3Heute", {opacity: "1", duration: 800  * vhToSec}, 4020 * vhToSec)
.to("#cloud3", { x: "100vw", duration: 5000  * vhToSec }, 2010 * vhToSec)
.to("#sb3Heute", {opacity: "0", duration: 800  * vhToSec}, 5020 * vhToSec)
.to("#sb4Heute", {opacity: "1", duration: 800  * vhToSec}, 5800 * vhToSec)
.to("#cloud4", { x: "100vw", duration: 5000  * vhToSec }, 3720 * vhToSec)
.to("#sb4Heute", {opacity: "0", duration: 800  * vhToSec}, 6230 * vhToSec)
.to("#sb5Heute", {opacity: "1", duration: 800  * vhToSec}, 6700 * vhToSec)
.to("#cloud5", { x: "100vw", duration: 5000  * vhToSec }, 4350 * vhToSec)
.to("#sb5Heute", {opacity: "0", duration: 800  * vhToSec}, 7300 * vhToSec)
.to("#cloud6", { x: "100vw", duration: 5000  * vhToSec }, 4930 * vhToSec)
.to("#cloud7", { x: "100vw", duration: 5000  * vhToSec }, 5480 * vhToSec)
.to("#cloud8", { x: "100vw", duration: 5000  * vhToSec }, 5999 * vhToSec)