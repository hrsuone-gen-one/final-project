document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
      hamburger.textContent = isExpanded ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.textContent = '☰';
      });
    });
  }

  // 2. Event Search & Filter
  const searchInput = document.getElementById('event-search');
  const categoryBtns = document.querySelectorAll('.category-btn');
  const eventCards = document.querySelectorAll('.event-card');

  if (searchInput && eventCards.length > 0) {
    let activeCategory = 'all';

    const filterEvents = () => {
      const query = searchInput.value.toLowerCase();
      eventCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const cat = card.dataset.category;
        const matchesSearch = title.includes(query);
        const matchesCategory = activeCategory === 'all' || cat === activeCategory;

        card.style.display = (matchesSearch && matchesCategory) ? 'flex' : 'none';
      });
    };

    searchInput.addEventListener('input', filterEvents);

    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter;
        filterEvents();
      });
    });
  }

  // 3. Contact Form Validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const msgDiv = document.getElementById('form-message');
    
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      msgDiv.className = 'form-msg';
      msgDiv.textContent = '';

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        showMsg('Please fill in all fields.', 'error');
      } else if (!emailRegex.test(email)) {
        showMsg('Please enter a valid email address.', 'error');
      } else {
        // Simulate submission
        contactForm.reset();
        showMsg('Message sent successfully! We will contact you shortly.', 'success');
      }
    });

    function showMsg(text, type) {
      msgDiv.textContent = text;
      msgDiv.classList.add(type);
      setTimeout(() => msgDiv.classList.remove(type), 5000);
    }
  }
});