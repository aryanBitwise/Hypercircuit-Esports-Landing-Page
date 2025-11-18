// ==========================================
// KEYBOARD SHORTCUTS & ACCESSIBILITY
// ==========================================

class ShortcutSystem {
  constructor() {
    this.shortcutsOverlay = document.getElementById('keyboardShortcuts');
    this.sections = ['hero', 'studio', 'tournament', 'teams', 'register'];
    this.currentSectionIndex = 0;
    
    this.init();
  }
  
  init() {
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    
    // Close shortcuts overlay
    const closeBtn = this.shortcutsOverlay.querySelector('.shortcuts-close');
    closeBtn.addEventListener('click', () => this.hideShortcuts());
    
    this.shortcutsOverlay.addEventListener('click', (e) => {
      if (e.target === this.shortcutsOverlay) {
        this.hideShortcuts();
      }
    });
  }
  
  handleKeyPress(e) {
    // Ignore if user is typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
      // Allow Escape to blur
      if (e.key === 'Escape') {
        e.target.blur();
      }
      return;
    }
    
    switch(e.key.toLowerCase()) {
      case 't':
        e.preventDefault();
        this.cycleTheme();
        break;
        
      case 'arrowup':
        e.preventDefault();
        this.scrollToPreviousSection();
        break;
        
      case 'arrowdown':
        e.preventDefault();
        this.scrollToNextSection();
        break;
        
      case 'enter':
        e.preventDefault();
        this.focusCTA();
        break;
        
      case 'escape':
        e.preventDefault();
        this.closeModals();
        break;
        
      case '?':
        e.preventDefault();
        this.showShortcuts();
        break;
        
      case 'a':
        // Achievement debug panel handled in achievements.js
        // Don't preventDefault here to allow achievements.js to handle it
        break;
        
      case ' ':
        e.preventDefault();
        // Future: Play/pause ambient music
        break;
    }
  }
  
  toggleSound() {
    // Audio system removed - not supported in sandbox
    console.log('Audio not available in sandbox environment');
  }
  
  cycleTheme() {
    if (window.themeToggle) {
      window.themeToggle.toggleTheme();
    }
  }
  
  scrollToNextSection() {
    this.currentSectionIndex = (this.currentSectionIndex + 1) % this.sections.length;
    this.scrollToSection(this.sections[this.currentSectionIndex]);
  }
  
  scrollToPreviousSection() {
    this.currentSectionIndex = (this.currentSectionIndex - 1 + this.sections.length) % this.sections.length;
    this.scrollToSection(this.sections[this.currentSectionIndex]);
  }
  
  scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const offsetTop = section.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }
  
  focusCTA() {
    // Find nearest CTA button
    const registerBtn = document.querySelector('.neon-button, .submit-btn');
    if (registerBtn) {
      registerBtn.focus();
      registerBtn.click();
    }
  }
  
  closeModals() {
    // Close rules modal
    const rulesModal = document.getElementById('rulesModal');
    if (rulesModal && rulesModal.classList.contains('active')) {
      rulesModal.classList.remove('active');
    }
    
    // Close shortcuts
    if (this.shortcutsOverlay.classList.contains('active')) {
      this.hideShortcuts();
    }
    
    // Close celebration popup
    const celebrationPopup = document.getElementById('celebrationPopup');
    if (celebrationPopup && celebrationPopup.classList.contains('active')) {
      celebrationPopup.classList.remove('active');
    }
    
    // Close achievement debug panel
    const achievementDebug = document.getElementById('achievementDebug');
    if (achievementDebug && achievementDebug.classList.contains('active')) {
      achievementDebug.classList.remove('active');
    }
    
    // Close game modal
    const gameModal = document.getElementById('gameModal');
    if (gameModal && gameModal.classList.contains('active')) {
      gameModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
  
  showShortcuts() {
    this.shortcutsOverlay.classList.add('active');
  }
  
  hideShortcuts() {
    this.shortcutsOverlay.classList.remove('active');
  }
}

// Initialize shortcut system
const shortcutSystem = new ShortcutSystem();

// Mobile gesture support
if ('ontouchstart' in window) {
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;
  
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  });
  
  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleGesture();
  });
  
  function handleGesture() {
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // Horizontal swipe (theme change)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (window.themeToggle) {
        window.themeToggle.toggleTheme();
      }
    }
    
    // Vertical swipe (section navigation)
    if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 50) {
      if (deltaY < 0) {
        // Swipe up - next section
        shortcutSystem.scrollToNextSection();
      } else {
        // Swipe down - previous section
        shortcutSystem.scrollToPreviousSection();
      }
    }
  }
}