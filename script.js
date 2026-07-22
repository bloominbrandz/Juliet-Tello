// JULIET TELLO PORTFOLIO - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {

    // ---- NAVIGATION ----
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll effect
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.pageYOffset > 50);
    }, { passive: true });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        const active = navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = active ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active nav on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const pos = window.pageYOffset + 100;
        sections.forEach(sec => {
            const top = sec.offsetTop, h = sec.offsetHeight, id = sec.getAttribute('id');
            if (pos >= top && pos < top + h) {
                navLinks.forEach(l => {
                    l.classList.toggle('active', l.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { passive: true });

    // ---- ANIMATED COUNTERS ----
    const counters = document.querySelectorAll('.trust-num');
    let counted = false;

    function runCounters() {
        if (counted) return;
        const hero = document.querySelector('.hero');
        if (hero.getBoundingClientRect().bottom > window.innerHeight * 0.5) {
            counted = true;
            counters.forEach(c => {
                const target = +c.dataset.count;
                const start = performance.now();
                function tick(now) {
                    const p = Math.min((now - start) / 2000, 1);
                    const ease = 1 - Math.pow(1 - p, 3);
                    c.textContent = Math.floor(ease * target);
                    if (p < 1) requestAnimationFrame(tick);
                    else c.textContent = target;
                }
                requestAnimationFrame(tick);
            });
        }
    }
    window.addEventListener('scroll', runCounters, { passive: true });
    runCounters();

    // ---- SKILL BARS ----
    const card = document.querySelector('.expertise-card');
    const fills = document.querySelectorAll('.skill-fill');
    let barsDone = false;

    function animateBars() {
        if (barsDone) return;
        if (card.getBoundingClientRect().top < window.innerHeight * 0.8) {
            barsDone = true;
            fills.forEach((f, i) => {
                const w = f.style.width;
                f.style.setProperty('--w', w);
                f.style.width = '0';
                setTimeout(() => { f.style.width = w; }, i * 150 + 300);
            });
            card.classList.add('animate');
        }
    }
    window.addEventListener('scroll', animateBars, { passive: true });
    animateBars();

    // ---- SCROLL REVEAL ----
    const revealEls = document.querySelectorAll('.section-head, .placeholder');
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.opacity = '1';
                e.target.style.transform = 'translateY(0)';
                revealObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObs.observe(el);
    });

    // ---- SMOOTH SCROLL ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const top = target.getBoundingClientRect().top + window.pageYOffset - header.offsetHeight - 20;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- PARALLAX (desktop only) ----
    const orbs = document.querySelectorAll('.orb');
    if (!window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('scroll', () => {
            const y = window.pageYOffset;
            orbs.forEach((orb, i) => {
                orb.style.transform = `translateY(${y * (0.1 + i * 0.05)}px)`;
            });
        }, { passive: true });
    }

});
