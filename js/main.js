document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scrolled Effect
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger initially

  // 2. Mobile Nav Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // 3. Role Tabs (Collaboration Section)
  const roleButtons = document.querySelectorAll('.role-tab-btn');
  const rolePanes = document.querySelectorAll('.role-pane');

  roleButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetRole = button.getAttribute('data-role');

      roleButtons.forEach(btn => btn.classList.remove('active'));
      rolePanes.forEach(pane => pane.classList.remove('active'));

      button.classList.add('active');
      const targetPane = document.querySelector(`.role-pane[data-role="${targetRole}"]`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // 4. Education Category Tabs
  const eduButtons = document.querySelectorAll('.education-menu-btn');
  const eduPanes = document.querySelectorAll('.education-pane');

  eduButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetEdu = button.getAttribute('data-edu');

      eduButtons.forEach(btn => btn.classList.remove('active'));
      eduPanes.forEach(pane => pane.classList.remove('active'));

      button.classList.add('active');
      const targetPane = document.querySelector(`.education-pane[data-edu="${targetEdu}"]`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // 5. Video Modal Handling
  const videoPlayBtn = document.querySelector('#play-edu-video-btn');
  const videoOverlay = document.querySelector('.video-modal-overlay');
  const videoCloseBtn = document.querySelector('.video-modal-close');
  const videoIframe = document.querySelector('.video-modal-iframe');

  // Map of category types to YouTube URLs
  const videoUrls = {
    fast: 'https://www.youtube.com/embed/kxswvJKge34',
    toga: 'https://www.youtube.com/embed/kxswvJKge34',
    rehabilitasi: 'https://www.youtube.com/embed/kxswvJKge34'
  };

  const getActiveEduType = () => {
    const activeEduBtn = document.querySelector('.education-menu-btn.active');
    return activeEduBtn ? activeEduBtn.getAttribute('data-edu') : 'rehabilitasi';
  };

  const openVideoModal = () => {
    const activeType = getActiveEduType();
    const videoUrl = videoUrls[activeType] || videoUrls['rehabilitasi'];
    
    videoIframe.src = videoUrl + '?autoplay=1&rel=0';
    videoOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable scroll
  };

  const closeVideoModal = () => {
    videoIframe.src = '';
    videoOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Enable scroll
  };

  // Bind video opening on play button click
  // We'll delegate clicks to allow dynamic binding since there are play buttons in multiple panes
  document.body.addEventListener('click', (e) => {
    if (e.target.closest('.video-play-btn')) {
      openVideoModal();
    }
  });

  if (videoCloseBtn) videoCloseBtn.addEventListener('click', closeVideoModal);
  if (videoOverlay) {
    videoOverlay.addEventListener('click', (e) => {
      if (e.target === videoOverlay) {
        closeVideoModal();
      }
    });
  }

  // Esc key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoOverlay && videoOverlay.classList.contains('active')) {
      closeVideoModal();
    }
  });

  // 6. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all FAQs first
      faqItems.forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = null;
      });

      // If clicked item wasn't active, open it
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 7. Scroll Animation Observer (Micro-interactions on scroll)
  // Let's create an animation pattern where cards slide/fade in gently.
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window && animateElements.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, we can unobserve
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach(el => {
      observer.observe(el);
    });
  }
});
