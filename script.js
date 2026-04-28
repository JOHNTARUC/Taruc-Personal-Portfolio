// ===================================
// Spider-Man Portfolio - Web-Slinger System
// ===================================

class WebBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.webParticles = [];
        this.webLines = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;
        this.time = 0;
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.targetMouseX = e.clientX;
            this.targetMouseY = e.clientY;
        });
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 20000);
        for (let i = 0; i < particleCount; i++) {
            this.webParticles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.5 + 0.2,
                isWeb: Math.random() > 0.7 // Some particles are red web bits
            });
        }
    }
    
    drawWebParticles() {
        this.webParticles.forEach(p => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            
            if (p.isWeb) {
                this.ctx.fillStyle = `rgba(230, 57, 70, ${p.opacity})`;
                this.ctx.shadowColor = 'rgba(230, 57, 70, 0.8)';
            } else {
                this.ctx.fillStyle = `rgba(255, 215, 0, ${p.opacity * 0.5})`;
                this.ctx.shadowColor = 'rgba(255, 215, 0, 0.6)';
            }
            
            this.ctx.shadowBlur = p.size * 3;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
            
            p.x += p.speedX;
            p.y += p.speedY;
            
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
        });
    }
    
    drawConnections() {
        const connectionDistance = 150;
        
        for (let i = 0; i < this.webParticles.length; i++) {
            for (let j = i + 1; j < this.webParticles.length; j++) {
                const dx = this.webParticles[i].x - this.webParticles[j].x;
                const dy = this.webParticles[i].y - this.webParticles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < connectionDistance) {
                    const opacity = (1 - distance / connectionDistance) * 0.08;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.webParticles[i].x, this.webParticles[i].y);
                    this.ctx.lineTo(this.webParticles[j].x, this.webParticles[j].y);
                    this.ctx.strokeStyle = `rgba(230, 57, 70, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        }
    }
    
    drawMouseWeb() {
        const distToMouse = Math.hypot(this.mouseX - this.canvas.width/2, this.mouseY - this.canvas.height/2);
        const maxDist = Math.min(this.canvas.width, this.canvas.height) * 0.4;
        
        if (distToMouse < maxDist) {
            const opacity = (1 - distToMouse / maxDist) * 0.1;
            this.ctx.strokeStyle = `rgba(230, 57, 70, ${opacity})`;
            this.ctx.lineWidth = 2;
            
            // Draw web lines from mouse
            for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
                this.ctx.beginPath();
                this.ctx.moveTo(this.mouseX, this.mouseY);
                const lineLength = 100 + Math.sin(this.time * 0.002) * 20;
                this.ctx.lineTo(
                    this.mouseX + Math.cos(angle) * lineLength,
                    this.mouseY + Math.sin(angle) * lineLength
                );
                this.ctx.stroke();
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.1;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.1;
        this.time += 16;
        
        this.drawWebParticles();
        this.drawConnections();
        this.drawMouseWeb();
        
        requestAnimationFrame(() => this.animate());
    }
}

// ===================================
// WEB-SLINGER UI CONTROLLER
// ===================================

class WebSlingerUI {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('.section');
        this.statNumbers = document.querySelectorAll('.stat-number');
        this.skillItems = document.querySelectorAll('.skill-item');
        this.contactForm = document.getElementById('contact-form');
        
        this.init();
    }
    
    init() {
        this.bg = new WebBackground('web-background');
        this.setupNavigation();
        this.setupSmoothScrolling();
        this.setupScrollAnimations();
        this.setupStatsCounter();
        this.setupSkillBars();
        this.setupContactForm();
        this.setupHoverEffects();
        this.activateCurrentSection();
        
        window.addEventListener('scroll', () => this.handleNavbarScroll());
    }
    
    setupNavigation() {
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });
        
        document.addEventListener('click', (e) => {
            if (!this.navMenu.contains(e.target) && !this.hamburger.contains(e.target)) {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            }
        });
    }
    
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navHeight = this.navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    this.navLinks.forEach(link => link.classList.remove('active'));
                    anchor.classList.add('active');
                }
            });
        });
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -20% 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    if (entry.target.id === 'skills') {
                        this.animateSkillBars();
                    }
                    
                    this.updateActiveNavLink(entry.target.id);
                }
            });
        }, observerOptions);
        
        this.sections.forEach(section => observer.observe(section));
    }
    
    updateActiveNavLink(sectionId) {
        this.navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    activateCurrentSection() {
        const scrollPos = window.scrollY + 100;
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                section.classList.add('active');
                this.updateActiveNavLink(section.id);
            }
        });
    }
    
    handleNavbarScroll() {
        if (window.scrollY > 100) {
            this.navbar.style.background = 'rgba(10, 14, 17, 0.98)';
            this.navbar.style.boxShadow = '0 5px 30px rgba(230, 57, 70, 0.3)';
        } else {
            this.navbar.style.background = 'rgba(10, 14, 23, 0.95)';
            this.navbar.style.boxShadow = 'none';
        }
        
        this.activateCurrentSection();
    }
    
    setupStatsCounter() {
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };
            
            updateCounter();
        };
        
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(stat => animateCounter(stat));
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const homeSection = document.getElementById('home');
        if (homeSection) statsObserver.observe(homeSection);
    }
    
    setupSkillBars() {
        this.skillItems.forEach(item => {
            const progressBar = item.querySelector('.skill-progress');
            if (progressBar) {
                progressBar.style.width = '0%';
            }
        });
    }
    
    animateSkillBars() {
        this.skillItems.forEach((item, index) => {
            const level = item.getAttribute('data-level');
            const progressBar = item.querySelector('.skill-progress');
            
            if (progressBar) {
                setTimeout(() => {
                    progressBar.style.width = `${level}%`;
                }, index * 100);
            }
        });
    }
    
    setupContactForm() {
        if (!this.contactForm) return;
        
        this.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = this.contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Sending...';
            submitBtn.style.pointerEvents = 'none';
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #00FF88 0%, #00CC66 100%)';
                this.createWebBurst(submitBtn);
                this.contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.pointerEvents = 'auto';
                }, 3000);
            }, 2000);
        });
    }
    
    createWebBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.width = '5px';
            particle.style.height = '5px';
            particle.style.background = '#00FF88';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 5 + Math.random() * 5;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            let opacity = 1;
            const animate = () => {
                const currentLeft = parseFloat(particle.style.left);
                const currentTop = parseFloat(particle.style.top);
                particle.style.left = currentLeft + vx + 'px';
                particle.style.top = currentTop + vy + 'px';
                opacity -= 0.02;
                particle.style.opacity = opacity;
                particle.style.transform = `scale(${opacity})`;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
    }
    
    setupHoverEffects() {
        document.querySelectorAll('.cta-button, .submit-btn, .project-link').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }
}

// ===================================
// WEB CURSOR
// ===================================

class WebCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'web-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 24px;
            height: 24px;
            border: 2px solid rgba(230, 57, 70, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transition: transform 0.1s ease, width 0.2s ease, height 0.2s ease;
            box-shadow: 0 0 15px rgba(230, 57, 70, 0.5);
        `;
        document.body.appendChild(this.cursor);
        
        this.dot = document.createElement('div');
        this.dot.className = 'web-dot';
        this.dot.style.cssText = `
            position: fixed;
            width: 5px;
            height: 5px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10001;
            box-shadow: 0 0 8px #FFD700;
        `;
        document.body.appendChild(this.dot);
        
        this.trail = [];
        this.maxTrail = 8;
        
        this.init();
    }
    
    init() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX - 12 + 'px';
            this.cursor.style.top = e.clientY - 12 + 'px';
            this.dot.style.left = e.clientX - 2.5 + 'px';
            this.dot.style.top = e.clientY - 2.5 + 'px';
            
            if (this.trail.length < this.maxTrail) {
                this.addTrail(e.clientX, e.clientY);
            }
        });
        
        document.querySelectorAll('a, button, .project-card, .skill-category').forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.width = '50px';
                this.cursor.style.height = '50px';
                this.cursor.style.marginLeft = '-13px';
                this.cursor.style.marginTop = '-13px';
                this.cursor.style.borderColor = '#FFD700';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.style.width = '24px';
                this.cursor.style.height = '24px';
                this.cursor.style.marginLeft = '0';
                this.cursor.style.marginTop = '0';
                this.cursor.style.borderColor = 'rgba(230, 57, 70, 0.8)';
            });
        });
    }
    
    addTrail(x, y) {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: rgba(230, 57, 70, 0.4);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${x - 3}px;
            top: ${y - 3}px;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(dot);
        this.trail.push(dot);
        
        setTimeout(() => {
            dot.style.opacity = '0';
            setTimeout(() => dot.remove(), 300);
        }, 150);
    }
}

// ===================================
// SPIDER TEXT SCRAMBLE
// ===================================

class SpiderTextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!@#$%^&*()_+-=[]{}|;:,.<>?~/';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise(resolve => this.resolve = resolve);
        this.queue = [];
        
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span style="color: #FFD700">${char}</span>`;
            } else {
                output += from;
            }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// ===================================
// INITIALIZE
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    new WebSlingerUI();
    new WebCursor();
    
    const heroTitle = document.querySelector('.web-swing');
    if (heroTitle) {
        const fx = new SpiderTextScramble(heroTitle);
        fx.setText('JOHN ALFONSUS TARUC');
    }
    
    // Add web sound effect simulation (console)
    console.log('%c 🕷️ SPIDER-MODE ACTIVATED ', 'background: #E63946; color: #FFFFFF; font-size: 24px; font-weight: bold; padding: 15px;');
    console.log('%c "With Great Power Comes Great Responsibility" - John Alfonsus Taruc ', 'color: #FFD700; font-style: italic; font-size: 14px;');
});

// ===================================
// PERFORMANCE
// ===================================

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations
}, 16));
