document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // THEME SWITCHER
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let targetTheme = theme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
    });
  }

  // ==========================================================================
  // HEADER SCROLL SHADOW
  // ==========================================================================
  const header = document.getElementById('header');
  const handleScrollHeader = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Initial run

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = mobileNav.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once visible, stop observing
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // STICKY PROCESS NAVIGATION FOR CASE STUDIES
  // ==========================================================================
  const processNav = document.querySelector('.process-nav');
  const processBtns = document.querySelectorAll('.process-nav-btn');
  const processSections = document.querySelectorAll('.process-section');
  
  if (processNav && processBtns.length > 0 && processSections.length > 0) {
    // Click behavior
    processBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 120, // Offset for sticky navbar + process nav
            behavior: 'smooth'
          });
        }
      });
    });

    // Scroll active link highlight
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          processBtns.forEach(btn => {
            if (btn.getAttribute('data-target') === id) {
              btn.classList.add('active');
              
              // Scroll the button list to center active button on mobile
              const container = document.querySelector('.process-nav-list');
              if (container) {
                const btnLeft = btn.offsetLeft;
                const btnWidth = btn.offsetWidth;
                const containerWidth = container.offsetWidth;
                container.parentElement.scrollLeft = btnLeft - (containerWidth / 2) + (btnWidth / 2);
              }
            } else {
              btn.classList.remove('active');
            }
          });
        }
      });
    }, {
      threshold: 0.3, // Match when a significant part is in view
      rootMargin: '-120px 0px -50% 0px'
    });

    processSections.forEach(section => sectionObserver.observe(section));
  }

  // ==========================================================================
  // 3D TILT EFFECT FOR CARDS
  // ==========================================================================
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles (max 6 degrees)
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });
});
