/* =====================================================
   Momentum Effects — six scroll animation recipes.
   Each section is self-contained: delete / copy freely.
   ===================================================== */
gsap.registerPlugin(ScrollTrigger);

/* =====================================================
   01 — Stairs Overlap
   -----------------------------------------------------
   Idea: when the section comes into view, each `.stairs__item`
   rises with a stepped delay AND a small vertical offset — this
   is what creates the "stairs" outline as they land.
   ===================================================== */
gsap.to('.stairs__item', {
  opacity: 1,
  y: (i) => -i * 8,          // each element rests slightly higher than the previous
  duration: 0.9,
  ease: 'power3.out',
  stagger: 0.08,             // 80ms between each — the "step" timing
  scrollTrigger: {
    trigger: '#fx-stairs',
    start: 'top 70%',        // start when section's top hits 70% viewport
    toggleActions: 'play none none reverse',
  },
});

/* =====================================================
   02 — Curved Four Row
   -----------------------------------------------------
   Idea: each row translates horizontally as the section
   scrolls. Different speeds per row + a gentle sine curve
   on Y creates the "wave" feel.
   ===================================================== */
document.querySelectorAll('.curved__row').forEach((row) => {
  const speed = parseFloat(row.dataset.speed || '1');
  const distance = 400 * speed;     // how far it travels across section scroll

  gsap.to(row, {
    x: -distance,                    // negative speed scrolls the other direction
    ease: 'none',
    scrollTrigger: {
      trigger: '#fx-curved',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.8,                    // scrub = tied to scroll position
    },
  });

  // subtle vertical sine wave — updates on each scroll progress tick
  ScrollTrigger.create({
    trigger: '#fx-curved',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => {
      const wave = Math.sin(self.progress * Math.PI * 2) * 16 * speed;
      row.style.marginTop = wave + 'px';
    },
  });
});

/* =====================================================
   03 — Clean Snap
   -----------------------------------------------------
   Done purely in CSS — see `.snap` and `.snap__panel`.
   Key properties:
     scroll-snap-type: y mandatory;  // snap hard on vertical scroll
     scroll-snap-align: start;       // each panel snaps at its top
   No JS needed for the snap itself.
   ===================================================== */

/* =====================================================
   04 — Slide Right
   -----------------------------------------------------
   Idea: items enter the viewport sliding in from the left.
   `toggleActions` ensures they replay if you scroll back.
   ===================================================== */
gsap.utils.toArray('.slide__item').forEach((el, i) => {
  gsap.to(el, {
    x: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
    delay: i * 0.08,
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
});

/* =====================================================
   05 — Zoom Drift
   -----------------------------------------------------
   Idea: use a tall outer container so its sticky inner
   "pins" for a while. Scroll progress (0→1) through the
   outer maps to the image transform: zoom from 1.3× to 1×
   with a slight y drift.
   ===================================================== */
gsap.to('.zoom__img', {
  scale: 1,
  y: -40,
  ease: 'none',
  scrollTrigger: {
    trigger: '.zoom',
    start: 'top top',          // image starts zoomed when .zoom hits top
    end: 'bottom bottom',      // finishes at 1× when scrolling past .zoom
    scrub: 1,
  },
});

/* =====================================================
   06 — Reveal Overlap
   -----------------------------------------------------
   Idea: animate `clip-path` from 100% (fully clipped) to
   0% (fully visible) as the element scrolls in.
   ===================================================== */
gsap.to('.reveal__front', {
  clipPath: 'inset(0% 0 0 0)',
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: '.reveal',
    start: 'top 80%',
    end: 'top 20%',
    scrub: 1,
  },
});

/* =====================================================
   Global: recalc ScrollTrigger on resize — avoids drift
   on mobile URL bar show/hide.
   ===================================================== */
window.addEventListener('load', () => ScrollTrigger.refresh());
