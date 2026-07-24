/* ============================================
    TABLE OF CONTENTS
    1. DOM Content Loaded
    2. Loader
    3. Custom Cursor
    4. Scroll Progress Bar
    5. Particles Background
    6. Navigation
    7. Theme Toggle
    8. Typing Animation
    9. Scroll Reveal (Intersection Observer)
    10. Skill Bars Animation
    11. Animated Counters (Stats)
    12. Contact Form
    13. Back to Top Button
    14. Smooth Link Scrolling
    15. Active Nav Link on Scroll
============================================ */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // 1. LOADER
    // ============================================
    const loader = document.getElementById('loader');
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 800);
    });

    // Fallback: hide loader after 3 seconds even if load event already fired
    setTimeout(function() {
        if (!loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
        }
    }, 3000);

    // ============================================
    // 2. CUSTOM CURSOR
    // ============================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline && window.innerWidth > 992) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });

        // Smooth outline following
        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX - 20 + 'px';
            cursorOutline.style.top = outlineY - 20 + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .btn, .social-link, .project-card, .skill-tag');
        interactiveElements.forEach(function(el) {
            el.addEventListener('mouseenter', function() {
                cursorOutline.classList.add('active');
            });
            el.addEventListener('mouseleave', function() {
                cursorOutline.classList.remove('active');
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', function() {
            cursorDot.classList.add('hidden');
            cursorOutline.classList.add('hidden');
        });

        document.addEventListener('mouseenter', function() {
            cursorDot.classList.remove('hidden');
            cursorOutline.classList.remove('hidden');
        });
    }

    // ============================================
    // 3. SCROLL PROGRESS BAR
    // ============================================
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) {
        window.addEventListener('scroll', function() {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // ============================================
    // 4. PARTICLES BACKGROUND
    // ============================================
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let particleCount;
        let mouseXPos = 0;
        let mouseYPos = 0;
        let animationId;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function getParticleCount() {
            const width = window.innerWidth;
            if (width < 768) return 30;
            if (width < 992) return 50;
            return 80;
        }

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.hue = Math.random() > 0.5 ? 260 : 190; // Purple or Cyan
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Mouse interaction
                const dx = mouseXPos - this.x;
                const dy = mouseYPos - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const force = (120 - dist) / 120;
                    this.x -= dx * force * 0.02;
                    this.y -= dy * force * 0.02;
                }

                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                const color = this.hue === 260 ? '139, 92, 246' : '6, 182, 212';
                ctx.fillStyle = 'rgba(' + color + ', ' + this.opacity + ')';
                ctx.fill();
            }
        }

        function initParticles() {
            particleCount = getParticleCount();
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const opacity = (150 - dist) / 150 * 0.15;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = 'rgba(139, 92, 246, ' + opacity + ')';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(function(particle) {
                particle.update();
                particle.draw();
            });
            connectParticles();
            animationId = requestAnimationFrame(animateParticles);
        }

        // Track mouse for particle interaction
        document.addEventListener('mousemove', function(e) {
            mouseXPos = e.clientX;
            mouseYPos = e.clientY;
        });

        // Handle resize
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                resizeCanvas();
                initParticles();
            }, 250);
        });

        resizeCanvas();
        initParticles();
        animateParticles();
    }

    // ============================================
    // 5. NAVIGATION
    // ============================================
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect on header
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // Hamburger menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }

    // Close menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // ============================================
    // 6. THEME TOGGLE
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeIcon) {
            themeIcon.className = 'fas fa-sun';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                if (themeIcon) {
                    themeIcon.className = 'fas fa-moon';
                }
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                if (themeIcon) {
                    themeIcon.className = 'fas fa-sun';
                }
            }
        });
    }

    // ============================================
    // 7. TYPING ANIMATION
    // ============================================
    const typingElement = document.getElementById('typingText');
    if (typingElement) {
        const roles = [
            'B.Tech CSE (AI & Data Science) Student',
            'Python Developer',
            'AI/ML Enthusiast',
            'Web Developer',
            'Problem Solver'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 80;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (!isDeleting) {
                // Typing
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 80;

                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    typingSpeed = 1500; // Pause before deleting
                }
            } else {
                // Deleting
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 40;

                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    typingSpeed = 400; // Pause before next role
                }
            }

            setTimeout(typeEffect, typingSpeed);
        }

        typeEffect();
    }

    // ============================================
    // 8. SCROLL REVEAL (Intersection Observer)
    // ============================================
    const revealElements = document.querySelectorAll('[data-reveal]');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    // Add staggered delay for children
                    const delay = entry.target.dataset.revealDelay || 0;
                    setTimeout(function() {
                        entry.target.classList.add('visible');
                    }, delay * 100);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(function(el) {
            revealObserver.observe(el);
        });
    }

    // ============================================
    // 9. SKILL BARS ANIMATION
    // ============================================
    const skillBars = document.querySelectorAll('.skill-progress');

    if (skillBars.length > 0) {
        const skillObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const progress = bar.getAttribute('data-progress');
                    setTimeout(function() {
                        bar.style.width = progress + '%';
                    }, 200);
                    skillObserver.unobserve(bar);
                }
            });
        }, {
            threshold: 0.3
        });

        skillBars.forEach(function(bar) {
            skillObserver.observe(bar);
        });
    }

    // ============================================
    // 10. ANIMATED COUNTERS (Stats)
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length > 0) {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const targetValue = parseInt(target.getAttribute('data-count'));
                    animateCounter(target, targetValue);
                    counterObserver.unobserve(target);
                }
            });
        }, {
            threshold: 0.5
        });

        statNumbers.forEach(function(num) {
            counterObserver.observe(num);
        });

        function animateCounter(element, target) {
            let current = 0;
            const increment = Math.ceil(target / 60);
            const duration = 1500;
            const stepTime = Math.floor(duration / target);

            function updateCounter() {
                current += increment;
                if (current >= target) {
                    element.textContent = target + '+';
                    return;
                }
                element.textContent = current + '+';
                setTimeout(updateCounter, stepTime);
            }

            updateCounter();
        }
    }

    // ============================================
    // 11. CONTACT FORM
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        const formSuccess = document.getElementById('formSuccess');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        // Real-time validation
        nameInput.addEventListener('blur', function() {
            validateField(nameInput, nameError, 'Name is required');
        });

        emailInput.addEventListener('blur', function() {
            validateEmail(emailInput, emailError);
        });

        subjectInput.addEventListener('blur', function() {
            validateField(subjectInput, subjectError, 'Subject is required');
        });

        messageInput.addEventListener('blur', function() {
            validateField(messageInput, messageError, 'Message is required');
        });

        function validateField(input, errorEl, errorMsg) {
            if (!input.value.trim()) {
                input.classList.add('error');
                errorEl.textContent = errorMsg;
                errorEl.classList.add('visible');
                return false;
            } else {
                input.classList.remove('error');
                errorEl.textContent = '';
                errorEl.classList.remove('visible');
                return true;
            }
        }

        function validateEmail(input, errorEl) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!input.value.trim()) {
                input.classList.add('error');
                errorEl.textContent = 'Email is required';
                errorEl.classList.add('visible');
                return false;
            } else if (!emailRegex.test(input.value.trim())) {
                input.classList.add('error');
                errorEl.textContent = 'Please enter a valid email';
                errorEl.classList.add('visible');
                return false;
            } else {
                input.classList.remove('error');
                errorEl.textContent = '';
                errorEl.classList.remove('visible');
                return true;
            }
        }

        // Form submit
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isNameValid = validateField(nameInput, nameError, 'Name is required');
            const isEmailValid = validateEmail(emailInput, emailError);
            const isSubjectValid = validateField(subjectInput, subjectError, 'Subject is required');
            const isMessageValid = validateField(messageInput, messageError, 'Message is required');

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Show loading state
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Simulate sending
                setTimeout(function() {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    // Show success
                    formSuccess.classList.add('visible');
                    contactForm.reset();
                    
                    // Hide success after 5 seconds
                    setTimeout(function() {
                        formSuccess.classList.remove('visible');
                    }, 5000);
                }, 1500);
            }
        });
    }

    // ============================================
    // 12. BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // 13. SMOOTH LINK SCROLLING
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // 14. ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    if (sections.length > 0) {
        window.addEventListener('scroll', function() {
            let current = '';
            const scrollY = window.pageYOffset;

            sections.forEach(function(section) {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.offsetHeight;
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // ============================================
    // 15. CONSOLEDEBUG
    // ============================================
    console.log('%c Aamna Haveri - Portfolio ', 'background: #8B5CF6; color: white; font-size: 1.2rem; padding: 8px 16px; border-radius: 4px; font-weight: bold;');
    console.log('%c Built with ❤️ using HTML, CSS & JavaScript ', 'color: #8B5CF6; font-size: 0.9rem;');

}); // End DOMContentLoaded

