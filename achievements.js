// ==========================================
// ACHIEVEMENT UNLOCK SYSTEM
// ==========================================

class AchievementSystem {
  constructor() {
    this.achievements = {
      first_look: { 
        id: 'first_look',
        name: 'First Look', 
        description: 'Visit the hero section',
        icon: '👁️', 
        unlocked: false,
        unlockTime: null
      },
      studio_explorer: { 
        id: 'studio_explorer',
        name: 'Studio Explorer', 
        description: 'Learn about Ghost Circuit Studios',
        icon: '🏢', 
        unlocked: false,
        unlockTime: null
      },
      tournament_hype: { 
        id: 'tournament_hype',
        name: 'Tournament Hype', 
        description: 'Discover tournament details',
        icon: '🎮', 
        unlocked: false,
        unlockTime: null
      },
      team_scout: { 
        id: 'team_scout',
        name: 'Team Scout', 
        description: 'View all competing teams',
        icon: '👥', 
        unlocked: false,
        unlockTime: null
      },
      ready_compete: { 
        id: 'ready_compete',
        name: 'Ready to Compete', 
        description: 'Reach the registration section',
        icon: '🎯', 
        unlocked: false,
        unlockTime: null
      },
      competitor: { 
        id: 'competitor',
        name: 'Competitor', 
        description: 'Successfully register for tournament',
        icon: '🏆', 
        unlocked: false,
        unlockTime: null
      }
    };
    
    this.tracker = document.getElementById('achievementTracker');
    this.toast = document.getElementById('achievementToast');
    this.debugPanel = document.getElementById('achievementDebug');
    this.unlockedCount = 0;
    this.currentSection = null;
    this.formSubmitted = false;
    
    this.init();
  }
  
  init() {
    this.updateTracker();
    this.observeSections();
    this.setupDebugPanel();
    this.setupKeyboardShortcut();
    this.setupTrackerHover();
  }
  
  setupKeyboardShortcut() {
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'a' && !e.target.matches('input, textarea, select')) {
        e.preventDefault();
        this.toggleDebugPanel();
      }
    });
  }
  
  setupTrackerHover() {
    // Show tooltip with unlocked achievements on hover
    const tooltip = document.createElement('div');
    tooltip.className = 'achievement-tracker-tooltip';
    tooltip.style.cssText = `
      position: absolute;
      top: calc(100% + 10px);
      left: 0;
      background: rgba(26, 26, 36, 0.98);
      backdrop-filter: blur(20px);
      border: 1px solid var(--neon-purple);
      border-radius: 8px;
      padding: 12px;
      min-width: 200px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      z-index: 10000;
      box-shadow: 0 10px 40px var(--glow-purple);
    `;
    this.tracker.style.position = 'relative';
    this.tracker.appendChild(tooltip);
    
    this.tracker.addEventListener('mouseenter', () => {
      this.updateTooltip(tooltip);
      tooltip.style.opacity = '1';
    });
    
    this.tracker.addEventListener('mouseleave', () => {
      tooltip.style.opacity = '0';
    });
  }
  
  updateTooltip(tooltip) {
    const unlockedAchievements = Object.values(this.achievements).filter(a => a.unlocked);
    
    if (unlockedAchievements.length === 0) {
      tooltip.innerHTML = '<p style="color: var(--text-secondary); margin: 0; font-size: 0.875rem;">No achievements unlocked yet</p>';
      return;
    }
    
    const html = unlockedAchievements.map(a => `
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 1.25rem;">${a.icon}</span>
        <div>
          <div style="color: var(--neon-cyan); font-weight: 600; font-size: 0.875rem;">${a.name}</div>
          <div style="color: var(--text-secondary); font-size: 0.75rem;">${a.description}</div>
        </div>
      </div>
    `).join('');
    
    tooltip.innerHTML = html;
  }
  
  observeSections() {
    const sectionMap = {
      'hero': 'first_look',
      'studio': 'studio_explorer',
      'tournament': 'tournament_hype',
      'teams': 'team_scout',
      'register': 'ready_compete'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const sectionId = entry.target.id;
        
        // Update current section for debug panel
        if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
          this.currentSection = sectionId;
          this.updateDebugPanel();
        }
        
        // Unlock achievement when section is 30% visible (more lenient)
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          const achievementId = sectionMap[sectionId];
          if (achievementId) {
            console.log(`[Achievement] Unlocking ${achievementId} for section ${sectionId}`);
            this.unlock(achievementId);
          }
        }
      });
    }, { threshold: [0.2, 0.3, 0.5, 0.7] });
    
    Object.keys(sectionMap).forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        observer.observe(section);
        console.log(`[Achievement] Observing section: ${sectionId}`);
      }
    });
  }
  
  unlock(achievementId) {
    const achievement = this.achievements[achievementId];
    
    if (!achievement || achievement.unlocked) {
      console.log(`[Achievement] ${achievementId} already unlocked or not found`);
      return;
    }
    
    console.log(`[Achievement] Unlocking ${achievementId}: ${achievement.name}`);
    
    achievement.unlocked = true;
    achievement.unlockTime = new Date().toLocaleTimeString();
    this.unlockedCount++;
    
    this.showToast(achievement);
    this.updateTracker();
    this.updateDebugPanel();
    
    // Check for milestone celebrations
    this.checkMilestones();
    
    // Audio removed - not supported in sandbox
    
    // Particle burst
    this.createAchievementParticles();
    
    console.log(`[Achievement] Total unlocked: ${this.unlockedCount}/6`);
  }
  
  showToast(achievement) {
    const icon = this.toast.querySelector('.achievement-toast-icon');
    const desc = this.toast.querySelector('.achievement-toast-desc');
    
    icon.textContent = achievement.icon;
    desc.textContent = achievement.name;
    
    this.toast.classList.add('show');
    
    setTimeout(() => {
      this.toast.classList.remove('show');
    }, 3000);
  }
  
  updateTracker() {
    const countElement = this.tracker.querySelector('.achievement-count');
    const totalAchievements = Object.keys(this.achievements).length;
    countElement.textContent = `${this.unlockedCount}/${totalAchievements}`;
    
    // Animate tracker on update
    this.tracker.style.transform = 'scale(1.15)';
    setTimeout(() => {
      this.tracker.style.transform = '';
    }, 300);
    
    // Update progress bar color based on completion
    const progressPercent = (this.unlockedCount / totalAchievements) * 100;
    if (progressPercent >= 100) {
      this.tracker.style.borderColor = '#fbbf24';
      this.tracker.style.boxShadow = '0 5px 25px rgba(251, 191, 36, 0.6)';
    }
  }
  
  checkMilestones() {
    const total = Object.keys(this.achievements).length;
    
    // Half-way milestone (3/6)
    if (this.unlockedCount === Math.floor(total / 2)) {
      this.showMilestoneToast('Half-way there!', '🎯');
    }
    
    // All achievements unlocked (6/6)
    if (this.unlockedCount === total) {
      this.showMilestoneToast('ALL ACHIEVEMENTS UNLOCKED!', '🎊');
      
      // Trigger confetti celebration
      if (window.confettiSystem) {
        setTimeout(() => {
          confettiSystem.celebrate();
        }, 1000);
      }
    }
  }
  
  showMilestoneToast(message, icon) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 200px;
      left: 50%;
      transform: translateX(-50%) translateY(-50px);
      background: rgba(26, 26, 36, 0.98);
      backdrop-filter: blur(20px);
      border: 2px solid #fbbf24;
      border-radius: 12px;
      padding: 20px 30px;
      z-index: 10001;
      box-shadow: 0 20px 80px rgba(251, 191, 36, 0.6);
      display: flex;
      align-items: center;
      gap: 15px;
      opacity: 0;
      transition: all 0.5s ease;
    `;
    
    toast.innerHTML = `
      <div style="font-size: 3rem; animation: bounce 0.5s ease infinite alternate;">${icon}</div>
      <div style="color: #fbbf24; font-family: var(--font-display); font-size: 1.5rem; font-weight: 900; text-transform: uppercase;">${message}</div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 100);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(-50px)';
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  }
  
  createAchievementParticles() {
    const trackerRect = this.tracker.getBoundingClientRect();
    const centerX = trackerRect.left + trackerRect.width / 2;
    const centerY = trackerRect.top + trackerRect.height / 2;
    
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.left = centerX + 'px';
      particle.style.top = centerY + 'px';
      particle.style.width = '8px';
      particle.style.height = '8px';
      particle.style.borderRadius = '50%';
      particle.style.background = '#fbbf24';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '10000';
      particle.style.boxShadow = '0 0 10px #fbbf24';
      
      const angle = (Math.PI * 2 * i) / 15;
      const distance = 60 + Math.random() * 40;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      
      document.body.appendChild(particle);
      
      particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
      ], {
        duration: 800,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      }).onfinish = () => particle.remove();
    }
  }
  
  unlockCompetitor() {
    console.log('[Achievement] Attempting to unlock Competitor achievement');
    this.unlock('competitor');
  }
  
  validateAndUnlockCompetitor(teamName, captainName, email, teamSize, experience) {
    // Comprehensive validation
    if (!teamName || teamName.trim().length === 0) {
      console.log('[Achievement] Competitor unlock failed: Missing team name');
      return false;
    }
    
    if (!captainName || captainName.trim().length === 0) {
      console.log('[Achievement] Competitor unlock failed: Missing captain name');
      return false;
    }
    
    if (!email || email.trim().length === 0) {
      console.log('[Achievement] Competitor unlock failed: Missing email');
      return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('[Achievement] Competitor unlock failed: Invalid email format');
      return false;
    }
    
    if (!teamSize || teamSize === '') {
      console.log('[Achievement] Competitor unlock failed: Missing team size');
      return false;
    }
    
    if (!experience || experience === '') {
      console.log('[Achievement] Competitor unlock failed: Missing experience level');
      return false;
    }
    
    // All validations passed - unlock achievement
    console.log('[Achievement] All validations passed, unlocking Competitor');
    this.formSubmitted = true;
    this.updateDebugPanel();
    this.unlock('competitor');
    return true;
  }
  
  setupDebugPanel() {
    const closeBtn = document.getElementById('debugClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.hideDebugPanel());
    }
    
    // Reset button
    const resetBtn = document.getElementById('debugResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.resetAllAchievements());
    }
    
    // Unlock all button (for testing)
    const unlockAllBtn = document.getElementById('debugUnlockAllBtn');
    if (unlockAllBtn) {
      unlockAllBtn.addEventListener('click', () => this.unlockAllAchievements());
    }
    
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.debugPanel.classList.contains('active')) {
        this.hideDebugPanel();
      }
    });
    
    // Close on background click
    this.debugPanel.addEventListener('click', (e) => {
      if (e.target === this.debugPanel) {
        this.hideDebugPanel();
      }
    });
    
    // Update scroll position in debug panel
    window.addEventListener('scroll', () => {
      if (this.debugPanel.classList.contains('active')) {
        this.updateScrollInfo();
      }
    });
    
    this.updateDebugPanel();
  }
  
  toggleDebugPanel() {
    if (this.debugPanel.classList.contains('active')) {
      this.hideDebugPanel();
    } else {
      this.showDebugPanel();
    }
  }
  
  showDebugPanel() {
    this.debugPanel.classList.add('active');
    this.updateDebugPanel();
  }
  
  hideDebugPanel() {
    this.debugPanel.classList.remove('active');
  }
  
  resetAllAchievements() {
    console.log('[Achievement] Resetting all achievements');
    
    Object.values(this.achievements).forEach(achievement => {
      achievement.unlocked = false;
      achievement.unlockTime = null;
    });
    
    this.unlockedCount = 0;
    this.formSubmitted = false;
    this.updateTracker();
    this.updateDebugPanel();
    
    // Show confirmation
    this.showMilestoneToast('Achievements Reset', '🔄');
  }
  
  unlockAllAchievements() {
    console.log('[Achievement] Unlocking all achievements for testing');
    
    Object.keys(this.achievements).forEach(achievementId => {
      if (!this.achievements[achievementId].unlocked) {
        this.unlock(achievementId);
      }
    });
  }
  
  updateScrollInfo() {
    const debugScroll = document.getElementById('debugScroll');
    if (debugScroll) {
      debugScroll.textContent = Math.round(window.pageYOffset) + 'px';
    }
  }
  
  updateDebugPanel() {
    const achievementList = document.getElementById('achievementList');
    const debugUnlocked = document.getElementById('debugUnlocked');
    const debugSection = document.getElementById('debugSection');
    const debugForm = document.getElementById('debugForm');
    
    if (!achievementList) return;
    
    // Update achievement list with more detail
    achievementList.innerHTML = Object.values(this.achievements).map((achievement, index) => `
      <div class="debug-achievement-item ${achievement.unlocked ? 'unlocked' : ''}">
        <div class="debug-achievement-info">
          <span class="debug-achievement-icon">${achievement.icon}</span>
          <div style="flex: 1;">
            <div class="debug-achievement-name">${index + 1}. ${achievement.name}</div>
            <div class="debug-achievement-desc">${achievement.description}</div>
            ${achievement.unlockTime ? `<div style="color: var(--neon-cyan); font-size: 0.75rem; margin-top: 4px;">✓ Unlocked at ${achievement.unlockTime}</div>` : '<div style="color: var(--text-secondary); font-size: 0.75rem; margin-top: 4px;">✗ Not unlocked yet</div>'}
          </div>
        </div>
        <span class="debug-achievement-status ${achievement.unlocked ? 'unlocked' : 'locked'}">
          ${achievement.unlocked ? '✓ Unlocked' : '✗ Locked'}
        </span>
      </div>
    `).join('');
    
    // Update info
    if (debugUnlocked) {
      const total = Object.keys(this.achievements).length;
      debugUnlocked.textContent = `${this.unlockedCount}/${total}`;
      if (this.unlockedCount === total) {
        debugUnlocked.style.color = 'var(--neon-cyan)';
        debugUnlocked.style.fontWeight = '700';
      }
    }
    
    if (debugSection) {
      debugSection.textContent = this.currentSection ? this.currentSection.toUpperCase() : 'None';
    }
    
    if (debugForm) {
      debugForm.textContent = this.formSubmitted ? 'Yes ✓' : 'No ✗';
      debugForm.style.color = this.formSubmitted ? 'var(--neon-cyan)' : 'var(--text-secondary)';
    }
    
    // Update scroll info
    this.updateScrollInfo();
  }
}

// Initialize achievement system
const achievementSystem = new AchievementSystem();

// Make it globally accessible
window.achievementSystem = achievementSystem;