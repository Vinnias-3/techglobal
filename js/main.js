// TechGlobal - Main JavaScript File

// Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================================
    // 1. HIGHLIGHT ACTIVE MENU ITEM
    // ===========================================
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Loop through links and highlight current page
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // ===========================================
    // 2. SMOOTH SCROLLING FOR ANCHOR LINKS
    // ===========================================
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===========================================
    // 3. MOBILE MENU TOGGLE (for smaller screens)
    // ===========================================
    // Create mobile menu button if it doesn't exist
    if (window.innerWidth <= 768) {
        const navbar = document.querySelector('.navbar .container');
        const navMenu = document.querySelector('.nav-menu');
        
        // Check if button already exists
        if (!document.querySelector('.mobile-menu-btn')) {
            // Create mobile menu button
            const mobileBtn = document.createElement('button');
            mobileBtn.classList.add('mobile-menu-btn');
            mobileBtn.innerHTML = '☰';
            mobileBtn.style.cssText = `
                background: #6c5ce7;
                color: white;
                border: none;
                font-size: 24px;
                padding: 5px 15px;
                border-radius: 5px;
                cursor: pointer;
                margin-top: 10px;
                display: block;
            `;
            
            // Insert button after logo
            navbar.appendChild(mobileBtn);
            
            // Toggle menu on button click
            mobileBtn.addEventListener('click', function() {
                if (navMenu.style.display === 'none' || navMenu.style.display === '') {
                    navMenu.style.display = 'flex';
                    navMenu.style.flexDirection = 'column';
                    navMenu.style.width = '100%';
                    navMenu.style.marginTop = '10px';
                    mobileBtn.innerHTML = '✕';
                } else {
                    navMenu.style.display = 'none';
                    mobileBtn.innerHTML = '☰';
                }
            });
            
            // Hide menu initially on mobile
            navMenu.style.display = 'none';
        }
    }

    // ===========================================
    // 4. SCROLL REVEAL ANIMATIONS
    // ===========================================
    // Create an observer to detect when elements come into view
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing after revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all topic cards
    document.querySelectorAll('.topic-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe stats items
    document.querySelectorAll('.stat-item').forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(stat);
    });

    // Add CSS class when revealed
    document.addEventListener('revealed', function(e) {
        // This is handled by the observer adding a class
    });

    // ===========================================
    // 5. ADD REVEALED STYLE TO HEAD
    // ===========================================
    const style = document.createElement('style');
    style.textContent = `
        .topic-card.revealed, .stat-item.revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .mobile-menu-btn {
            display: none;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block !important;
            }
            
            .nav-menu {
                transition: all 0.3s ease;
            }
        }
    `;
    document.head.appendChild(style);

    // ===========================================
    // 6. SIMPLE FORM VALIDATION (for future forms)
    // ===========================================
    // This is a placeholder for when you add forms later
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'red';
                    
                    // Add error message
                    let errorMsg = field.nextElementSibling;
                    if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                        errorMsg = document.createElement('small');
                        errorMsg.classList.add('error-message');
                        errorMsg.style.color = 'red';
                        errorMsg.style.fontSize = '12px';
                        errorMsg.textContent = 'This field is required';
                        field.parentNode.insertBefore(errorMsg, field.nextSibling);
                    }
                } else {
                    field.style.borderColor = '#e0e0e0';
                    const errorMsg = field.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-message')) {
                        errorMsg.remove();
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });

    // ===========================================
    // 7. WELCOME MESSAGE IN CONSOLE (for developers)
    // ===========================================
    console.log('🚀 TechGlobal website loaded successfully!');
    console.log('🌍 Learn. Explore. Stay Ahead.');

    // ===========================================
    // 8. CURRENT YEAR FOR COPYRIGHT
    // ===========================================
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.innerHTML = copyrightElement.innerHTML.replace('2026', currentYear);
    }

}); // End of DOMContentLoaded

// ===========================================
// 9. FUNCTION TO HANDLE WORK PAGE REQUESTS (for later)
// ===========================================
function requestWorkLink(platformName) {
    // This will be fully implemented when we build the Work page
    const userName = prompt('Enter your name:');
    if (!userName) return;
    
    const userWhatsApp = prompt('Enter your WhatsApp number (with country code):');
    if (!userWhatsApp) return;
    
    // Prepare data to send to email
    const requestData = {
        name: userName,
        whatsapp: userWhatsApp,
        platform: platformName,
        date: new Date().toLocaleString()
    };
    
    console.log('Work link requested:', requestData);
    alert('Thank you! We will send the legit link to your WhatsApp shortly.');
    
    // In the real version, this will send to hardinhiggins60@gmail.com
    // via FormSubmit or similar service
}

// ===========================================
// 10. FUNCTION TO HANDLE TOPIC REQUESTS (for later)
// ===========================================
function requestTopic(topicCategory) {
    const topic = prompt(`What ${topicCategory} topic would you like us to cover?`);
    if (topic) {
        console.log(`New topic request (${topicCategory}):`, topic);
        alert(`Thank you! We'll add "${topic}" to our content plan.`);
        
        // In real version, this sends to your email
    }
}