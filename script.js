/* ============================================
   RVLT STUDIO — Brutalist Hero JS
   Minimal interactions & scroll effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Parallax on mouse move ---- //
    const hero = document.getElementById('hero');
    const decos = document.querySelectorAll('.deco');
    const imageWrapper = document.querySelector('.hero__image-wrapper');

    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            // Subtle parallax on decorations
            decos.forEach((deco, i) => {
                const speed = (i % 3 + 1) * 8;
                deco.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });

            // Very subtle tilt on image
            if (imageWrapper) {
                imageWrapper.style.transform = `perspective(800px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
            }
        });

        hero.addEventListener('mouseleave', () => {
            decos.forEach((deco) => {
                deco.style.transform = 'translate(0, 0)';
            });
            if (imageWrapper) {
                imageWrapper.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
            }
        });
    }

    // ---- Intersection Observer for stats ---- //
    const stats = document.querySelectorAll('.stat-number');

    const animateCounter = (el) => {
        const target = parseInt(el.textContent, 10);
        if (isNaN(target)) return;

        let current = 0;
        const duration = 1500;
        const startTime = performance.now();

        const step = (timestamp) => {
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            current = Math.floor(eased * target);
            el.textContent = String(current).padStart(String(target).length, '0');

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = String(target).padStart(2, '0');
            }
        };

        requestAnimationFrame(step);
    };

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    stats.forEach((stat) => statsObserver.observe(stat));

    // ---- Header scroll effect ---- //
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--c-black)';
            header.style.backdropFilter = 'none';
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // ---- Stagger info blocks reveal ---- //
    const infoBlocks = document.querySelectorAll('.info-block');

    const blockObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                blockObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    infoBlocks.forEach((block) => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(20px)';
        block.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        blockObserver.observe(block);
    });

});
