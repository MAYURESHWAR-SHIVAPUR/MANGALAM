
window.addEventListener("load", () => {

    const t1 = gsap.timeline()

    t1.from(["#header nav", "#header  article"], {
        y: -80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,

    })
        .from(["#Content p"], {
            x: -100,
            opacity: 0,
            duration: 0.5,
        })
        .from(["#Content #Hero figure"], {
            x: -100,
            opacity: 0,
            duration: 0.5,
        })

        .from([
            "#Content #Hero aside nav",
            "#Content #Hero aside section h1",
            "#Content #Hero aside  section ul",
            "#Content #Hero aside section #block",
            "#Content #Hero aside  section article",
        ], {
            x: 100,
            // y:-50,
            opacity: 0,
            duration: 1,
            stagger: 0.5
        }, "<"
        )
        .from(["#Content footer"], {
            x: -100,
            opacity: 0,
            duration: 0.5,
        })


    gsap.registerPlugin(ScrollTrigger)

    //-------------------------- Technical ---------------------------------------
    const Technical = gsap.timeline({
        scrollTrigger: {
            trigger: "#Technical",
            start: "top 20%"
        }
    })

    Technical.from("#Technical > *", {
        y: 80,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })
        .from([".spec-table thead", ".spec-table tbody > *"], {
            y: 80,
            opacity: 0,
            duration: 0.7,
            stagger: 0.2
        })

    //-------------------------- Build ---------------------------------------

    const Build = gsap.timeline({
        scrollTrigger: {
            trigger: "#Build",
            start: "top 20%"
        }
    })

    Build.from("#Build > *", {
        y: 80,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })
        .from(["#Build .features-grid > *"], {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.5,
            ease: "back.out(1.7)",
        })


    //-------------------------- Frequently ---------------------------------------

    const Frequently = gsap.timeline({
        scrollTrigger: {
            trigger: "#Frequently",
            start: "top 90%",
            end: "top -50%",
            scrub: true,

        }
    })

    Frequently.from("#Frequently > *", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.5,

    })
        .from(["#Frequently .faq_container > *"], {
            y: 80,
            opacity: 0,
            // duration: 1,
            stagger: 0.5,
            ease: "back.out(1.7)",
        })
        .from(["#Frequently .catalogue_container"], {
            y: 80,
            opacity: 0,
            // duration: 1,
            stagger: 0.5,
            ease: "back.out(1.7)",
        })


    //-------------------------- Versatile ---------------------------------------

    const Versatile = gsap.timeline({
        scrollTrigger: {
            trigger: "#Versatile",
            start: "top 60%"
        }
    })

    Versatile.from("#Versatile #first > *", {
        x: -180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })
        .fromTo(["#Versatile #second > *"], {
            scale: 0,
            duration: 1,
            ease: "back.out(1.7)",
        }, {
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)",
        }, "<")
        .from("#Versatile .wrapper > *", {
            x: 1500,
            duration: 1,
            stagger: 0.3,
            // ease: "back.out(1.7)",
        })

    //-------------------------- Advanced ---------------------------------------

    const Advanced = gsap.timeline({
        scrollTrigger: {
            trigger: "#Advanced",
            start: "top 60%"
        }
    })

    Advanced.from("#Advanced > *", {
        y: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })
        .fromTo(["#Advanced #Process nav > *"], {
            y: 50,
            opacity: 0,
            duration: 0.5,
            stagger: 0.2
        }, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.2
        })
        .from("#Advanced article aside > *", {
            x: 180,
            opacity: 0,
            duration: 0.5,
            stagger: 0.2
        })
        .from("#Advanced article figure > *", {
            y: 180,
            opacity: 0,
        }, "<")


    //-------------------------- Trusted ---------------------------------------

    const Trusted = gsap.timeline({
        scrollTrigger: {
            trigger: "#Trusted",
            start: "top 60%"
        }
    })

    Trusted.from("#Trusted > *", {
        y: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    }).from("#Trusted .wrapper > *", {
        x: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })

    //-------------------------- Piping ---------------------------------------

    const Piping = gsap.timeline({
        scrollTrigger: {
            trigger: "#Piping",
            start: "top 60%"
        }
    })

    Piping.from("#Piping > *", {
        y: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2,
        ease: "back.out(1.7)",
    }).from("#Piping .wrapper > *", {
        x: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })

    //-------------------------- Resource ---------------------------------------

    const Resource = gsap.timeline({
        scrollTrigger: {
            trigger: "#Resource",
            start: "top 60%"
        }
    })

    Resource.from("#Resource > *", {
        y: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2,
        ease: "back.out(1.7)",
    }).from("#Resource .catalogue_container > *", {
        x: 180,
        opacity: 0,
        duration: 0.8,
        stagger: 0.4
    })

    //-------------------------- Contact_Us ---------------------------------------

    const Contact_Us = gsap.timeline({
        scrollTrigger: {
            trigger: "#Contact_Us",
            start: "top 60%"
        }
    })

    Contact_Us.from("#Contact_Us article > *", {
        y: 180,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2,
        ease: "back.out(1.7)",
    })
        .from("#Contact_Us form", {
            scale: 0,
            duration: 0.8,
        }).from("#Contact_Us form > *", {
            x: 180,
            opacity: 0,
            duration: 0.5,
            stagger: 0.2
        })


    //-------------------------- footer ---------------------------------------

    const footer = gsap.timeline({
        scrollTrigger: {
            trigger: ".footer",
            start: "top 60%"
        }
    })

    footer.from(".footer section ", {
        scale:0,
        duration:0.5,
        ease: "back.out(1.7)",
    })
        .from(".footer section > *", {
            y:150,
            opacity:0,
            duration: 0.5,
            stagger:0.4
        }).from(".footer nav > * > *", {
            y: 180,
            opacity: 0,
            duration: 0.5,
            stagger: 0.2,
        })


    //-------------------------- footer ---------------------------------------
    
    gsap.from(" #Hero footer div",{
        duration:5,
        x:-50,
    })

})