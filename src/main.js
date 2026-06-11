import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* ==========================================================================
     1. LOADER SCREEN
     ========================================================================== */
  const loader = document.getElementById('loader');
  const loaderBar = document.querySelector('.loader-bar');
  
  // Simulate complete loading and fade out loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      // Trigger scroll reveal checking immediately on load
      checkReveal();
    }, 500);
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (!loader.classList.contains('fade-out')) {
      loader.classList.add('fade-out');
      checkReveal();
    }
  }, 3000);

  /* ==========================================================================
     2. NAVIGATION & HEADER
     ========================================================================== */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change header styling on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    // Update active nav link based on scroll section
    updateActiveNavLink();
  });

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Update active link on scroll
  const sections = document.querySelectorAll('section');
  function updateActiveNavLink() {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 150; // offset for header height

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  /* ==========================================================================
     3. PORTFOLIO FILTERS & MODAL VIDEO
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  // Filtering Logic
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons and add to clicked
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Force a reflow for transition
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // Video Modal Logic removed (watch now disabled)

  /* ==========================================================================
     4. PRICING TO CONTACT LINKING
     ========================================================================== */
  const pricingButtons = document.querySelectorAll('.pricing-btn');
  const projectTypeSelect = document.getElementById('project-type');
  const descriptionTextarea = document.getElementById('description');

  pricingButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan');
      
      // Focus and autofill contact form details
      if (planName) {
        // Map plan names to options if matching
        if (planName.includes('Basic')) {
          projectTypeSelect.value = 'Instagram Reels';
        } else if (planName.includes('Advanced')) {
          projectTypeSelect.value = 'YouTube Videos';
        } else if (planName.includes('Premium')) {
          projectTypeSelect.value = 'Custom Project';
        }
        
        descriptionTextarea.value = `Hi Mayank, I'm interested in ordering the "${planName}" package. Let's discuss details!`;
      }
    });
  });

  /* ==========================================================================
     5. STATS ANIMATED COUNTERS
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  
  function startCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds animation
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        el.textContent = target + '+';
        if (el.parentElement.classList.contains('stat-number-wrapper')) {
          el.textContent = target + 'M+';
        }
      } else {
        el.textContent = Math.floor(current) + (el.parentElement.classList.contains('stat-number-wrapper') ? 'M+' : '+');
      }
    }, stepTime);
  }

  /* ==========================================================================
     6. INTERSECTION OBSERVERS (Reveal & Counter)
     ========================================================================== */
  
  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  function checkReveal() {
    const triggerBottom = window.innerHeight * 0.85;

    reveals.forEach(reveal => {
      const revealTop = reveal.getBoundingClientRect().top;
      if (revealTop < triggerBottom) {
        reveal.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  
  // Stats counter observer
  const statsSection = document.getElementById('stats');
  let counterStarted = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterStarted) {
        counterStarted = true;
        statNumbers.forEach(num => startCounter(num));
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  /* ==========================================================================
     7. CONTACT FORM VALIDATION & SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset feedback
    formFeedback.className = 'form-feedback';
    formFeedback.style.display = 'none';

    // Get input values
    const nameVal = document.getElementById('name').value.trim();
    const phoneVal = document.getElementById('phone').value.trim();
    const projectVal = document.getElementById('project-type').value;
    const descVal = document.getElementById('description').value.trim();

    // Basic Validation
    if (!nameVal || !phoneVal || !projectVal || !descVal) {
      formFeedback.textContent = 'Please fill out all required fields.';
      formFeedback.classList.add('error');
      return;
    }

    // Disable button during submission simulation
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending project inquiry... <span style="display:inline-block; width:12px; height:12px; border:2px solid #fff; border-top:2px solid transparent; border-radius:50%; animation:spin 1s linear infinite"></span>';
    
    // Simulate API request
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Submit Project <i data-lucide="send"></i>';
      if (window.lucide) window.lucide.createIcons();

      // Show success feedback
      formFeedback.textContent = 'Success! Your project inquiry has been sent to Mayank. Redirecting to WhatsApp to start a conversation...';
      formFeedback.classList.add('success');
      
      // Dynamic WhatsApp Redirect
      const baseMessage = `Hello Mayank Stylee, I would like to work with you on a project.\n\n*My Details:*\n- Name: ${nameVal}\n- Project Type: ${projectVal}\n- Description: ${descVal}\n- Contact Phone: ${phoneVal}`;
      const encodedMsg = encodeURIComponent(baseMessage);
      const whatsappURL = `https://wa.me/919057111108?text=${encodedMsg}`;
      
      // Reset form
      contactForm.reset();
      
      // Redirect to WhatsApp after 2.5 seconds
      setTimeout(() => {
        window.open(whatsappURL, '_blank');
      }, 2500);

    }, 1800);
  });

});

// Simple helper animation keyframe for button loading spinner
const style = document.createElement('style');
style.innerHTML = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);
