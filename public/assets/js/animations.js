/**
 * Andersonic Technology - Animations (AOS, GSAP, Particles & Parallax)
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallOrLowPower =
    window.innerWidth < 768 ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2);

  // 1. Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: prefersReducedMotion ? 0 : 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      disable: prefersReducedMotion
    });
  }

  if (prefersReducedMotion) {
    return;
  }

  // 2. GSAP Hero & Mockup Animations
  if (typeof gsap !== 'undefined') {
    gsap.from('.gs-hero', {
      y: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.gs-hero-visual', {
      scale: 0.97,
      opacity: 0,
      duration: 0.65,
      delay: 0.12,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });

    if (!isSmallOrLowPower) {
      // Gentle floating animation on KMT smartphone mockups
      gsap.to('.gs-phone-float', {
        y: -10,
        duration: 2.8,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Subtle desktop mouse parallax on hero visual
      const parallaxStage = document.getElementById('hero-parallax');
      if (parallaxStage) {
        parallaxStage.addEventListener('mousemove', (e) => {
          const rect = parallaxStage.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;

          parallaxStage.querySelectorAll('[data-depth]').forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-depth')) || 0.2;
            gsap.to(el, {
              x: relX * 26 * depth,
              y: relY * 20 * depth,
              duration: 0.5,
              ease: 'power2.out'
            });
          });
        });

        parallaxStage.addEventListener('mouseleave', () => {
          parallaxStage.querySelectorAll('[data-depth]').forEach((el) => {
            gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' });
          });
        });
      }
    }
  }

  // 3. Lightweight Hero Particle Canvas (Desktop only for performance)
  const canvas = document.getElementById('hero-particles');
  if (canvas && !isSmallOrLowPower) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particleCount = 32;
    const particles = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', resize, { passive: true });
    resize();

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(0, 191, 255, 0.45)';
      ctx.strokeStyle = 'rgba(0, 102, 255, 0.16)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.lineWidth = 1 - dist / 130;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  }
});
