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
        markers: true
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
      markers: true,
      containerAnimation: horizontalScrollTween,
    }
});

tlzukunft
.to("#hg_f", { opacity: 1, duration: 10 *vhToSecz}, 0.000000000001 * vhToSecz)
.to("#vg_f", { opacity: 1, duration: 10 * vhToSecz}, 0.0000000000000001 * vhToSecz)
.to("#typ", { opacity: 1, duration: 300 * vhToSecz}, 300 * vhToSecz)

.to(sb1z, { opacity: 1, duration: 300  * vhToSecz}, 1000 * vhToSecz)
//auto los
.to(sb1z, { opacity: 0, duration: 300  * vhToSecz}, 1500 * vhToSecz)
.to(sb2z, { opacity: 1, duration: 300  * vhToSecz}, 1800 * vhToSecz)
//auto3 los 
.to(sb2z, { opacity: 0, duration: 300  * vhToSecz}, 2300 * vhToSecz)
//auto2 los
 .to(sb3z, { opacity: 1, duration: 300  * vhToSecz}, 2600 * vhToSecz)
 //auto8 los
 .to(sb3z, { opacity: 0, duration: 300  * vhToSecz}, 3100 * vhToSecz)
 //auto6 los
 .to(sb4z, { opacity: 1, duration: 300  * vhToSecz}, 3400 * vhToSecz)
 //auto4
 .to(sb4z, { opacity: 0, duration: 300  * vhToSecz}, 3900 * vhToSecz)
 //auto9
 .to(sb5z, { opacity: 1, duration: 300  * vhToSecz}, 4400 * vhToSecz)
 //auto7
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
