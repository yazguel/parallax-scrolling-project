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



const totalVWz = 15000;
const totalDurationz = 150;
const vhToSecz = totalDurationz / totalVWz;

const tlmittelalter = gsap.timeline({
    scrollTrigger: {
      trigger:'#triggerz',
      start: 'left right',
      end:'right left',
      pin: true,
      scrub: true,
      markers: true,
      containerAnimation: horizontalScrollTween,
    }
});

tlmittelalter
.to("#hg_f", { opacity: 1, duration: 0  * vhToSecz}, 0 * vhToSecz)
.to("#vg_f", { opacity: 1, duration: 0  * vhToSecz}, 0 * vhToSecz);



