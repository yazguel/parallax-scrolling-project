gsap.registerPlugin(ScrollTrigger);
//Warten, bis alle Elemente geladen haben
window.addEventListener('load', function () {
    //Diese Funktion berechnet nochmal alle größen neu, wenn die 
    //Fenstergröße geändet wird
    function updateLayout() {

      

        //=== Variablen / Selektoren ===========================================
        
        //>> Alle .skyline-Ebenen sollen dieselbe Breite haben wie #flexStadt
        let stadtWidth = document.getElementById('flexStadt').scrollWidth;
        let skylines = document.querySelectorAll('.skyline'); //Nodelist!

        //für jedes Element aus dem Array tue: setze in CSS width = stadtBreite
        skylines.forEach(element => {
            element.style.width = stadtWidth +"px";
        });


        //>> Horizontales Scrollen (1) 
        let container = document.querySelector("#container");
        let containerLength = (container.scrollWidth - window.innerWidth);

        //>> Parallax Scrolling (2)
        let skyline = document.querySelector(".skyline");
        let skylineLength = (skyline.scrollWidth) - window.innerWidth;

        //>> Parallax Scrolling (3)
        let stadt = document.querySelector("#flexStadt"); //Nodelist
        let stadtLength = (stadt.scrollWidth - window.innerWidth);
        console.log(stadtLength);

        //=== GSAP Defaults / Setup ===========================================
        ScrollTrigger.defaults({
            markers: true,
        });
        //=== Timeline (falls du eine brauchst) ===========================================



        //=== Tweens und Animationen ===========================================
        
        //>> Horizontales Scrollen (1)
        //Container nach links bewegen: Differenz zwischen Viewport und gesamten Container. 
        gsap.to (container, {
            x: -containerLength,
            ease: "none",
            scrollTrigger: {
                trigger: container,
                //container soll stehen bleiben
                pin: true,
                scrub: 0.1, //oder lieber 0.1?
                start: "top top",
                end: "+=" + containerLength,
                //invalidateOnRefresh: true,
                id: "container",
            }
        });


        //>> Parallax Scrolling (2)
        //Jede .skyline-Ebene bewegt sich unterschiedlich schnell
        gsap.fromTo (".z1", //hinten
        {
            backgroundPosition: "0% 100%", //default ist left top. Ich will left bottom also 0 100.
        } , { 
            backgroundPosition: "-10% 100%", //je kleiner die Zahl, desto kleiner die Verschiebung, desto langsamer
            ease: "none",
            scrollTrigger: {
                trigger: ".z1",
                start: "top top",
                end: "+=" + skylineLength - (skylineLength*0.1),
                scrub: true,
                id: "z1",
            }
        });

        gsap.fromTo(".z2", 
        {
            backgroundPosition: "0% 100%",
        } , {
            backgroundPosition: "-25% 100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".z2",
                start: "top top",
                end: "+=" + skylineLength - (skylineLength*0.25),
                scrub: true,
                id: "z2",
            }
        });

        gsap.fromTo(".z3", 
        {
            backgroundPosition: "0% 100%",
        } , {
            backgroundPosition: "-50% 100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".z3",
                start: "top top",
                end: "+=" + skylineLength - (skylineLength*0.5),
                scrub: true,
                id: "z3",
            }
        });

        //bis hier funktioniert alles!!


        //>> Parallax Scrolling (3)
        //Die Gebäude bewegen sich am schnellsten im Vordergrund
        gsap.fromTo("#flexStadt", 
        {
             x: 0,
        } , {
            x: -stadtLength,
            ease: "none",
            scrollTrigger: {
                trigger: "#flexStadt",
                start: "top top",
                end: "+=" + stadtLength,
                scrub: true,
                id: "stadt",
            }
        });

        // ab hier wird weiter gescrollt. 
        // D.h. die Gebäude sind für den overflow verantwortlich

        //--> wenn ich .stadt statt #flexStadt benutze, funktioniert es
        // der container hat eine größere Größe als die Elemente drin, eventuell.

        //>> Auto Spritesheet-Animation (4)
        gsap.to (".auto_spritesheet", {
            x: "-100%",             //Bild bewegen
            ease: "steps(20)",      //in 20 Schritten, da 20 Frames
            scrollTrigger: {
                trigger: ".auto",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,  //Animation ist mit dem Scrollen synchronisiert
                toggleActions: "play pause resume reset",
                id: "auto",
            }
        });





        //Beim Ändern der Fenstergröße wird die Funktion aufgerufen 
        //- also werden die Größen neu berechnet 
        window.addEventListener('resize', updateLayout);

        //Sicherheitshalber, damit die Trigger nochmal refresht werden.
        ScrollTrigger.refresh()
    }

    //Aufrufen zum Refreshen
    updateLayout();
});