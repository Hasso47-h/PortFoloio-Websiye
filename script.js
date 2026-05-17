/**
 * HASSAN KHAN PORTFOLIO - VANILLA JS
 * No external libraries used.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. CUSTOM CURSOR & MOUSE SPOTLIGHT
    // ==========================================================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const spotlight = document.querySelector('.mouse-spotlight');
    
    // Only init if not on a touch device
    if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Cursor
            if (cursorDot) {
                cursorDot.style.left = `${posX}px`;
                cursorDot.style.top = `${posY}px`;
            }
            
            if (cursorOutline) {
                // Slight delay for smooth trailing effect using setTimeout
                setTimeout(() => {
                    cursorOutline.style.left = `${posX}px`;
                    cursorOutline.style.top = `${posY}px`;
                }, 50);
            }
            
            // Spotlight effect
            if (spotlight) {
                spotlight.style.left = `${posX}px`;
                spotlight.style.top = `${posY}px`;
                spotlight.style.opacity = '1';
            }
        });
        
        // Hide spotlight when mouse leaves window
        document.addEventListener('mouseleave', () => {
            if (spotlight) spotlight.style.opacity = '0';
        });
        
        // Cursor Hover Effects
        const interactables = document.querySelectorAll('a, button, .glass-card, input, textarea');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                if(cursorOutline) {
                    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                    cursorOutline.style.backgroundColor = 'rgba(188, 19, 254, 0.1)';
                    cursorOutline.style.borderColor = 'var(--neon-purple)';
                }
                if(cursorDot) cursorDot.style.backgroundColor = 'var(--neon-purple)';
            });
            el.addEventListener('mouseleave', () => {
                if(cursorOutline) {
                    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                    cursorOutline.style.backgroundColor = 'transparent';
                    cursorOutline.style.borderColor = 'rgba(0, 243, 255, 0.5)';
                }
                if(cursorDot) cursorDot.style.backgroundColor = 'var(--neon-blue)';
            });
        });
    }

    // ==========================================================================
    // 2. THEME TOGGLE (DARK/LIGHT MODE)
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', newTheme);
            
            // Update Icon
            const icon = themeToggle.querySelector('i');
            if (newTheme === 'light') {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }

    // ==========================================================================
    // 3. NAVBAR SCROLL EFFECT & MOBILE MENU
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileBtn.querySelector('i').classList.remove('fa-times');
                mobileBtn.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // ==========================================================================
    // 4. TYPING EFFECT
    // ==========================================================================
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const words = ['Web Designer', 'Game Crafter', 'Digital Creator', 'UI/UX Enthusiast'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typingSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === currentWord.length) {
                typingSpeed = 2000; // Pause at end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 500; // Pause before typing next word
            }
            
            setTimeout(type, typingSpeed);
        }
        
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // 5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.fade-up');
    const skillBars = document.querySelectorAll('.progress-bar');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's a skills column containing progress bars, animate them
                if (entry.target.querySelector('.progress-bar')) {
                    const bars = entry.target.querySelectorAll('.progress-bar');
                    bars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        setTimeout(() => {
                            bar.style.width = targetWidth;
                        }, 300); // slight delay
                    });
                }
                
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================================================
    // 6. VANILLA HTML CANVAS PARTICLES BACKGROUND
    // ==========================================================================
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        const colors = ['#00f3ff', '#bc13fe', '#0ff0fc'];
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.opacity;
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }
        
        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.width * canvas.height) / 15000;
            if (numberOfParticles > 100) numberOfParticles = 100; // Cap particles
            
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }
        
        initParticles();
        animateParticles();
    }
    
    // ==========================================================================
    // 7. CONTACT FORM SUBMIT PREVENT DEFAULT
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.querySelector('span').textContent;
            
            btn.querySelector('span').textContent = 'Message Sent!';
            btn.style.backgroundColor = 'var(--neon-purple)';
            btn.style.borderColor = 'var(--neon-purple)';
            
            setTimeout(() => {
                btn.querySelector('span').textContent = originalText;
                btn.style.backgroundColor = 'var(--neon-blue)';
                btn.style.borderColor = 'var(--neon-blue)';
                contactForm.reset();
            }, 3000);
        });
    }
});
