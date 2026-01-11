 // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Text change function
        function changeText() {
            const aboutText = document.getElementById('aboutText');
            const heroDescription = document.getElementById('heroDescription');
            
            aboutText.textContent = "I have extensive experience building responsive and interactive web applications using modern technologies like React, Node.js, Django, and various databases. My expertise spans both frontend and backend development, allowing me to create complete solutions from concept to deployment.";
            aboutText.classList.add('text-change');
            
            heroDescription.textContent = "Full Stack Developer with expertise in Python, JavaScript, React, Node.js, and Django. Experienced in building scalable web applications with a focus on performance, security, and user experience. Proficient in both frontend and backend technologies.";
            heroDescription.classList.add('text-change');
            
            // Remove animation class after animation completes
            setTimeout(() => {
                aboutText.classList.remove('text-change');
                heroDescription.classList.remove('text-change');
            }, 500);
        }
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Animate skill progress bars on scroll
        function animateSkillsOnScroll() {
            const skillItems = document.querySelectorAll('.skill-item');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const skillItem = entry.target;
                        const progress = skillItem.getAttribute('data-progress');
                        const progressBar = skillItem.querySelector('.skill-progress');
                        
                        skillItem.classList.add('visible');
                        progressBar.style.width = `${progress}%`;
                        
                        // Unobserve after animation
                        observer.unobserve(skillItem);
                    }
                });
            }, { threshold: 0.3 });
            
            skillItems.forEach(item => {
                observer.observe(item);
            });
        }
        
        // Initialize animations when page loads
        document.addEventListener('DOMContentLoaded', () => {
            animateSkillsOnScroll();
        });