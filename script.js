/* ══ NAVBAR SCROLL ══════════════════════════════════════════════════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav();
    toggleScrollTop();
});

/* ══ HAMBURGER ══════════════════════════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-a, .mob-resume').forEach(a => {
    a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
    });
});

/* ══ ACTIVE NAV LINK ════════════════════════════════════════════════════════ */
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-a');
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(a => {
        a.classList.remove('active-nav');
        if (a.getAttribute('href') === '#' + current) a.classList.add('active-nav');
    });
}

/* ══ REVEAL ON SCROLL ═══════════════════════════════════════════════════════ */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('active');
                revealObserver.unobserve(e.target);
            }
        });
    },
    { threshold: 0.12 }
);
reveals.forEach(el => revealObserver.observe(el));

/* ══ SCROLL TOP BUTTON ══════════════════════════════════════════════════════ */
const scrollTopBtn = document.getElementById('scrollTop');
function toggleScrollTop() {
    if (scrollTopBtn) scrollTopBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
}
if (scrollTopBtn) {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.transition = 'opacity 0.3s';
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══ HORIZONTAL SCROLL — PROJECTS ══════════════════════════════════════════
   How it works:
   1. A tall "spacer" div (#projects) holds the scroll height so the page
      has enough room to scroll while the cards move horizontally.
   2. The .projects-track is position:sticky so it stays on screen.
   3. On scroll, we map the vertical scroll progress inside the section
      to a horizontal translateX on the cards row.
   4. Once all cards have scrolled past, normal page scroll resumes.
═══════════════════════════════════════════════════════════════════════════ */
(function initHorizontalScroll() {
    const section = document.getElementById('projects');
    const sticky = section.querySelector('.projects-sticky');
    const track = section.querySelector('.projects-track');
    const inner = section.querySelector('.projects-inner-h');

    if (!section || !sticky || !track || !inner) return;

    function setHeight() {
        // Total horizontal distance the track needs to travel
        const trackW = track.scrollWidth;
        const viewW = window.innerWidth;
        const scrollDist = Math.max(0, trackW - viewW + 40);
        // const scrollDist = trackW - viewW + 120; 
        // 120px padding buffer
        // Give the section enough vertical height to drive that scroll
        // section.style.height = (scrollDist + window.innerHeight + 500) + 'px';
        const extraSpace = 500;
        section.style.height = `${scrollDist + window.innerHeight + extraSpace}px`;
    }

    function onScroll() {
        const rect = section.getBoundingClientRect();
        const trackW = track.scrollWidth;
        const viewW = window.innerWidth;
        const scrollDist = Math.max(trackW - viewW, 0);

        // How far we've scrolled into the section (0 → scrollDist)
        const progress = Math.min(Math.max(-rect.top, 0), scrollDist);
        track.style.transform = `translateX(-${progress}px)`;
    }

    setHeight();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { setHeight(); onScroll(); });
    onScroll();
})();

// here section additional
document.addEventListener("DOMContentLoaded", () => {
    const nameEl = document.getElementById("heroName");
    const cursorEl = document.getElementById("typeCursor");
    const text = "Shahzaib";
    let i = 0;

    // wait for the "Hey, I'm" slide-in to finish first (0.8s), then start typing
    setTimeout(() => {
        const typeInterval = setInterval(() => {
            nameEl.textContent += text[i];
            i++;
            if (i === text.length) {
                clearInterval(typeInterval);
                // keep cursor blinking briefly, then hide it
                setTimeout(() => {
                    cursorEl.classList.add("hide");
                }, 1000);
            }
        }, 120); // typing speed per letter
    }, 800);
});

//additonal css fro the about me section 

document.addEventListener("DOMContentLoaded", () => {
    const target = document.querySelector(".about-points");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                target.classList.add("show");
                observer.unobserve(target); // only animate once, ever
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(target);
});
// additional js for timeline section 
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".timeline-track");
    const line = document.querySelector(".timeline-line");
    const events = document.querySelectorAll(".timeline-event");

    if (track && line) {
        window.addEventListener("scroll", () => {
            const rect = track.getBoundingClientRect();
            const winH = window.innerHeight;

            // How far we've scrolled into the track, 0 to 1
            const start = winH * 0.8;   // line starts growing when track is 80% down the screen
            const end = winH * 0.2;     // line finishes when track top nears 20% from top

            let progress = (start - rect.top) / (start - end + rect.height);
            progress = Math.max(0, Math.min(1, progress));

            line.style.height = (progress * 100) + "%";
        });
    }

    if (events.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                }
            });
        }, {
            threshold: 0.3
        });

        events.forEach(event => observer.observe(event));
    }
});
// project section js  
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".proj-card").forEach(card => {
        const images = card.querySelectorAll(".proj-img");
        const dots = card.querySelectorAll(".proj-dots .dot");
        const prevBtn = card.querySelector(".proj-nav.prev");
        const nextBtn = card.querySelector(".proj-nav.next");
        const counter = card.querySelector(".proj-counter");

        if (images.length <= 1) return; // no carousel needed for single-image cards

        let current = 0;

        function goTo(index) {
            images[current].classList.remove("active");
            dots[current]?.classList.remove("active");
            current = (index + images.length) % images.length;
            images[current].classList.add("active");
            dots[current]?.classList.add("active");
            if (counter) counter.textContent = `${current + 1} / ${images.length}`;
        }

        prevBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            goTo(current - 1);
        });

        nextBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            goTo(current + 1);
        });

        dots.forEach((dot, i) => {
            dot.addEventListener("click", (e) => {
                e.stopPropagation();
                goTo(i);
            });
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".proj-card").forEach(card => {
        const images = card.querySelectorAll(".proj-img-wrap .proj-img");
        const dots = card.querySelectorAll(".proj-dots .dot");
        const prevBtn = card.querySelector(".proj-nav.prev");
        const nextBtn = card.querySelector(".proj-nav.next");
        const counter = card.querySelector(".proj-counter");

        if (images.length <= 1) return; // skip cards without a carousel (e.g. Coming Soon)

        let current = 0;

        function goTo(index) {
            images[current].classList.remove("active");
            dots[current]?.classList.remove("active");
            current = (index + images.length) % images.length;
            images[current].classList.add("active");
            dots[current]?.classList.add("active");
            if (counter) counter.textContent = `${current + 1} / ${images.length}`;
        }

        prevBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            goTo(current - 1);
        });

        nextBtn?.addEventListener("click", (e) => {
            e.stopPropagation();
            goTo(current + 1);
        });

        dots.forEach((dot, i) => {
            dot.addEventListener("click", (e) => {
                e.stopPropagation();
                goTo(i);
            });
        });
    });
});




/* ══ HORIZONTAL SCROLL — PROJECTS ══════════════════════════════════════════
   How it works:
   1. A tall "spacer" div (#projects) holds the scroll height so the page
      has enough room to scroll while the cards move horizontally.
   2. The .projects-track is position:sticky so it stays on screen.
   3. On scroll, we map the vertical scroll progress inside the section
      to a horizontal translateX on the cards row.
   4. Once all cards have scrolled past, normal page scroll resumes.

   IMPORTANT: setHeight() sets the height with `!important` via
   setProperty(), so it always wins over any CSS rule (including
   `#projects { height: 300vh !important }` on mobile) — the JS-computed
   value is the only source of truth for this section's height, on every
   screen size, no matter how many project cards exist.
═══════════════════════════════════════════════════════════════════════════ */
(function initHorizontalScroll() {
    const section = document.getElementById('projects');
    const sticky = section.querySelector('.projects-sticky');
    const track = section.querySelector('.projects-track');
    const inner = section.querySelector('.projects-inner-h');

    if (!section || !sticky || !track || !inner) return;

    function setHeight() {
        // Total horizontal distance the track needs to travel
        const trackW = track.scrollWidth;
        const viewW = window.innerWidth;
        const scrollDist = Math.max(0, trackW - viewW + 40);
        const extraSpace = 500;
        const totalHeight = scrollDist + window.innerHeight + extraSpace;

        // Use setProperty with 'important' so this always beats any CSS
        // rule that also uses !important (e.g. a mobile media query) —
        // this JS-computed value is guaranteed to win, on every screen size.
        section.style.setProperty('height', `${totalHeight}px`, 'important');
    }

    function onScroll() {
        const rect = section.getBoundingClientRect();
        const trackW = track.scrollWidth;
        const viewW = window.innerWidth;
        const scrollDist = Math.max(trackW - viewW, 0);

        // How far we've scrolled into the section (0 → scrollDist)
        const progress = Math.min(Math.max(-rect.top, 0), scrollDist);
        track.style.transform = `translateX(-${progress}px)`;
    }

    function recalcAll() {
        setHeight();
        onScroll();
    }

    // Initial calculation
    recalcAll();

    // Recalculate once everything (including images) has actually loaded —
    // card widths can change as images render in, which throws off the
    // scrollWidth measurement if we only measure once on DOMContentLoaded.
    window.addEventListener('load', recalcAll);

    // Recalculate specifically once every image inside the track has
    // loaded, in case some load slowly after the window 'load' event.
    const images = track.querySelectorAll('img, .proj-img');
    let pending = images.length;
    if (pending > 0) {
        images.forEach((img) => {
            if (img.tagName === 'IMG' && !img.complete) {
                img.addEventListener('load', () => {
                    pending -= 1;
                    recalcAll();
                });
                img.addEventListener('error', () => {
                    pending -= 1;
                });
            }
        });
    }

    // Recalculate on resize/orientation change (debounced slightly via rAF)
    let resizeQueued = false;
    window.addEventListener('resize', () => {
        if (resizeQueued) return;
        resizeQueued = true;
        requestAnimationFrame(() => {
            recalcAll();
            resizeQueued = false;
        });
    });

    // ResizeObserver catches cases plain resize misses — e.g. the track's
    // own content width changing (fonts finishing load, dynamic content).
    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => recalcAll());
        ro.observe(track);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
})();