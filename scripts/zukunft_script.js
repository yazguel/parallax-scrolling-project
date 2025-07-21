function getZukunftScrollAmount() {
    const zukunft = document.querySelector("#zukunft");
    return -(zukunft.scrollWidth - window.innerWidth);
}

const settingsz = [
  { selector: "#scroll", speed: -1},
  { selector: "#hg", speed: -1},
  { selector: "#vg", speed: -1},
];

settingsz.forEach(({ selector, speed }) => {
  const el = document.querySelector(selector);
  gsap.to(el, {
    backgroundPosition: () => `${getZukunftScrollAmount() * speed}px bottom`,
    ease: "none",
    scrollTrigger: {
        trigger: "#zukunft",
        start: "left left",
        end: "right right",
        scrub: true,
        containerAnimation: horizontalScrollTween, 
        invalidateOnRefresh: true,
        markers: false
    }
  });
});



const totalVWz = 10000;
const totalDurationz = 100;
const vhToSecz = totalDurationz / totalVWz;

const tlzukunft = gsap.timeline({
    scrollTrigger: {
      trigger:'#triggerz',
      start: 'left left',
      end:`+=${totalVWz}vw`,
      pin: true,
      scrub: true,
      markers: false,
      containerAnimation: horizontalScrollTween,
    }
});

tlzukunft
.to("#hg_f", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#uhr5_f", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#uhr5_f", { opacity: 0, duration: 100 *vhToSecz, ease: "power1.in"}, 11.000000000001 * vhToSecz)
.to("#vg_f", { opacity: 1, duration: 10 * vhToSecz}, 0.0000000000000001 * vhToSecz)
.to("#auto", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto2", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto3", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto4", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto5", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto6", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto7", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto8", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#auto9", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#hge2", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#hge3", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#typ", { opacity: 1, duration: 300 * vhToSecz}, 300 * vhToSecz)

.to(sb1z, { opacity: 1, duration: 300  * vhToSecz}, 1000 * vhToSecz)
.to(auto8, { left: "10vw", duration: 600 * vhToSecz }, 1000 * vhToSecz)
.to(sb1z, { opacity: 0, duration: 300  * vhToSecz}, 1500 * vhToSecz)
.to(auto3, { left: "10vw", duration: 1000  * vhToSecz}, 1500 * vhToSecz) 
.to(sb2z, { opacity: 1, duration: 300  * vhToSecz}, 1800 * vhToSecz)
.to(auto2, { right: "10vw", duration: 1200  * vhToSecz}, 1800 * vhToSecz)
.to(sb2z, { opacity: 0, duration: 300  * vhToSecz}, 2300 * vhToSecz)
.to(auto9, { left: "10vw", duration: 600 * vhToSecz }, 2300 * vhToSecz)
 .to(sb3z, { opacity: 1, duration: 300  * vhToSecz}, 2600 * vhToSecz)
 .to(auto4, { left: "10vw", duration: 1000  * vhToSecz}, 2600 * vhToSecz) 
 .to(sb3z, { opacity: 0, duration: 300  * vhToSecz}, 3100 * vhToSecz)
 .to(auto6, { right: "10vw", duration: 1200  * vhToSecz}, 3100 * vhToSecz)
 .to(sb4z, { opacity: 1, duration: 300  * vhToSecz}, 3400 * vhToSecz)
 .to(auto, { left: "10vw", duration: 600 * vhToSecz }, 3400 * vhToSecz)
 .to(sb4z, { opacity: 0, duration: 300  * vhToSecz}, 3900 * vhToSecz)
 .to(auto5, { left: "10vw", duration: 1000  * vhToSecz}, 3900 * vhToSecz) 
 .to(sb5z, { opacity: 1, duration: 300  * vhToSecz}, 4400 * vhToSecz)
 .to(auto7, { right: "10vw", duration: 1200  * vhToSecz}, 4400 * vhToSecz)
 .to(sb5z, { opacity: 0, duration: 300  * vhToSecz}, 4700 * vhToSecz)
 .to(hg2, { opacity: 1, duration: 400  * vhToSecz}, 5000 * vhToSecz)
 .to(sb6z, { opacity: 1, duration: 300  * vhToSecz}, 5700 * vhToSecz)
 .to(sb6z, { opacity: 0, duration: 300  * vhToSecz}, 6200 * vhToSec)
 .to(typ, { opacity: 0, duration: 300  * vhToSecz}, 6700 * vhToSec)
 .to(uni, { opacity: 1, duration: 400  * vhToSecz}, 7000 * vhToSecz)
 .to(stuhl, { opacity: 1, duration: 400  * vhToSecz}, 7000 * vhToSecz)
  .to(stuhl2, { opacity: 1, duration: 400  * vhToSecz}, 7000 * vhToSecz)
  .to(stuhl3, { opacity: 1, duration: 400  * vhToSecz}, 7000 * vhToSecz)
  .to(stuhl4, { opacity: 1, duration: 400  * vhToSecz}, 7000 * vhToSecz)
  .to(typ, { top:"52vh",right: "66vw",backgroundSize: "25vw 50vh", duration: 100  * vhToSecz}, 7000 * vhToSecz)
  .to(typ, { opacity: 1, duration: 300  * vhToSecz}, 7800 * vhToSecz)
  .to(lasse, { opacity: 1, duration: 300  * vhToSecz}, 7800 * vhToSecz)
  .to(yazguel, { opacity: 1, duration: 300  * vhToSecz}, 8100 * vhToSecz)
  .to(romZ, { opacity: 1, duration: 300  * vhToSecz}, 8100 * vhToSecz)
  .to(falco, { opacity: 1, duration: 300  * vhToSecz}, 8400 * vhToSecz)
  .to(infoZ, { opacity: 1, duration: 300  * vhToSecz}, 8400 * vhToSecz)
  .to(samedcan, { opacity: 1, duration: 300  * vhToSecz}, 8700 * vhToSecz)
  .to(steinzeitZ, { opacity: 1, duration: 300  * vhToSecz}, 8700 * vhToSecz)
  .to(maria, { opacity: 1, duration: 300  * vhToSecz}, 9000 * vhToSecz)
  .to(nycZ, { opacity: 1, duration: 300  * vhToSecz}, 9000 * vhToSecz)
  .to(adelia, { opacity: 1, duration: 300  * vhToSecz}, 9300 * vhToSecz)
  .to(ursprungZ, { opacity: 1, duration: 300  * vhToSecz}, 9300 * vhToSecz)
  .to(emma, { opacity: 1, duration: 300  * vhToSecz}, 9600 * vhToSecz)
  .to(zugeZ, { opacity: 1, duration: 300  * vhToSecz}, 9600 * vhToSecz)
  .to(nils, { opacity: 1, duration: 300  * vhToSecz}, 9900 * vhToSecz)
  .to(mittelalterZ, { opacity: 1, duration: 300  * vhToSecz}, 9900 * vhToSecz)
.to("#uni", { opacity: 1, duration: 90 * vhToSecz}, 10000 * vhToSecz);
