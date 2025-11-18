// ==========================================
// GHOST CIRCUIT STUDIOS - E-SPORTS TOURNAMENT
// JavaScript for Interactivity & Animations
// ==========================================

// ==========================================
// 1. PARTICLE BACKGROUND SYSTEM
// ==========================================

class ParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particles');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 100;
    this.mouse = { x: 0, y: 0 };
    
    this.init();
  }
  
  init() {
    this.resize();
    this.createParticles();
    this.animate();
    
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? 'rgba(168, 85, 247, 0.6)' : 'rgba(6, 182, 212, 0.6)'
      });
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Bounce off edges
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      // Mouse interaction
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 100) {
        particle.x -= dx / distance * 0.5;
        particle.y -= dy / distance * 0.5;
      }
      
      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color;
      this.ctx.fill();
      
      // Draw connections
      this.particles.forEach(otherParticle => {
        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 80) {
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(168, 85, 247, ${0.2 * (1 - distance / 80)})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(otherParticle.x, otherParticle.y);
          this.ctx.stroke();
        }
      });
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize particle system
const particleSystem = new ParticleSystem();

// ==========================================
// 2. COUNTDOWN TIMER
// ==========================================

function initCountdown() {
  // Tournament starts on December 1, 2025
  const targetDate = new Date('2025-12-01T00:00:00').getTime();
  
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

initCountdown();

// ==========================================
// 3. ENHANCED GAME PORTFOLIO SYSTEM
// ==========================================

const GAMES_DATA = [
  {
    name: 'Neon Runner',
    description: 'High-speed parkour through neon-lit megacities. Dodge obstacles, collect power-ups, and compete on global leaderboards in this adrenaline-pumping arcade experience.',
    genre: ['Action', 'Arcade'],
    year: 2024,
    rating: 4.8,
    players: '3.2M+ Players',
    platforms: ['PC', 'Console', 'Mobile'],
    color: '#FF006E',
    icon: '🏃'
  },
  {
    name: 'GridLock Arena',
    description: 'Tactical team-based strategy shooter. Command your squad, control objectives, and dominate the digital battlefield with precision and skill.',
    genre: ['Strategy', 'Multiplayer'],
    year: 2023,
    rating: 4.6,
    players: '2.8M+ Players',
    platforms: ['PC', 'Console'],
    color: '#00F5FF',
    icon: '🎯'
  },
  {
    name: 'Quantum Rift',
    description: 'Explore impossible dimensions and solve mind-bending puzzles. A single-player sci-fi adventure that redefines spatial gameplay with stunning visuals.',
    genre: ['Puzzle', 'Adventure'],
    year: 2023,
    rating: 4.7,
    players: '1.5M+ Players',
    platforms: ['PC', 'VR'],
    color: '#9D4EDD',
    icon: '🌀'
  },
  {
    name: 'Circuit Breakers',
    description: 'Multiplayer racing mayhem. Customize your vehicle, dominate tracks, and crash into opponents in this high-octane competitive racing game.',
    genre: ['Racing', 'Multiplayer'],
    year: 2022,
    rating: 4.5,
    players: '4.1M+ Players',
    platforms: ['PC', 'Console', 'Mobile'],
    color: '#3A86FF',
    icon: '🏎️'
  },
  {
    name: 'Skywave Protocol',
    description: 'Command an elite squad of pilots in intense aerial combat. Dogfight across dynamic environments in this fast-paced multiplayer flight simulator.',
    genre: ['Action', 'Simulation'],
    year: 2022,
    rating: 4.9,
    players: '2.2M+ Players',
    platforms: ['PC', 'Console'],
    color: '#FB5607',
    icon: '✈️'
  }
];

class GamePortfolio {
  constructor() {
    this.games = GAMES_DATA;
    this.filteredGames = [...this.games];
    this.currentFilter = 'all';
    this.currentGameIndex = 0;
    this.portfolioGrid = document.getElementById('portfolioGrid');
    this.modal = document.getElementById('gameModal');
    this.modalBody = this.modal.querySelector('.game-modal-body');
    
    this.init();
  }
  
  init() {
    this.renderGames();
    this.setupFilters();
    this.setupKeyboardNavigation();
    this.setupModal();
    this.animateStarsOnScroll();
  }
  
  renderGames() {
    this.portfolioGrid.innerHTML = '';
    
    this.filteredGames.forEach((game, index) => {
      const card = this.createGameCard(game, index);
      this.portfolioGrid.appendChild(card);
    });
  }
  
  createGameCard(game, index) {
    const card = document.createElement('div');
    card.className = 'game-card scroll-scale';
    card.setAttribute('data-game-index', index);
    card.setAttribute('data-delay', (index % 3 + 1));
    
    // Generate stars
    const fullStars = Math.floor(game.rating);
    const hasHalfStar = game.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) {
      starsHTML += '<span class="star">★</span>';
    }
    if (hasHalfStar) {
      starsHTML += '<span class="star half">☆</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
      starsHTML += '<span class="star" style="opacity:0.3">☆</span>';
    }
    
    card.innerHTML = `
      <div class="game-cover">
        <div class="game-cover-gradient" style="background: linear-gradient(135deg, ${game.color}dd, ${game.color}66);">
          <div class="game-cover-icon">${game.icon}</div>
        </div>
      </div>
      <div class="game-info">
        <h4 class="game-title">${game.name}</h4>
        <p class="game-description">${game.description}</p>
        <div class="game-genres">
          ${game.genre.map(g => `<span class="genre-tag">${g}</span>`).join('')}
        </div>
        <div class="game-rating">
          <div class="stars">${starsHTML}</div>
          <span class="rating-value">${game.rating}/5</span>
        </div>
        <div class="game-platforms">
          ${game.platforms.map(p => `<span class="platform-badge">${p}</span>`).join('')}
        </div>
        <div class="game-meta">
          <span class="game-year">${game.year}</span>
          <span class="game-players">${game.players}</span>
        </div>
        <button class="game-view-btn" data-game-index="${index}">View Details</button>
      </div>
    `;
    
    // Click handler for card
    card.addEventListener('click', (e) => {
      if (!e.target.classList.contains('game-view-btn')) {
        this.openModal(index);
      }
    });
    
    // Click handler for button
    const btn = card.querySelector('.game-view-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openModal(index);
    });
    
    return card;
  }
  
  setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter games
        const filter = btn.getAttribute('data-filter');
        this.currentFilter = filter;
        
        if (filter === 'all') {
          this.filteredGames = [...this.games];
        } else {
          this.filteredGames = this.games.filter(game => 
            game.genre.includes(filter)
          );
        }
        
        this.renderGames();
        this.animateStarsOnScroll();
      });
    });
  }
  
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Only handle if modal is closed and not in input
      if (this.modal.classList.contains('active')) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.navigateGame(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.navigateGame(1);
      }
    });
  }
  
  navigateGame(direction) {
    const cards = document.querySelectorAll('.game-card');
    if (cards.length === 0) return;
    
    this.currentGameIndex = (this.currentGameIndex + direction + cards.length) % cards.length;
    
    // Scroll to card
    cards[this.currentGameIndex].scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    
    // Highlight effect
    cards.forEach((card, idx) => {
      if (idx === this.currentGameIndex) {
        card.style.transform = 'scale(1.05)';
        card.style.boxShadow = '0 20px 60px var(--glow-purple), 0 0 80px var(--glow-cyan)';
        setTimeout(() => {
          card.style.transform = '';
          card.style.boxShadow = '';
        }, 500);
      }
    });
  }
  
  openModal(index) {
    const game = this.filteredGames[index];
    if (!game) return;
    
    // Generate stars for modal
    const fullStars = Math.floor(game.rating);
    const hasHalfStar = game.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) {
      starsHTML += '<span class="star" style="opacity:1; transform:scale(1) rotate(0deg);">★</span>';
    }
    if (hasHalfStar) {
      starsHTML += '<span class="star half" style="opacity:1; transform:scale(1) rotate(0deg);">☆</span>';
    }
    for (let i = 0; i < emptyStars; i++) {
      starsHTML += '<span class="star" style="opacity:0.3; transform:scale(1) rotate(0deg);">☆</span>';
    }
    
    this.modalBody.innerHTML = `
      <div class="modal-game-cover" style="background: linear-gradient(135deg, ${game.color}dd, ${game.color}66);">
        <div class="game-cover-icon" style="font-size: 6rem;">${game.icon}</div>
      </div>
      <h2 class="modal-game-title">${game.name}</h2>
      <p class="modal-game-description">${game.description}</p>
      
      <div class="modal-section">
        <h3 class="modal-section-title">Game Information</h3>
        <div class="modal-info-grid">
          <div class="modal-info-item">
            <div class="modal-info-label">Rating</div>
            <div class="modal-info-value">
              <div class="game-rating">
                <div class="stars" style="gap: 4px;">${starsHTML}</div>
                <span class="rating-value" style="font-size: 1rem; margin-left: 8px;">${game.rating}/5</span>
              </div>
            </div>
          </div>
          <div class="modal-info-item">
            <div class="modal-info-label">Players</div>
            <div class="modal-info-value" style="color: var(--neon-cyan);">${game.players}</div>
          </div>
          <div class="modal-info-item">
            <div class="modal-info-label">Release Year</div>
            <div class="modal-info-value">${game.year}</div>
          </div>
        </div>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">Genres</h3>
        <div class="game-genres" style="gap: var(--space-sm);">
          ${game.genre.map(g => `<span class="genre-tag" style="font-size: 0.875rem; padding: var(--space-sm) var(--space-md);">${g}</span>`).join('')}
        </div>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">Available Platforms</h3>
        <div class="game-platforms" style="gap: var(--space-sm);">
          ${game.platforms.map(p => `<span class="platform-badge" style="font-size: 0.875rem; padding: var(--space-sm) var(--space-md);">${p}</span>`).join('')}
        </div>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">Player Reviews</h3>
        <div class="glass-card" style="padding: var(--space-lg); background: rgba(168, 85, 247, 0.1);">
          <p style="color: var(--text-primary); line-height: 1.8; font-style: italic;">
            "An absolutely stunning experience! The gameplay is incredibly smooth and the graphics are breathtaking. This is easily one of the best games of ${game.year}!"
          </p>
          <p style="color: var(--text-secondary); margin-top: var(--space-md); text-align: right;">
            - Featured Review
          </p>
        </div>
      </div>
    `;
    
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  setupModal() {
    const closeBtn = this.modal.querySelector('.game-modal-close');
    
    closeBtn.addEventListener('click', () => this.closeModal());
    
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.closeModal();
      }
    });
  }
  
  closeModal() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  animateStarsOnScroll() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.game-card').forEach(card => {
      observer.observe(card);
    });
  }
}

// Initialize game portfolio
const gamePortfolio = new GamePortfolio();

// ==========================================
// 4. RULES MODAL
// ==========================================

function initModal() {
  const modal = document.getElementById('rulesModal');
  const rulesBtn = document.getElementById('rulesBtn');
  const modalClose = document.getElementById('modalClose');
  
  rulesBtn.addEventListener('click', () => {
    modal.classList.add('active');
  });
  
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

initModal();

// ==========================================
// 5. TEAM CARD TILT EFFECT
// ==========================================

class TiltEffect {
  constructor() {
    this.cards = document.querySelectorAll('[data-tilt]');
    this.init();
  }
  
  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => this.handleTilt(e, card));
      card.addEventListener('mouseleave', () => this.resetTilt(card));
    });
  }
  
  handleTilt(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  }
  
  resetTilt(card) {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  }
}

const tiltEffect = new TiltEffect();

// ==========================================
// 6. XP BAR ANIMATION
// ==========================================

function animateXPBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const xpValue = bar.getAttribute('data-xp');
        setTimeout(() => {
          bar.style.width = xpValue + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  
  document.querySelectorAll('.xp-bar').forEach(bar => {
    observer.observe(bar);
  });
}

animateXPBars();

// ==========================================
// 7. REGISTRATION FORM VALIDATION & SUBMISSION
// ==========================================

function initRegistrationForm() {
  const form = document.getElementById('registrationForm');
  const toast = document.getElementById('toast');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    console.log('[Form] Submission started');
    
    // Get form values
    const teamName = document.getElementById('teamName').value.trim();
    const captainName = document.getElementById('captainName').value.trim();
    const email = document.getElementById('email').value.trim();
    const teamSize = document.getElementById('teamSize').value;
    const experience = document.getElementById('experience').value;
    
    console.log('[Form] Values:', { teamName, captainName, email, teamSize, experience });
    
    // Validation
    if (!teamName || !captainName || !email || !teamSize || !experience) {
      alert('Please fill in all required fields.');
      console.log('[Form] Validation failed: Missing fields');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      console.log('[Form] Validation failed: Invalid email');
      return;
    }
    
    console.log('[Form] All validations passed');
    
    // Validate and unlock achievement BEFORE showing toast
    let achievementUnlocked = false;
    if (window.achievementSystem) {
      achievementUnlocked = achievementSystem.validateAndUnlockCompetitor(
        teamName, captainName, email, teamSize, experience
      );
    }
    
    // Success - show toast notification
    showToast();
    
    // Reset form
    form.reset();
    
    console.log('[Form] Submission complete, achievement unlocked:', achievementUnlocked);
  });
  
  function showToast() {
    toast.classList.add('show');
    
    // Note: Achievement unlock happens BEFORE this function is called
    // Trigger celebration after a short delay
    setTimeout(() => {
      if (window.confettiSystem) {
        confettiSystem.celebrate();
      }
    }, 500);
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
}

initRegistrationForm();

// ==========================================
// 8. SMOOTH SCROLLING FOR NAVIGATION
// ==========================================

function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const offsetTop = target.offsetTop - 80; // Account for fixed nav
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

initSmoothScrolling();

// ==========================================
// 9. PARALLAX EFFECT ON SCROLL
// ==========================================

function initParallax() {
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        
        // Parallax effect on hero section
        const hero = document.querySelector('.hero-content');
        if (hero && scrolled < window.innerHeight) {
          hero.style.transform = `translateY(${scrolled * 0.5}px)`;
          hero.style.opacity = 1 - (scrolled / window.innerHeight);
        }
        
        ticking = false;
      });
      
      ticking = true;
    }
  });
}

initParallax();

// ==========================================
// 10. ENHANCED SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve so animations can repeat if needed
      }
    });
  }, observerOptions);
  
  // Apply scroll animations to achievement cards (slide from sides)
  document.querySelectorAll('.achievements-grid .glass-card').forEach((card, index) => {
    if (index % 2 === 0) {
      card.classList.add('scroll-slide-left');
    } else {
      card.classList.add('scroll-slide-right');
    }
    card.setAttribute('data-delay', (index % 3 + 1));
    observer.observe(card);
  });
  
  // Portfolio cards scale in
  document.querySelectorAll('.portfolio-card').forEach((card, index) => {
    card.classList.add('scroll-scale');
    card.setAttribute('data-delay', (index % 3 + 1));
    observer.observe(card);
  });
  
  // Timeline items slide in
  document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.classList.add('scroll-slide-left');
    item.setAttribute('data-delay', (index + 1));
    observer.observe(item);
  });
  
  // Trophy entrance
  const trophy = document.querySelector('.trophy-svg');
  if (trophy) {
    observer.observe(trophy);
  }
  
  // Team cards rotate in
  document.querySelectorAll('.team-card').forEach((card, index) => {
    card.classList.add('scroll-rotate');
    card.setAttribute('data-delay', (index % 4 + 1));
    observer.observe(card);
  });
  
  // Bracket connector
  document.querySelectorAll('.bracket-connector').forEach(connector => {
    observer.observe(connector);
  });
  
  // Form elements bounce in
  document.querySelectorAll('.form-group').forEach((group, index) => {
    group.classList.add('scroll-animate');
    group.setAttribute('data-delay', (index % 3 + 1));
    observer.observe(group);
  });
  
  // Section titles
  document.querySelectorAll('.section-title').forEach(title => {
    title.classList.add('scroll-animate');
    observer.observe(title);
  });
}

initScrollAnimations();

// ==========================================
// 11. COUNTER ANIMATIONS (Prize amount, etc.)
// ==========================================

function animateCounter(element, target, duration = 2000, prefix = '', suffix = '') {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
  }, 16);
}

function initCounterAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const prizeAmount = document.querySelector('.prize-amount');
        if (prizeAmount && entry.target === prizeAmount) {
          animateCounter(prizeAmount, 50000, 2000, '$', ',000');
          observer.unobserve(prizeAmount);
        }
      }
    });
  }, { threshold: 0.5 });
  
  const prizeAmount = document.querySelector('.prize-amount');
  if (prizeAmount) {
    observer.observe(prizeAmount);
  }
}

initCounterAnimations();

// ==========================================
// 11. CURSOR GLOW EFFECT (OPTIONAL)
// ==========================================

function initCursorGlow() {
  const cursor = document.createElement('div');
  cursor.style.position = 'fixed';
  cursor.style.width = '20px';
  cursor.style.height = '20px';
  cursor.style.borderRadius = '50%';
  cursor.style.background = 'radial-gradient(circle, rgba(168, 85, 247, 0.6), transparent)';
  cursor.style.pointerEvents = 'none';
  cursor.style.zIndex = '9999';
  cursor.style.transform = 'translate(-50%, -50%)';
  cursor.style.transition = 'width 0.2s, height 0.2s';
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  
  // Expand on interactive elements
  document.querySelectorAll('a, button, .team-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.8), transparent)';
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.background = 'radial-gradient(circle, rgba(168, 85, 247, 0.6), transparent)';
    });
  });
}

// Only enable cursor glow on desktop
if (window.innerWidth > 768) {
  initCursorGlow();
}

// ==========================================
// 12. THEME TOGGLE SYSTEM WITH ENHANCED ANIMATIONS
// ==========================================

class ThemeToggle {
  constructor() {
    this.themes = ['dark', 'light', 'neon'];
    this.currentThemeIndex = 0;
    this.button = document.getElementById('themeToggle');
    this.flash = document.getElementById('themeFlash');
    this.body = document.body;
    this.icons = {
      sun: this.button.querySelector('.icon-sun'),
      moon: this.button.querySelector('.icon-moon'),
      lightning: this.button.querySelector('.icon-lightning')
    };
    
    // Load saved theme from memory (since localStorage is blocked)
    this.currentTheme = 'dark';
    
    this.init();
  }
  
  init() {
    this.button.addEventListener('click', () => this.toggleTheme());
    this.updateIcon();
  }
  
  toggleTheme() {
    // Cycle to next theme
    this.currentThemeIndex = (this.currentThemeIndex + 1) % this.themes.length;
    this.currentTheme = this.themes[this.currentThemeIndex];
    
    // Create enhanced particle burst effect
    this.createParticleBurst();
    
    // Flash effect
    this.flash.classList.add('active');
    setTimeout(() => {
      this.flash.classList.remove('active');
    }, 800);
    
    // Apply theme
    this.body.setAttribute('data-theme', this.currentTheme);
    
    // Update icon with rotation
    const iconElement = this.button.querySelector('.theme-toggle-icon');
    iconElement.style.transform = 'rotate(360deg) scale(0)';
    
    setTimeout(() => {
      this.updateIcon();
      iconElement.style.transform = 'rotate(0deg) scale(1)';
    }, 300);
    
    // Update particle colors
    this.updateParticleColors();
    
    // Button scale effect
    this.button.style.transform = 'scale(1.3)';
    setTimeout(() => {
      this.button.style.transform = '';
    }, 400);
  }
  
  updateIcon() {
    // Hide all icons
    Object.values(this.icons).forEach(icon => {
      if (icon) icon.style.display = 'none';
    });
    
    // Show current theme icon
    switch(this.currentTheme) {
      case 'dark':
        if (this.icons.moon) this.icons.moon.style.display = 'block';
        break;
      case 'light':
        if (this.icons.sun) this.icons.sun.style.display = 'block';
        break;
      case 'neon':
        if (this.icons.lightning) this.icons.lightning.style.display = 'block';
        break;
    }
  }
  
  createParticleBurst() {
    const buttonRect = this.button.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    
    // Create 20 particles with trails
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('theme-particle-burst');
      
      const angle = (Math.PI * 2 * i) / 20;
      const distance = 120 + Math.random() * 80;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      
      // Particle size variation
      const size = 6 + Math.random() * 6;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      
      particle.style.left = centerX + 'px';
      particle.style.top = centerY + 'px';
      particle.style.setProperty('--tx', tx + 'px');
      particle.style.setProperty('--ty', ty + 'px');
      
      // Random colors based on theme with glow
      const colors = this.getThemeColors();
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = color;
      particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
      
      // Add trail effect
      particle.style.filter = `blur(${Math.random() * 2}px)`;
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1000);
    }
  }
  
  getThemeColors() {
    switch(this.currentTheme) {
      case 'light':
        return ['#7c3aed', '#2563eb', '#0891b2', '#db2777'];
      case 'neon':
        return ['#ff00ff', '#00ffff', '#ff0080', '#00ff88'];
      default:
        return ['#a855f7', '#06b6d4', '#3b82f6', '#ec4899'];
    }
  }
  
  updateParticleColors() {
    // Update particle system colors if needed
    if (window.particleSystem) {
      const colors = this.getThemeColors();
      particleSystem.particles.forEach(particle => {
        particle.color = colors[Math.floor(Math.random() * colors.length)] + 'aa';
      });
    }
  }
}

const themeToggle = new ThemeToggle();

// ==========================================
// 13. ENHANCED PARALLAX WITH SCROLL DEPTH
// ==========================================

function enhancedParallax() {
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        
        // Hero parallax with opacity fade
        const hero = document.querySelector('.hero-content');
        if (hero && scrolled < window.innerHeight) {
          const parallaxSpeed = 0.5;
          const opacitySpeed = scrolled / window.innerHeight;
          hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
          hero.style.opacity = Math.max(0, 1 - opacitySpeed * 1.5);
        }
        
        // Floating animation for decorative elements
        const trophy = document.querySelector('.trophy-svg');
        if (trophy) {
          const trophyOffset = trophy.getBoundingClientRect().top;
          if (trophyOffset < window.innerHeight && trophyOffset > -200) {
            const floatOffset = Math.sin(scrolled * 0.01) * 10;
            trophy.style.transform = `translateY(${floatOffset}px)`;
          }
        }
        
        ticking = false;
      });
      
      ticking = true;
    }
  });
}

enhancedParallax();

// ==========================================
// 14. CONSOLE EASTER EGG
// ==========================================

console.log('%c🎮 Ghost Circuit Studios', 'font-size: 24px; font-weight: bold; color: #a855f7;');
console.log('%cHyperCircuit Showdown Tournament', 'font-size: 16px; color: #06b6d4;');
console.log('%cAI-assisted design, custom-coded by the developers.', 'font-style: italic; color: #a0a0b0;');
console.log('%cWant to join? Register at #register', 'font-size: 14px; color: #10b981;');

// ==========================================
// END OF SCRIPT
// ==========================================