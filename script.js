// ==========================================
// Gabriela's Restaurant - JavaScript
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Lucide icons
  lucide.createIcons();
  // ==========================================
  // Navigation
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const closeIcon = document.getElementById('closeIcon');
  const mobileLinks = mobileMenu.querySelectorAll('a');
  // Sticky navbar on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
    const isOpen = mobileMenu.classList.contains('active');
    menuIcon.style.display = isOpen ? 'none' : 'block';
    closeIcon.style.display = isOpen ? 'block' : 'none';
  });
  // Close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    });
  });
  // ==========================================
  // Menu Tabs
  // ==========================================
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuContents = document.querySelectorAll('.menu-content');
  menuTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.dataset.tab;
      // Update active tab
      menuTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      // Show corresponding content
      menuContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === targetTab) {
          content.classList.add('active');
        }
      });
    });
  });
  // ==========================================
  // Gallery Lightbox
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.querySelector('.lightbox-close');
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const src = this.dataset.src;
      lightboxImage.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target === lightboxClose || e.target.closest('.lightbox-close')) {
      closeLightbox();
    }
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  // ==========================================
  // Reviews Slider
  // ==========================================
  const reviews = [
    {
      name: "Maria S.",
      rating: 5,
      text: "Best breakfast in town! The Churro French Toast is absolutely incredible. We come here every Sunday.",
      source: "Google"
    },
    {
      name: "James T.",
      rating: 5,
      text: "Amazing tacos and great cocktails! The Carnitas Tacos are authentic and the margaritas are perfectly balanced.",
      source: "Yelp"
    },
    {
      name: "Sarah L.",
      rating: 5,
      text: "Friendly service and huge portions. The ribeye was cooked to perfection. Will definitely be back!",
      source: "Google"
    },
    {
      name: "Michael R.",
      rating: 5,
      text: "The bar atmosphere is fantastic. Great place to unwind after work. The Old Fashioned is a must-try!",
      source: "Yelp"
    },
    {
      name: "Emily K.",
      rating: 5,
      text: "Finally found our new favorite brunch spot! The Smoked Salmon Benedict is out of this world.",
      source: "Google"
    }
  ];
  let currentReview = 0;
  let autoPlayInterval;
  const reviewStars = document.getElementById('reviewStars');
  const reviewText = document.getElementById('reviewText');
  const authorName = document.getElementById('authorName');
  const authorSource = document.getElementById('authorSource');
  const reviewDots = document.getElementById('reviewDots');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');
  // Create dots
  reviews.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `review-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to review ${index + 1}`);
    dot.addEventListener('click', () => {
      goToReview(index);
      stopAutoPlay();
    });
    reviewDots.appendChild(dot);
  });
  function updateReview() {
    const review = reviews[currentReview];
    // Update stars
    reviewStars.innerHTML = '';
    for (let i = 0; i < review.rating; i++) {
      const star = document.createElement('i');
      star.setAttribute('data-lucide', 'star');
      reviewStars.appendChild(star);
    }
    lucide.createIcons();
    // Update content
    reviewText.textContent = `"${review.text}"`;
    authorName.textContent = review.name;
    authorSource.textContent = `via ${review.source}`;
    // Update dots
    document.querySelectorAll('.review-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === currentReview);
    });
  }
  function goToReview(index) {
    currentReview = index;
    updateReview();
  }
  function nextReview() {
    currentReview = (currentReview + 1) % reviews.length;
    updateReview();
  }
  function prevReview() {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    updateReview();
  }
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextReview, 5000);
  }
  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }
  prevBtn.addEventListener('click', () => {
    prevReview();
    stopAutoPlay();
  });
  nextBtn.addEventListener('click', () => {
    nextReview();
    stopAutoPlay();
  });
  // Initialize
  updateReview();
  startAutoPlay();
  // ==========================================
  // Reservation Form
  // ==========================================
  const reservationForm = document.getElementById('reservationForm');
  const dateInput = document.getElementById('date');
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
  reservationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');
    // Show confirmation (in a real app, this would send to a server)
    alert(`Thank you! Your reservation request has been received.\n\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\n\nWe'll confirm your booking shortly.`);
    
    this.reset();
  });
  // ==========================================
  // Footer Year
  // ==========================================
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  // ==========================================
  // Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = navbar.offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  // ==========================================
  // Intersection Observer for Animations
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  // Observe elements for animation
  document.querySelectorAll('.highlight-card, .menu-category, .contact-card').forEach(el => {
    observer.observe(el);
  });
});