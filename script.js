document.addEventListener('DOMContentLoaded', () => {

  /* ── PHOTO UPLOAD HANDLING ── */
  const photoInput = document.getElementById('photo-input');
  if (photoInput) {
    photoInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = document.getElementById('photoImg');
        const placeholder = document.getElementById('photoPlaceholder');
        
        if (img && placeholder) {
          img.src = ev.target.result;
          img.style.display = 'block';
          placeholder.style.display = 'none';
        }
      };
      reader.readAsDataURL(file);
    });
  }

  /* ── INTERACTIVE CURSOR GLOW ── */
  const glow = document.getElementById('cursorGlow');
  if (glow) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  }

  /* ── ELEMENT SCROLL REVEAL (INTERSECTION OBSERVER) ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Staggered loading display fallback
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  reveals.forEach(r => revealObserver.observe(r));

  /* ── NAV HIGHLIGHT ACTIVE STATE ON SCROLL ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');
  
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  
  sections.forEach(s => navObserver.observe(s));

  /* ── THEME PALETTE CONFIGURATION & COLOR SWITCHER ── */
  const themes = {
    purple:  { c1: '#7b2ff7', c2: '#f72f7b', c3: '#2ff7c6', c4: '#f7a82f' },
    blue:    { c1: '#0072ff', c2: '#00c6ff', c3: '#40e0d0', c4: '#7ef9ff' },
    golden:  { c1: '#f7971e', c2: '#ffd200', c3: '#fff700', c4: '#ff6f00' },
    emerald: { c1: '#11998e', c2: '#38ef7d', c3: '#00b4d8', c4: '#90e0ef' },
  };

  document.querySelectorAll('.cs-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cs-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const themeData = themes[btn.dataset.theme];
      if (themeData) {
        const root = document.documentElement;
        root.style.setProperty('--c1', themeData.c1);
        root.style.setProperty('--c2', themeData.c2);
        root.style.setProperty('--c3', themeData.c3);
        root.style.setProperty('--c4', themeData.c4);
      }
    });
  });

  /* ── BACKGROUND ORB PARALLAX EFFECT ── */
  const orb1 = document.querySelector('.orb1');
  const orb2 = document.querySelector('.orb2');
  const orb3 = document.querySelector('.orb3');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    
    if (orb1) orb1.style.transform = `translate(${scrollPos * 0.04}px, ${-scrollPos * 0.06}px)`;
    if (orb2) orb2.style.transform = `translate(${-scrollPos * 0.05}px, ${scrollPos * 0.04}px)`;
    if (orb3) orb3.style.transform = `translate(${scrollPos * 0.03}px, ${scrollPos * 0.03}px)`;
  }, { passive: true });

});