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



const totalVWz = 25000;
const totalDurationz = 250;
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
.to("#uni", { opacity: 1, duration: 90 * vhToSecz}, 25000 * vhToSecz);
