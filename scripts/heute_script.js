//Falcos JS Abschnitt
const desktop = document.getElementById('desktop')

function showDesktop(){
  desktop.style.display = 'block'
  document.body.style.overflow = 'hidden'
}

function closeDesktop(){
  desktop.style.display = 'none'
  document.body.style.overflow = 'auto' 
}
ScrollTrigger.create({
  trigger: '#heute',
  start: "right right",
  end: "right center+=150px",
  markers: false,
  containerAnimation: horizontalScrollTween,
  onLeave: () => gsap.to(desktop, {
    opacity: 0,
  }),
  onEnterBack: () => gsap.to(desktop, {
    opacity: 1,
  })
});
/*ScrollTrigger.create({
  trigger: '#heute',
  start: "right left",
  end: "left center+=150px",
  markers: false,
  containerAnimation: horizontalScrollTween,
  onLeave: () => gsap.to(desktop, {
    opacity: 0,
  }),
  onEnterBack: () => gsap.to(desktop, {
    opacity: 1,
  })
});*/


const totalVHh = 10700;
const totalDurationh = 1070; // Die Timeline dauert 100 Sekunden (entspricht 10000vh)
const vhToSech = totalDurationh / totalVHh;

function getHeuteScrollAmount() {
    const heute = document.querySelector("#heute");
    return -(heute.scrollWidth - window.innerWidth);
}

const settingsh = [
  { selector: "#scrollh", speed: -1},
   {selector: "#city", speed: -1.0001},
   {selector: "#office", speed: -1.0000001}
]

settingsh.forEach(({selector, speed}) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getHeuteScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#heute",
        start: "left left",
        end: "right right",
        scrub: true,
        containerAnimation: horizontalScrollTween, 
        invalidateOnRefresh: true,
        markers: false
    }
  });
})

const tlToday = gsap.timeline({
    scrollTrigger: {
      trigger: '#triggerh',
      start: 'left left',
      end: `+=${totalVHh}vh`, // wie lange der Scrollbereich sein soll
      pin: true,
      scrub: true,
      markers: false, // nur zur visuellen Kontrolle
      containerAnimation: horizontalScrollTween,
    }
})

tlToday
.to("#office_f", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#city_f", { opacity: 1, duration: 10 * vhToSech}, 0.0000000000000001 * vhToSech)
.to("#uhr5_f", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#uhr5_f", { opacity: 0, duration: 100 *vhToSech, ease: "power1.in"}, 11.000000000001 * vhToSech)
.to("#cloud", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud1", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud2", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud3", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud4", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud5", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud6", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud7", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud8", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#cloud", { opacity: 1, duration: 10 *vhToSech}, 0.000000000001 * vhToSech)
.to("#characterH", {opacity: 1, duration: 300 *vhToSech}, 50 *vhToSech)
.to("#btn", {opacity: 1, duration: 300 *vhToSech}, 50 *vhToSech)

.to("#sb1Heute", {opacity: "1", duration: 800  * vhToSech}, 600 * vhToSech)
.to("#cloud", { left: "80vw", duration: 5000  * vhToSech }, 750 * vhToSech)
.to("#sb1Heute", {opacity: "0", duration: 800  * vhToSech}, 1450 * vhToSech)
.to("#sb2Heute", {opacity: "1", duration: 800  * vhToSech}, 2500 * vhToSech)
.to("#cloud2", { x: "100vw", duration: 5000  * vhToSech }, 1050 * vhToSech)
.to("#sb2Heute", {opacity: "0", duration: 800  * vhToSech}, 3500 * vhToSech)
.to("#sb3Heute", {opacity: "1", duration: 800  * vhToSech}, 4020 * vhToSech)
.to("#cloud3", { x: "100vw", duration: 5000  * vhToSech }, 2010 * vhToSech)
.to("#sb3Heute", {opacity: "0", duration: 800  * vhToSech}, 5020 * vhToSech)
.to("#sb4Heute", {opacity: "1", duration: 800  * vhToSech}, 5800 * vhToSech)
.to("#cloud4", { x: "100vw", duration: 5000  * vhToSech }, 3720 * vhToSech)
.to("#sb4Heute", {opacity: "0", duration: 800  * vhToSech}, 6230 * vhToSech)
.to("#sb5Heute", {opacity: "1", duration: 800  * vhToSech}, 6700 * vhToSech)
.to("#cloud5", { x: "100vw", duration: 5000  * vhToSech }, 4350 * vhToSech)
.to("#sb5Heute", {opacity: "0", duration: 800  * vhToSech}, 7300 * vhToSech)
.to("#cloud6", { x: "100vw", duration: 5000  * vhToSech }, 4930 * vhToSech)
.to("#cloud7", { x: "100vw", duration: 5000  * vhToSech }, 5480 * vhToSech)
.to("#cloud8", { x: "100vw", duration: 5000  * vhToSech }, 5999 * vhToSech)

.to("#office_f", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#city_f", { opacity: 0, duration: 10 * vhToSech}, 11000 * vhToSech)
.to("#cloud", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud1", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud2", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud3", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud4", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud5", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud6", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud7", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud8", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#cloud", { opacity: 0, duration: 10 *vhToSech}, 11000 * vhToSech)
.to("#characterH", {opacity: 0, duration: 300 *vhToSech}, 10700 *vhToSech)
.to("#btn", {opacity: 0, duration: 300 *vhToSech}, 11000 *vhToSech)
