document.addEventListener("DOMContentLoaded", () => {

    // ─── 1. Auto-update copyright year ───────────────────────────────────────
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }


    // ─── 2. Seamless marquee: clone track content for infinite scroll ─────────
    const marqueeTrack = document.getElementById('marqueeTrack');
    if (marqueeTrack) {
        marqueeTrack.innerHTML += marqueeTrack.innerHTML;
    }


    // ─── 3. Staggered cascade delay for feature columns ──────────────────────
    const columns = document.querySelectorAll('.feature-col.fade-up');
    columns.forEach((col, index) => {
        col.style.transitionDelay = `${index * 0.15}s`;
    });

    // General staggered delay for other fade-up elements (non-column)
    const generalFadeUps = document.querySelectorAll('.fade-up:not(.feature-col)');
    generalFadeUps.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });


    // ─── 4. Single IntersectionObserver for ALL .fade-up elements ────────────
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate counters inside the revealed element (Results Section)
                entry.target.querySelectorAll('.counter').forEach(animateCounter);

                obs.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));


    // ─── 5. Counter animation — rAF-based (Results Section) ──────────────────
    function animateCounter(counterElement) {
        const target   = parseFloat(counterElement.getAttribute('data-target'));
        const decimals = parseInt(counterElement.getAttribute('data-decimals')) || 0;
        const duration = 2000; // ms
        let startTime  = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed  = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased    = 1 - Math.pow(1 - progress, 3);
            counterElement.textContent = (eased * target).toFixed(decimals);
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counterElement.textContent = target.toFixed(decimals);
            }
        }

        requestAnimationFrame(step);
    }


    // ─── 6. Cycle-ring pause on node hover (Performance Section) ─────────────
    const ring = document.querySelector('.cycle-ring');
    if (ring) {
        document.querySelectorAll('.cycle-node').forEach(node => {
            node.addEventListener('mouseenter', () => ring.style.animationPlayState = 'paused');
            node.addEventListener('mouseleave', () => ring.style.animationPlayState = 'running');
        });
    }


    // ─── 7. Back-to-top button — passive scroll listener (Copyright Section) ─
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('show', window.scrollY > 300);
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
