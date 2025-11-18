// ==========================================
// 3D LOADING PAGE SYSTEM
// ==========================================

class LoadingPage {
  constructor() {
    this.loadingPage = document.getElementById('loadingPage');
    this.loadingBar = document.getElementById('loadingBar');
    this.loadingPercentage = document.getElementById('loadingPercentage');
    this.loadingMessage = document.getElementById('loadingMessage');
    this.loadingHint = document.getElementById('loadingHint');
    this.progress = 0;
    this.loadingComplete = false;
    
    this.messages = [
      'Initializing...',
      'Loading arena...',
      'Preparing tournament...',
      'Syncing teams...',
      'Configuring graphics...',
      'Calibrating systems...',
      'Almost ready...'
    ];
    
    this.currentMessageIndex = 0;
    
    this.init();
  }
  
  init() {
    // Start loading simulation
    this.simulateLoading();
    
    // Add click to skip functionality
    this.loadingPage.addEventListener('click', () => {
      if (this.loadingComplete) {
        this.hide();
      }
    });
  }
  
  simulateLoading() {
    const duration = 4500; // 4.5 seconds
    const startTime = Date.now();
    const messageInterval = duration / this.messages.length;
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      this.progress = Math.min((elapsed / duration) * 100, 100);
      
      // Update loading bar
      this.loadingBar.style.width = this.progress + '%';
      this.loadingPercentage.textContent = Math.floor(this.progress) + '%';
      
      // Update message
      const messageIndex = Math.floor(elapsed / messageInterval);
      if (messageIndex !== this.currentMessageIndex && messageIndex < this.messages.length) {
        this.currentMessageIndex = messageIndex;
        this.loadingMessage.textContent = this.messages[messageIndex];
      }
      
      // Check if complete
      if (this.progress >= 100) {
        this.complete();
      } else {
        requestAnimationFrame(updateProgress);
      }
    };
    
    updateProgress();
  }
  
  complete() {
    this.loadingComplete = true;
    this.loadingMessage.textContent = 'Ready!';
    this.loadingHint.textContent = 'Click anywhere to enter';
    this.loadingHint.classList.add('visible');
    
    // Auto-hide after 1 second
    setTimeout(() => {
      this.hide();
    }, 1000);
  }
  
  hide() {
    this.loadingPage.classList.remove('active');
    
    // Unlock first achievement immediately after loading page hides
    setTimeout(() => {
      if (window.achievementSystem) {
        console.log('[Loading] Unlocking First Look achievement');
        achievementSystem.unlock('first_look');
      } else {
        console.log('[Loading] Achievement system not ready, retrying...');
        // Retry if achievement system isn't ready yet
        setTimeout(() => {
          if (window.achievementSystem) {
            achievementSystem.unlock('first_look');
          }
        }, 500);
      }
    }, 300);
  }
}

// Initialize loading page when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const loadingPage = new LoadingPage();
  });
} else {
  const loadingPage = new LoadingPage();
}
