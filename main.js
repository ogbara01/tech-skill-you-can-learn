// Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(0, 0, 0, 0.9)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.1)';
            }
        });

        // Counter animation for stats
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target.querySelector('.stat-number');
                    const target = counter.textContent;
                    const isPercentage = target.includes('%');
                    const isSalary = target.includes('$');
                    const isLarge = target.includes('M+');
                    
                    let numericTarget = parseInt(target.replace(/[^\d]/g, ''));
                    let current = 0;
                    const increment = numericTarget / 50;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= numericTarget) {
                            current = numericTarget;
                            clearInterval(timer);
                        }
                        
                        if (isPercentage) {
                            counter.textContent = Math.floor(current) + '%';
                        } else if (isSalary) {
                            counter.textContent = '$' + Math.floor(current) + 'K';
                        } else if (isLarge) {
                            counter.textContent = Math.floor(current / 1000) + 'M+';
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, 30);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.stat-item').forEach(stat => {
            observer.observe(stat);
        });

        // Add parallax effect to floating elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.floating-element');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
        });