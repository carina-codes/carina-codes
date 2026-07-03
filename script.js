// Interactive Scripts for Carina's Landing Page

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initCursorGlow();
  initTiltCard();
  initTerminalSimulator();
  initDynamicProgress();
});

/* -----------------------------------------
   1. Canvas Particle Network (Starfield)
   ----------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  let particles = [];
  const particleCount = Math.min(60, Math.floor((width * height) / 18000));
  const connectionDistance = 110;
  
  const mouse = {
    x: null,
    y: null,
    radius: 150
  };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      // Speed adjustments
      this.x += this.vx;
      this.y += this.vy;

      // Bounce on edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactive repelling
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139, 92, 246, ${this.alpha})`; // violet color
      ctx.fill();
    }
  }

  // Populate particles
  function setupParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; // cyan connect line
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(animate);
  }

  // Handle Resize
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    setupParticles();
  });

  // Track Mouse movement for particles attraction/repel
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  setupParticles();
  animate();
}

/* -----------------------------------------
   2. Cursor Glow Follower (Radial Background)
   ----------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;
  
  // Damping factor for smooth interpolation
  const ease = 0.08;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function updatePosition() {
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    
    requestAnimationFrame(updatePosition);
  }
  
  updatePosition();
}

/* -----------------------------------------
   3. 3D Tilt Card Effect
   ----------------------------------------- */
function initTiltCard() {
  const card = document.getElementById('tilt-card');
  if (!card) return;

  const tiltLimit = 15; // Max angle in degrees

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    
    // Relative coordinates inside the card (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Calculate rotation angles
    const rotateY = x * tiltLimit * 2;
    const rotateX = -y * tiltLimit * 2; // Inverted Y-axis
    
    // Apply styling transformation
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  card.addEventListener('mouseleave', () => {
    // Reset to flat
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
  });
}

/* -----------------------------------------
   4. Simulated Developer Terminal Typewriter
   ----------------------------------------- */
function initTerminalSimulator() {
  const outputEl = document.getElementById('terminal-output');
  if (!outputEl) return;

  const logs = [
    'npm run build:cool-shit',
    'fetching inspiration.json...',
    'bundling dreams and creativity...',
    'transpiling future features...',
    'injecting awesomeness into css...',
    'compiling modern_design.wasm...',
    'checking vibe index... 100% OK',
    'status: ready for deployment',
    'carina_codes --active'
  ];

  let logIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';
  
  function type() {
    const fullText = logs[logIndex];
    
    if (isDeleting) {
      currentText = fullText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentText = fullText.substring(0, charIndex + 1);
      charIndex++;
    }

    outputEl.textContent = currentText;

    let typingSpeed = isDeleting ? 25 : 65;

    // Command lines might type a bit slower for realistic terminal feel
    if (!isDeleting && fullText.startsWith('npm')) {
      typingSpeed = 85;
    }

    if (!isDeleting && charIndex === fullText.length) {
      // Pause at full text
      typingSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      logIndex = (logIndex + 1) % logs.length;
      // Pause before typing next line
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Initial call
  setTimeout(type, 1000);
}

/* -----------------------------------------
   5. Dynamic Progress Bar Animation
   ----------------------------------------- */
function initDynamicProgress() {
  const progressBar = document.getElementById('progress-bar-fill');
  const percentVal = document.getElementById('percent-val');
  if (!progressBar || !percentVal) return;

  // Pulse value or slowly rise over time to make it feel "active"
  let progress = 87;
  
  setInterval(() => {
    // Random fluctuations representing active compiling progress
    const change = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 2));
    progress += change;
    
    // Bound progress between 85% and 98% (never reaches 100% while under construction!)
    if (progress < 85) progress = 85;
    if (progress > 98) progress = 98;
    
    progressBar.style.width = `${progress}%`;
    percentVal.textContent = `${progress}%`;
  }, 3500);
}
