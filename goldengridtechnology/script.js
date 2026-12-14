document.addEventListener('DOMContentLoaded', () => {

    // Register GSAP plugins if needed (ScrollTrigger is usually external, but we'll stick to core for now)
    // We assume gsap is loaded globally via CDN

    // Initial State Setting (to avoid FOUC)
    gsap.set('.card', { y: 30, opacity: 0 });
    gsap.set('.header', { y: -50, opacity: 0 });
    gsap.set('.hero-content > *', { y: 20, opacity: 0 });

    // Wait for window load to ensure all assets are ready
    window.onload = () => {
        const preloader = document.getElementById('preloader');

        if (preloader) {
            // Timeline for Entrance
            const tl = gsap.timeline();

            // 1. Fade out Preloader
            tl.to(preloader, {
                opacity: 0,
                duration: 0.8,
                onComplete: () => {
                    preloader.style.display = 'none';
                }
            })
                // 2. Animate Header
                .to('.header', {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out'
                }, "-=0.4")
                // 3. Animate Hero Content (Staggered)
                .to('.hero-content > *', {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out'
                }, "-=0.6")
                // 4. Animate Grid Cards (Staggered)
                .to('.card', {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'all' // Clear styles so hover effects work cleanly after
                }, "-=0.4");
        }
    };

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            const isVisible = nav.style.display === 'flex';

            if (!isVisible) {
                nav.style.display = 'flex';
                // GSAP animation for menu open
                gsap.fromTo(nav,
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.3 }
                );

                // Toggle strict styling for mobile
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '70px';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = 'rgba(2, 6, 23, 0.95)';
                nav.style.padding = '2rem';
                nav.style.borderBottom = '1px solid var(--grid-line)';
            } else {
                gsap.to(nav, {
                    opacity: 0,
                    y: -20,
                    duration: 0.3,
                    onComplete: () => {
                        nav.style.display = 'none';
                        nav.removeAttribute('style'); // Reset to CSS defaults
                    }
                });
            }
        });
    }

    // Smooth Scroll (Optional if using CSS scroll-behavior, but GSAP ScrollTo is better if we had the plugin)
    // Keeping native smooth scroll for simplicity as requested, but we can enhance element hover

    // Card Hover Effect with GSAP
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -5,
                boxShadow: '0 10px 30px -10px rgba(56, 189, 248, 0.15)',
                borderColor: 'rgba(56, 189, 248, 0.5)',
                duration: 0.3
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                boxShadow: 'none',
                borderColor: 'rgba(148, 163, 184, 0.1)',
                duration: 0.3
            });
        });
    });
});
