// ==========================================
// ADVANCED CONFETTI & CELEBRATION SYSTEM
// ==========================================

class ConfettiSystem {
  constructor() {
    this.canvas = document.getElementById('confetti');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.celebrating = false;
    
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createConfetti(count = 500) {
    this.particles = [];
    this.celebrating = true;
    
    const colors = ['#a855f7', '#06b6d4', '#fbbf24', '#ec4899', '#10b981', '#3b82f6'];
    
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height - this.canvas.height,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * 5 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        opacity: 1,
        gravity: 0.3
      });
    }
    
    this.animate();
  }
  
  animate() {
    if (!this.celebrating) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let activeParticles = 0;
    
    this.particles.forEach(particle => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.rotation += particle.rotationSpeed;
      particle.vx *= 0.99; // Air resistance
      
      // Fade out
      if (particle.y > this.canvas.height - 100) {
        particle.opacity -= 0.02;
      }
      
      if (particle.opacity <= 0 || particle.y > this.canvas.height + 50) {
        return;
      }
      
      activeParticles++;
      
      // Draw particle
      this.ctx.save();
      this.ctx.translate(particle.x, particle.y);
      this.ctx.rotate((particle.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = particle.opacity;
      this.ctx.fillStyle = particle.color;
      
      if (particle.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
      }
      
      this.ctx.restore();
    });
    
    if (activeParticles > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.celebrating = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
  
  screenShake() {
    document.body.classList.add('shake');
    setTimeout(() => {
      document.body.classList.remove('shake');
    }, 500);
  }
  
  celebrate() {
    // Create confetti
    this.createConfetti(500);
    
    // Screen shake
    this.screenShake();
    
    // Show celebration popup
    const popup = document.getElementById('celebrationPopup');
    popup.classList.add('active');
    
    // Audio removed - not supported in sandbox
    
    // Hide popup after 4 seconds
    setTimeout(() => {
      popup.classList.remove('active');
    }, 4000);
  }
}

// Initialize confetti system
const confettiSystem = new ConfettiSystem();