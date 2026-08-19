document.addEventListener('DOMContentLoaded', () => {
  // ---- Elements ----
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');

  // All navigable content sections (not the hero)
  const sections = document.querySelectorAll('.section');

  // ---- Sticky nav shadow ----
  const onScroll = () => {
    const scrolled = window.scrollY > 10;
    nav.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Section-based navigation ----
  const hero = document.querySelector('.hero');

  function showSection(targetId) {
    if (targetId === 'home') {
      hero.style.display = '';
      sections.forEach(section => section.classList.remove('section-visible'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      hero.style.display = 'none';
      sections.forEach(section => {
        if (section.id === targetId) {
          section.classList.add('section-visible');
        } else {
          section.classList.remove('section-visible');
        }
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ---- Nav link clicks ----
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        showSection(targetId);
      }
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ---- Footer link clicks (same nav behavior) ----
  document.querySelectorAll('.footer a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        showSection(targetId);
      }
    });
  });

  // ---- Hero button clicks (Explore Our Research) ----
  document.querySelectorAll('.hero a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        showSection(targetId);
      }
    });
  });

  // ---- Back to top ----
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Mobile menu toggle ----
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // ---- Reveal items on section show ----
  const revealItems = document.querySelectorAll('.pub-item, .research-card, .team-card, .news-item');

  // Set initial reveal state
  revealItems.forEach((item, i) => {
    item.style.transition = `opacity 0.6s ease ${i % 3 * 0.1}s, transform 0.6s ease ${i % 3 * 0.1}s`;
  });

  // Reveal when any section becomes visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1 }
  );

  revealItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(24px)';
    observer.observe(item);
  });
});
