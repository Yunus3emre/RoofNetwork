// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Membership Modal
const membershipModal = document.getElementById('membershipModal');
const membershipForm = document.getElementById('membershipForm');
const modalTitle = document.getElementById('modalTitle');
const membershipTypeSelect = document.getElementById('membershipType');

function selectMembership(type) {
    if (membershipModal && membershipForm && membershipTypeSelect) {
        membershipModal.classList.add('show');
        
        // Set the membership type in the form
        membershipTypeSelect.value = type;
        
        // Update modal title
        if (type === 'standart') {
            modalTitle.textContent = 'Standart Üyelik Formu';
        } else if (type === 'etkinlik') {
            modalTitle.textContent = 'Etkinlik Üyeliği Formu';
        }
        
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
const closeModal = document.querySelector('.close');
if (closeModal && membershipModal) {
    closeModal.addEventListener('click', () => {
        membershipModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
if (membershipModal) {
    membershipModal.addEventListener('click', (e) => {
        if (e.target === membershipModal) {
            membershipModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// Handle membership form submission
if (membershipForm) {
    membershipForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            membershipType: document.getElementById('membershipType').value,
            message: document.getElementById('message').value
        };
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        const membershipTypeText = formData.membershipType === 'standart' ? 'Standart Üyelik' : 'Etkinlik Üyeliği';
        alert(`Teşekkürler ${formData.name}!\n\n${membershipTypeText} başvurunuz alınmıştır. En kısa sürede size dönüş yapacağız.`);
        
        // Reset form
        membershipForm.reset();
        
        // Close modal
        if (membershipModal) {
            membershipModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value
        };
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert(`Teşekkürler ${formData.name}!\n\nMesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .membership-card, .event-card, .activity-card, .value-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
