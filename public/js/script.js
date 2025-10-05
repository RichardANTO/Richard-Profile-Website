// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Function to close the menu
function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
}

// 1. Toggle the menu when the hamburger is clicked
if (hamburger && navLinks) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // 2. Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // 3. Close menu when clicking outside (Optional but recommended)
    document.addEventListener('click', (e) => {
        // Check if the click is outside the navbar element
        if (!e.target.closest('.navbar')) {
            closeMenu();
        }
    });
}

// Navbar transparency on scroll
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {  // Scroll threshold
            navbar.classList.add('transparent');
        } else {
            navbar.classList.remove('transparent');
        }
    });
}

// Your existing carousel code (Keep this to ensure your hero section works)
let slides = document.querySelectorAll('.carousel-slide');
let currentSlide = 0;
const prevBtn = document.querySelector('.carousel-controls .prev');
const nextBtn = document.querySelector('.carousel-controls .next');

function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove('active'));
    // Make sure 'slides[index]' exists before trying to add a class
    if (slides[index]) {
        slides[index].classList.add('active');
    }
}

// Only add listeners if the buttons exist (to prevent errors on other pages)
if (nextBtn && prevBtn && slides.length > 0) {
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    // Initial show
    showSlide(currentSlide);
}

// Small carousel functionality for project pages
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.project-carousel').forEach(carousel => {
        let imgs = carousel.querySelectorAll('img');
        let index = 0;

        const showImg = i => {
            imgs.forEach(img => img.classList.remove('active'));
            imgs[i].classList.add('active');
        };

        const prevBtn = carousel.querySelector('.prev');
        const nextBtn = carousel.querySelector('.next');
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                index = (index - 1 + imgs.length) % imgs.length;
                showImg(index);
            });

            nextBtn.addEventListener('click', () => {
                index = (index + 1) % imgs.length;
                showImg(index);
            });
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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