/* ══════════════════════════════════════════════════════════════════════════
   SHAHZAIB RAZZAQ — PORTFOLIO INTERACTIONS
   Lightweight, dependency-free, GitHub Pages compatible.
══════════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = () => motionQuery.matches;

    /* ══ LOADER ═════════════════════════════════════════════════════════════ */
    const markLoaded = () => document.documentElement.classList.add('is-loaded');
    if (document.readyState === 'complete') {
        markLoaded();
    } else {
        window.addEventListener('load', markLoaded, { once: true });
    }
    // Fallback in case a slow third-party font keeps the load event waiting.
    window.setTimeout(markLoaded, 2600);

    /* ══ HERO — TYPING NAME ANIMATION ════════════════════════════════════════ */
    const heroNameEl = document.getElementById('heroName');
    const heroCursorEl = document.getElementById('typeCursor');
    const heroText = 'Shahzaib';
    let heroTypingStarted = false;

    // Start empty so the static fallback name never flashes before typing.
    if (heroNameEl && !prefersReduced()) {
        heroNameEl.textContent = '';
    }

    function startHeroTyping() {
        if (heroTypingStarted || !heroNameEl) return;
        heroTypingStarted = true;

        if (prefersReduced()) {
            heroNameEl.textContent = heroText;
            if (heroCursorEl) heroCursorEl.classList.add('hide');
            return;
        }

        heroNameEl.textContent = '';
        let index = 0;

        // Wait for the "Hey, I'm" slide-in (0.8s) to finish, then start typing.
        window.setTimeout(() => {
            const typeInterval = window.setInterval(() => {
                heroNameEl.textContent += heroText[index];
                index += 1;

                if (index === heroText.length) {
                    window.clearInterval(typeInterval);
                    // Keep the cursor blinking briefly, then hide it.
                    window.setTimeout(() => {
                        if (heroCursorEl) heroCursorEl.classList.add('hide');
                    }, 1000);
                }
            }, 120);
        }, 800);
    }

    if (prefersReduced()) {
        startHeroTyping();
    } else {
        // Hold the typing until the loader fades out so the reveal is visible.
        const heroLoadWatch = window.setInterval(() => {
            if (document.documentElement.classList.contains('is-loaded')) {
                window.clearInterval(heroLoadWatch);
                startHeroTyping();
            }
        }, 60);
        window.setTimeout(() => {
            window.clearInterval(heroLoadWatch);
            startHeroTyping();
        }, 3200);
    }

    /* ══ NAVBAR / MOBILE MENU ═══════════════════════════════════════════════ */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-a'));
    const mobileLinks = Array.from(document.querySelectorAll('.mob-a'));

    function setMenu(open) {
        if (!hamburger || !mobileMenu) return;
        hamburger.classList.toggle('active', open);
        mobileMenu.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        mobileMenu.setAttribute('aria-hidden', String(!open));
    }

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            setMenu(!mobileMenu.classList.contains('open'));
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenu(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
                setMenu(false);
                hamburger.focus();
            }
        });

        document.addEventListener('click', (event) => {
            if (!mobileMenu.classList.contains('open')) return;
            if (mobileMenu.contains(event.target) || hamburger.contains(event.target)) return;
            setMenu(false);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 860) setMenu(false);
        });
    }

    /* ══ ACTIVE NAV LINK ════════════════════════════════════════════════════ */
    // The timeline has no navbar item of its own; keep "Skills" active through it.
    const sectionAlias = { timeline: 'skills' };

    function setActiveNav(sectionId) {
        const targetId = sectionAlias[sectionId] || sectionId;

        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + targetId;
            link.classList.toggle('active-nav', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        mobileLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + targetId;
            link.classList.toggle('active-nav', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));

    if (sections.length) {
        if ('IntersectionObserver' in window) {
            const navObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveNav(entry.target.id);
                });
            }, {
                rootMargin: '-42% 0px -52% 0px',
                threshold: 0
            });

            sections.forEach((section) => navObserver.observe(section));
        } else {
            // Very old browsers: simple scroll-position fallback.
            const updateActiveFallback = () => {
                let current = 'home';
                sections.forEach((section) => {
                    if (window.scrollY >= section.offsetTop - 160) current = section.id;
                });
                setActiveNav(current);
            };
            window.addEventListener('scroll', updateActiveFallback, { passive: true });
            updateActiveFallback();
        }
    }

    // Ensure a sensible initial state before the observer fires.
    setActiveNav('home');

    /* ══ SCROLL-TRIGGERED REVEALS ═══════════════════════════════════════════ */
    const revealElements = Array.from(document.querySelectorAll('.reveal'));

    // Stagger cards inside groups marked with data-stagger (skills grid).
    document.querySelectorAll('[data-stagger]').forEach((group) => {
        const items = Array.from(group.children).filter((child) => child.classList.contains('reveal'));
        items.forEach((item, index) => {
            item.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
        });
    });

    if (prefersReduced() || !('IntersectionObserver' in window)) {
        revealElements.forEach((element) => element.classList.add('active'));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -8% 0px'
        });

        revealElements.forEach((element) => revealObserver.observe(element));
    }

    /* ══ TIMELINE ═══════════════════════════════════════════════════════════ */
    const timelineTrack = document.querySelector('.timeline-track');
    const timelineEvents = Array.from(document.querySelectorAll('.timeline-event'));

    if (timelineEvents.length) {
        if (prefersReduced() || !('IntersectionObserver' in window)) {
            timelineEvents.forEach((event) => event.classList.add('in-view'));
        } else {
            const timelineObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.22,
                rootMargin: '0px 0px -6% 0px'
            });

            timelineEvents.forEach((event) => timelineObserver.observe(event));
        }
    }

    function updateTimeline() {
        if (!timelineTrack) return;

        if (prefersReduced()) {
            timelineTrack.style.setProperty('--timeline-progress', '1');
            return;
        }

        const rect = timelineTrack.getBoundingClientRect();
        const viewportH = window.innerHeight;

        // Skip work when the timeline is far outside the viewport.
        if (rect.bottom < -160 || rect.top > viewportH + 160) return;

        const start = viewportH * 0.82;
        const end = viewportH * 0.22;
        const denominator = (start - end) + rect.height;
        let progress = (start - rect.top) / denominator;
        progress = Math.max(0, Math.min(1, progress));

        timelineTrack.style.setProperty('--timeline-progress', progress.toFixed(3));
    }

    /* ══ SCROLL TOP / NAVBAR STATE ══════════════════════════════════════════ */
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
        });
    }

    function updateScrollUI() {
        const y = window.scrollY;

        if (navbar) navbar.classList.toggle('scrolled', y > 40);
        if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 500);

        updateTimeline();
    }

    let scrollTicking = false;
    function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
            updateScrollUI();
            scrollTicking = false;
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    /* ══ PROJECT SCREENSHOT CAROUSELS ═══════════════════════════════════════ */
    document.querySelectorAll('.proj-card').forEach((card) => {
        const images = Array.from(card.querySelectorAll('.proj-img-wrap .proj-img'));
        if (!images.length) return;

        const dotsWrap = card.querySelector('.proj-dots');
        const counter = card.querySelector('.proj-counter');
        const prevBtn = card.querySelector('.proj-nav.prev');
        const nextBtn = card.querySelector('.proj-nav.next');

        let current = 0;
        const dots = [];

        function loadImage(index) {
            const image = images[index];
            if (!image) return;
            const bg = image.dataset.bg;
            if (bg && !image.style.backgroundImage) {
                image.style.backgroundImage = "url('" + bg + "')";
            }
        }

        images.forEach((image, index) => {
            image.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');

            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'dot';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', 'Show screenshot ' + (index + 1) + ' of ' + images.length);
            dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            dot.addEventListener('click', (event) => {
                event.stopPropagation();
                goTo(index);
            });

            if (dotsWrap) dotsWrap.appendChild(dot);
            dots.push(dot);
        });

        dots[0]?.classList.add('active');

        function goTo(index) {
            const next = (index + images.length) % images.length;
            if (next === current) return;

            loadImage(next);

            images[current].classList.remove('active');
            images[current].setAttribute('aria-hidden', 'true');
            dots[current]?.classList.remove('active');
            dots[current]?.setAttribute('aria-selected', 'false');

            current = next;

            images[current].classList.add('active');
            images[current].setAttribute('aria-hidden', 'false');
            dots[current]?.classList.add('active');
            dots[current]?.setAttribute('aria-selected', 'true');

            if (counter) counter.textContent = (current + 1) + ' / ' + images.length;
        }

        if (counter) counter.textContent = '1 / ' + images.length;

        prevBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            goTo(current - 1);
        });

        nextBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            goTo(current + 1);
        });

        // Lazy-load the remaining screenshots when the card approaches the viewport.
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    images.forEach((_, index) => loadImage(index));
                    observer.disconnect();
                }
            }, { rootMargin: '260px' });

            imageObserver.observe(card);
        } else {
            images.forEach((_, index) => loadImage(index));
        }
    });

    /* ══ PROJECT GALLERY — HORIZONTAL SCROLL, ARROWS, DRAG ══════════════════ */
    const galleryTrack = document.getElementById('projects-track');

    if (galleryTrack) {
        const galleryPrev = document.getElementById('galleryPrev');
        const galleryNext = document.getElementById('galleryNext');

        function getCardStep() {
            const card = galleryTrack.querySelector('.proj-card');
            if (!card) return 400;
            const styles = window.getComputedStyle(galleryTrack);
            const gap = parseFloat(styles.columnGap || styles.gap) || 0;
            return card.getBoundingClientRect().width + gap;
        }

        function scrollGallery(direction) {
            galleryTrack.scrollBy({
                left: direction * getCardStep(),
                behavior: prefersReduced() ? 'auto' : 'smooth'
            });
        }

        galleryPrev?.addEventListener('click', () => scrollGallery(-1));
        galleryNext?.addEventListener('click', () => scrollGallery(1));

        function updateGalleryArrows() {
            const maxScroll = Math.max(0, galleryTrack.scrollWidth - galleryTrack.clientWidth);
            const atStart = galleryTrack.scrollLeft <= 2;
            const atEnd = galleryTrack.scrollLeft >= maxScroll - 2;

            if (galleryPrev) galleryPrev.disabled = atStart;
            if (galleryNext) galleryNext.disabled = atEnd || maxScroll <= 2;
        }

        let galleryTicking = false;
        galleryTrack.addEventListener('scroll', () => {
            if (galleryTicking) return;
            galleryTicking = true;
            window.requestAnimationFrame(() => {
                updateGalleryArrows();
                galleryTicking = false;
            });
        }, { passive: true });

        window.addEventListener('resize', updateGalleryArrows, { passive: true });
        window.addEventListener('load', updateGalleryArrows, { once: true });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(updateGalleryArrows).catch(() => { });
        }
        updateGalleryArrows();

        // Keyboard support when the gallery track itself has focus.
        galleryTrack.addEventListener('keydown', (event) => {
            if (event.target !== galleryTrack) return;

            if (event.key === 'ArrowRight') {
                event.preventDefault();
                scrollGallery(1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                scrollGallery(-1);
            } else if (event.key === 'Home') {
                event.preventDefault();
                galleryTrack.scrollTo({ left: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
            } else if (event.key === 'End') {
                event.preventDefault();
                galleryTrack.scrollTo({
                    left: galleryTrack.scrollWidth,
                    behavior: prefersReduced() ? 'auto' : 'smooth'
                });
            }
        });

        // Mouse drag-to-scroll (touch devices use native momentum scrolling).
        let isDragging = false;
        let dragMoved = false;
        let dragStartX = 0;
        let dragStartLeft = 0;
        let activePointerId = null;

        galleryTrack.addEventListener('pointerdown', (event) => {
            if (event.pointerType !== 'mouse' || event.button !== 0) return;
            if (event.target.closest('a, button')) return;

            isDragging = true;
            dragMoved = false;
            dragStartX = event.clientX;
            dragStartLeft = galleryTrack.scrollLeft;
            activePointerId = event.pointerId;

            galleryTrack.classList.add('dragging');

            try {
                galleryTrack.setPointerCapture(activePointerId);
            } catch (error) {
                /* pointer capture is a progressive enhancement */
            }
        });

        galleryTrack.addEventListener('pointermove', (event) => {
            if (!isDragging || event.pointerId !== activePointerId) return;

            const dx = event.clientX - dragStartX;
            if (Math.abs(dx) > 5) dragMoved = true;

            if (dragMoved) {
                galleryTrack.scrollLeft = dragStartLeft - dx;
                event.preventDefault();
            }
        });

        function stopDragging(event) {
            if (!isDragging) return;
            if (event && event.pointerId !== undefined && event.pointerId !== activePointerId) return;

            isDragging = false;
            galleryTrack.classList.remove('dragging');

            if (activePointerId !== null) {
                try {
                    galleryTrack.releasePointerCapture(activePointerId);
                } catch (error) {
                    /* already released */
                }
            }
            activePointerId = null;

            // Let the click event check `dragMoved` first, then reset for the next gesture.
            window.setTimeout(() => {
                dragMoved = false;
            }, 0);
        }

        galleryTrack.addEventListener('pointerup', stopDragging);
        galleryTrack.addEventListener('pointercancel', stopDragging);
        galleryTrack.addEventListener('lostpointercapture', stopDragging);

        // Suppress accidental link/button clicks at the end of a drag.
        galleryTrack.addEventListener('click', (event) => {
            if (!dragMoved) return;
            event.preventDefault();
            event.stopPropagation();
        }, true);
    }

    /* ══ FOOTER YEAR ════════════════════════════════════════════════════════ */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

})();
