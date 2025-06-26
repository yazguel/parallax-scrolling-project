 window.addEventListener("DOMContentLoaded", () => {
 // timeline für den ursprungsabschnitt (sprechblase, charakterwechsel, zoom)
    const zoomTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".zoom-section", // trigger ist der ursprungsbereich
            start: "top top",         // startpunkt ganz oben
            end: "+=550%",            // länge der scrollanimation
            scrub: true,              // synchron zur scrollposition
            pin: true,                // section bleibt fixiert
            anticipatePin: 1          // verhindert layout-sprünge
        }
    });

    zoomTimeline
        // sprechblase und infoboxen einblenden
        .fromTo(".ursprung-sprechblase", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(".ursprung-info1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.3")
        .fromTo(".ursprung-info2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "+=0.3")

        // sprechblase zeigt 4 verschiedene texte nacheinander
        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.2")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Uga uga! Wir konnten noch keine Werkzeuge benutzen.";
        })

        // char1 ausblenden, char2 ploppt auf
        .to(".char1", { opacity: 0, duration: 0.8 }, "+=0.5")
        .fromTo(".char2",
            { scale: 0, opacity: 1 },
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
            "<+0.2"
        )
        //text2
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

       
        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Sondern nur Steine!";
        })
        //text3
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Erst später konnten wir Werkzeuge benutzen.";
        })
        //text4
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Willst du wissen, wie wir dazu kamen?";
        })
        //text 5
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Ich erzähle es dir.";
        })
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

        // später: char2 ausblenden, char3 ploppt auf
        .to(".char2", { opacity: 0, duration: 0.8 }, "+=0.5")
        .fromTo(".char3",
            { scale: 0, opacity: 1 },
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
            "<+0.2"
        )

        // letzter sprechblasen-text
        .to(".ursprung-sprechblase", { opacity: 0, duration: 0.3 }, "+=1.5")
        .add(() => {
            document.querySelector(".ursprung-sprechblase").innerText = "Wir machen eine Zeitreise!";
        })
        .to(".ursprung-sprechblase", { opacity: 1, duration: 0.5 })

        // zoom in die höhle
        .to(".zoom-target", {
            scale: 4,
            x: 300,
            y: -150,
            transformOrigin: "center center",
            ease: "power2.out",
            duration: 1
        }, "+=1")

        // alles ausblenden
        .to([".ursprung-sprechblase", ".ursprung-info1", ".ursprung-info2", ".char3"], {
            opacity: 0,
            duration: 0.5
        }, "<+0.5");

    });