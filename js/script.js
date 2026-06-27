/**
 * Freedom Trucking LLC - Custom Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select Elements
    const header = document.querySelector('.header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    const scrollToTop = document.getElementById('scroll-to-top');

    // 1. Sticky Navigation & Scroll to Top Visibility
    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Scroll to Top Button
        if (window.scrollY > 500) {
            scrollToTop.classList.add('show');
        } else {
            scrollToTop.classList.remove('show');
        }

        // Active Link on Scroll
        highlightNavLink();
    });

    // 2. Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        mobileMenuToggle.querySelector('i').classList.toggle('fa-bars');
        mobileMenuToggle.querySelector('i').classList.toggle('fa-times');
    });

    // 3. Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');

            // Only handle internal links
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Close mobile menu if open
                    navLinksContainer.classList.remove('active');
                    mobileMenuToggle.querySelector('i').classList.add('fa-bars');
                    mobileMenuToggle.querySelector('i').classList.remove('fa-times');

                    const offset = 70; // Header height
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. Scroll to Top Functionality
    scrollToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 5. Highlight Active Nav Link on Scroll
    function highlightNavLink() {
        let scrollPosition = window.scrollY + 100;

        document.querySelectorAll('section[id]').forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollPosition > sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                const link = document.querySelector('.nav-links a[href*=' + sectionId + ']');
                if (link) {
                    navLinks.forEach(nl => nl.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    // 6. Intersection Observer for Scroll Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // If it's a stat section, trigger counter
                if (entry.target.classList.contains('stats')) {
                    startCounters();
                }
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 7. Animated Counters
    const counters = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    // Handle decimals for 99.8%
                    if (target % 1 !== 0) {
                        counter.innerText = (count + increment).toFixed(1);
                    } else {
                        counter.innerText = Math.ceil(count + increment);
                    }
                    setTimeout(updateCount, 16);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    }

    // Explicitly observe stats section to trigger counters
    const statsSection = document.querySelector('.stats');
    if (statsSection) revealObserver.observe(statsSection);

    // 8. Form Validation & Submission
    const quoteForm = document.getElementById('request-quote-form');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check (HTML5 'required' handles most)
            const inputs = quoteForm.querySelectorAll('input[required], select[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '#e1e1e1';
                }
            });

            if (isValid) {
                const submitBtn = quoteForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;

                // Visual feedback
                submitBtn.disabled = true;
                submitBtn.innerText = 'Sending Request...';

                // Simulate API Call
                setTimeout(() => {
                    alert('Thank you! Your quote request has been sent successfully. Our team will contact you within 24 hours.');
                    quoteForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }, 1500);
            }
        });
    }
});
