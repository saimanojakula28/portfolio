/* =============================================
   LOADER
============================================= */
const lbar   = document.getElementById('lbar');
const lpct   = document.getElementById('lpct');
const loader = document.getElementById('loader');
let p = 0;

const loaderInterval = setInterval(() => {
  p += Math.random() * 15;
  if (p >= 100) {
    p = 100;
    clearInterval(loaderInterval);
    setTimeout(() => loader.classList.add('done'), 400);
  }
  lbar.style.width    = p + '%';
  lpct.textContent    = Math.floor(p) + '%';
}, 80);

/* =============================================
   CUSTOM CURSOR
============================================= */
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

// Smooth lagging ring
(function cursorLoop() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(cursorLoop);
})();

// Scale ring on interactive elements
document.querySelectorAll('a, .btn, .project-card, .sk-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.transform   = 'translate(-50%, -50%) scale(1.6)';
    ring.style.borderColor = 'var(--c2)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.transform   = 'translate(-50%, -50%) scale(1)';
    ring.style.borderColor = 'rgba(0, 245, 255, 0.5)';
  });
});

/* =============================================
   SCROLL PROGRESS BAR
============================================= */
window.addEventListener('scroll', () => {
  const scrolled = document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = (scrolled / maxScroll * 100) + '%';
});

/* =============================================
   PARTICLE CANVAS
============================================= */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H;
    this.size  = Math.random() * 1.4 + 0.3;
    this.vx    = (Math.random() - 0.5) * 0.35;
    this.vy    = (Math.random() - 0.5) * 0.35;
    this.alpha = Math.random() * 0.45 + 0.08;
    this.col   = Math.random() > 0.5 ? '0,245,255' : '255,45,120';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.col},${this.alpha})`;
    ctx.fill();
  }
}

const particles = [];
for (let i = 0; i < 140; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 115) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${(1 - d / 115) * 0.07})`;
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    }
  }
}

(function animateCanvas() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateCanvas);
})();

/* =============================================
   TYPEWRITER
============================================= */
const roles = ['DATA ANALYST', 'ML ENGINEER', 'AI APP DEVELOPER', 'WEB DEVELOPER'];
let roleIndex = 0, charIndex = 0, deleting = false;
const twEl = document.getElementById('tw');

function typeWriter() {
  const word = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    twEl.innerHTML = word.slice(0, charIndex) + '<span class="twc"></span>';
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    charIndex--;
    twEl.innerHTML = word.slice(0, charIndex) + '<span class="twc"></span>';
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, deleting ? 45 : 88);
}

setTimeout(typeWriter, 1500);

/* =============================================
   SCROLL REVEAL (IntersectionObserver)
============================================= */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .stagger')
        .forEach(el => revealObserver.observe(el));

/* =============================================
   3D TILT on Project Cards
============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-10px) rotateY(${x * 14}deg) rotateX(${-y * 9}deg)`;
    card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width  * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - rect.top)  / rect.height * 100) + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* =============================================
   MAGNETIC BUTTONS
============================================= */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width  / 2) * 0.22;
    const y = (e.clientY - rect.top  - rect.height / 2) * 0.22;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* =============================================
   COUNT-UP ANIMATION on Stats
============================================= */
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        let current = 0;
        const target = +el.dataset.count;
        const step   = Math.ceil(target / 35);
        const timer  = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current;
        }, 40);
      });
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stats').forEach(g => countObserver.observe(g));

/* =============================================
   TEXT SCRAMBLE on Skill Cards
============================================= */
const scrambleChars = 'アイウエオ0123456789ABCDEF#@!?';

function scramble(el) {
  const original = el.textContent;
  let frame = 0;
  const total = 14;
  const interval = setInterval(() => {
    el.textContent = original
      .split('')
      .map((char, idx) =>
        frame / total > idx / original.length
          ? char
          : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
      )
      .join('');
    if (++frame > total) {
      el.textContent = original;
      clearInterval(interval);
    }
  }, 28);
}

document.querySelectorAll('.sk-card').forEach(card => {
  card.addEventListener('mouseenter', () => scramble(card.querySelector('h3')));
});

/* =============================================
   ACTIVE NAV LINK on Scroll
============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--c1)' : '';
  });
});