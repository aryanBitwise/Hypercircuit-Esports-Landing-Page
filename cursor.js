// ==========================================
// CUSTOM ANIMATED CURSOR SYSTEM
// ==========================================

class CustomCursor {
  constructor() {
    this.cursor = document.getElementById('customCursor');
    this.cursorInner = this.cursor.querySelector('.cursor-inner');
    this.cursorTrail = this.cursor.querySelector('.cursor-trail');
    this.currentSection = 'default';
    
    // Only initialize on desktop
    if (window.innerWidth > 768) {
      this.init();
    } else {
      this.cursor.style.display = 'none';
    }
  }
  
  init() {
    // Hide default cursor
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
      el.style.cursor = 'none';
    });
    
    // Track mouse movement
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let trailX = 0, trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    // Smooth cursor animation
    const animateCursor = () => {
      // Cursor follows with easing
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      
      // Trail follows with more delay
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      
      this.cursorInner.style.left = cursorX + 'px';
      this.cursorInner.style.top = cursorY + 'px';
      this.cursorTrail.style.left = trailX + 'px';
      this.cursorTrail.style.top = trailY + 'px';
      
      requestAnimationFrame(animateCursor);
    };
    
    animateCursor();
    
    // Section-based cursor changes
    this.observeSections();
    
    // Hover interactions
    this.setupHoverInteractions();
  }
  
  observeSections() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
          const sectionId = entry.target.id;
          this.changeCursorForSection(sectionId);
        }
      });
    }, { threshold: [0.3, 0.7] });
    
    sections.forEach(section => observer.observe(section));
  }
  
  changeCursorForSection(sectionId) {
    // Remove all cursor classes
    this.cursor.className = 'custom-cursor';
    
    // Add section-specific class
    switch(sectionId) {
      case 'hero':
        this.cursor.classList.add('hero-cursor');
        break;
      case 'tournament':
        this.cursor.classList.add('trophy-cursor');
        break;
      case 'teams':
        this.cursor.classList.add('scanner-cursor');
        break;
      case 'register':
        this.cursor.classList.add('pointer-cursor');
        break;
      default:
        // Default cursor style
        break;
    }
  }
  
  setupHoverInteractions() {
    // Enlarge cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .team-card, .portfolio-card, .glass-card');
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.cursorInner.style.width = '40px';
        this.cursorInner.style.height = '40px';
        this.cursorTrail.style.width = '15px';
        this.cursorTrail.style.height = '15px';
      });
      
      el.addEventListener('mouseleave', () => {
        this.cursorInner.style.width = '';
        this.cursorInner.style.height = '';
        this.cursorTrail.style.width = '';
        this.cursorTrail.style.height = '';
      });
    });
    
    // Click animation
    document.addEventListener('mousedown', () => {
      this.cursorInner.style.transform = 'translate(-50%, -50%) scale(0.8)';
      this.cursorTrail.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    document.addEventListener('mouseup', () => {
      this.cursorInner.style.transform = '';
      this.cursorTrail.style.transform = '';
    });
  }
}

// Initialize custom cursor
if (window.innerWidth > 768) {
  const customCursor = new CustomCursor();
}