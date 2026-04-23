// 1. Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync ScrollTrigger with Lenis
lenis.on('scroll', (e) => {
    ScrollTrigger.update();
    
    // Update Progress Bar
    const progress = e.progress;
    gsap.to('.progress-bar-fill', { height: `${progress * 100}%`, duration: 0.1 });
});

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// 2. Custom Cursor & Magnetic Effect
const cursor = document.querySelector('#cursor');
const magneticElements = document.querySelectorAll('.nav-item, .contact-item, .submit-btn, .logo');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out"
    });

    // Magnetic Logic
    magneticElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        if (distance < 100) {
            gsap.to(el, {
                x: distanceX * 0.3,
                y: distanceY * 0.3,
                duration: 0.5,
                ease: "power2.out"
            });
            gsap.to(cursor, { scale: 3, opacity: 0.2 });
        } else {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
            gsap.to(cursor, { scale: 1, opacity: 1 });
        }
    });
});

// 3. Home Animation (Name reveal behind image)
const heroTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true
    }
});

heroTl.to(".hero-bg-text", {
    scale: 1.4,
    opacity: 0.1,
    y: 100,
    ease: "none"
}, 0);

heroTl.to(".hero-image-container", {
    scale: 0.9,
    y: -50,
    ease: "none"
}, 0);

// 4. Reveal Text Animations (Refined with stagger)
const revealTexts = document.querySelectorAll('.reveal-text');
revealTexts.forEach(text => {
    gsap.from(text, {
        scrollTrigger: {
            trigger: text,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.1
    });
});

// 5. Horizontal Scrolling Projects
const horizontalWrapper = document.querySelector('.horizontal-wrapper');
if (horizontalWrapper) {
    let scrollWidth = horizontalWrapper.scrollWidth;
    let amountToScroll = scrollWidth - window.innerWidth;

    gsap.to(horizontalWrapper, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-section",
            start: "top top",
            end: () => "+=" + amountToScroll,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
        }
    });
}

// 6. Project & Bento Cards Hover Tilt Logic
const TiltCards = document.querySelectorAll('.project-card, .bento-item');
TiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});

// 7. Staggered Reveals
gsap.utils.toArray('.reveal-up').forEach((card, i) => {
    gsap.to(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 95%",
            toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        delay: i * 0.1,
        ease: "power3.out"
    });
});

// 8. Help Form Logic
const helpForm = document.querySelector('#help-form');
const successMsg = document.querySelector('#success-msg');

if (helpForm) {
    helpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Premium fade-out/fade-in animation
        gsap.to(helpForm, {
            opacity: 0,
            y: -20,
            duration: 0.5,
            onComplete: () => {
                helpForm.style.display = 'none';
                successMsg.style.display = 'block';
                gsap.fromTo(successMsg,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
                );
            }
        });
    });
}

// 9. Contact Links Animation
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach((item, index) => {
    const logoId = item.getAttribute('data-logo');
    const logoBox = document.getElementById(`logo-${logoId}`);

    gsap.from(item, {
        scrollTrigger: {
            trigger: "#contact",
            start: "top 80%"
        },
        x: index % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 1,
        delay: index * 0.2,
        ease: "power4.out"
    });

    // Hover Animation for Logos
    const allLogos = document.querySelectorAll('.contact-logo-box');
    const hideAllLogos = () => {
        gsap.to(allLogos, {
            opacity: 0,
            scale: 0.5,
            x: 0,
            duration: 0.4,
            ease: "power2.in"
        });
    };

    if (logoBox) {
        item.addEventListener('mouseenter', () => {
            hideAllLogos(); // Clear others first
            gsap.to(logoBox, {
                opacity: 1,
                scale: 1,
                x: -50,
                duration: 0.8,
                ease: "power4.out"
            });

            gsap.to(cursor, { scale: 5, opacity: 0.1 });
        });

        item.addEventListener('mouseleave', () => {
            hideAllLogos();
            gsap.to(cursor, { scale: 1, opacity: 1 });
        });
    }
});

// Preloader / Initial Page Load
window.addEventListener('load', () => {
    // Reveal Nav
    gsap.to("nav", {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "expo.out",
        delay: 1
    });

    // Cinematic Hero Entry
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.to(".hero-image-container", {
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        duration: 2.5,
        ease: "expo.out"
    });

    tl.from(".hero-bg-text", {
        opacity: 0,
        scale: 0.5,
        duration: 3,
        ease: "expo.out"
    }, "-=2");
});
