

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
});


if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

   
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#') return;

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();

            const offset = 80;
            const targetPosition =
                target.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});


let currentTestimonial = 0;

const testimonials = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.testimonial-prev');
const nextBtn = document.querySelector('.testimonial-next');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    if (testimonials.length === 0) return;

    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    if (testimonials.length === 0) return;

    currentTestimonial =
        (currentTestimonial - 1 + testimonials.length) % testimonials.length;

    showTestimonial(currentTestimonial);
}

if (testimonials.length > 0) {
    showTestimonial(currentTestimonial);
}

if (nextBtn && prevBtn && testimonials.length > 1) {
    nextBtn.addEventListener('click', nextTestimonial);
    prevBtn.addEventListener('click', prevTestimonial);

    setInterval(nextTestimonial, 5000);
}


let currentSlide = 0;

const slides = document.querySelectorAll('.gallery-slide');
const galleryPrev = document.querySelector('.gallery-prev');
const galleryNext = document.querySelector('.gallery-next');
const dotsContainer = document.querySelector('.gallery-dots');
const gallerySlider = document.querySelector('.gallery-slider');

let dots = [];

function showSlide(index) {
    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
}


if (dotsContainer && slides.length > 0) {
    dotsContainer.innerHTML = '';

    slides.forEach((_, index) => {
        const dot = document.createElement('span');

        dot.classList.add('gallery-dot');

        if (index === 0) {
            dot.classList.add('active');
        }

        dot.addEventListener('click', () => goToSlide(index));

        dotsContainer.appendChild(dot);
    });

    dots = dotsContainer.querySelectorAll('.gallery-dot');
}


if (slides.length > 1) {
    if (galleryNext) {
        galleryNext.addEventListener('click', nextSlide);
    }

    if (galleryPrev) {
        galleryPrev.addEventListener('click', prevSlide);
    }

    let autoSlideInterval = setInterval(nextSlide, 4000);

  
    if (gallerySlider) {
        gallerySlider.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        gallerySlider.addEventListener('mouseleave', () => {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 4000);
        });
    }
}


if (gallerySlider && slides.length > 1) {
    let touchStartX = 0;
    let touchStartY = 0;

    
    gallerySlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    gallerySlider.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const touchEndY = e.changedTouches[0].screenY;

        const diffX = touchStartX - touchEndX;
        const diffY = touchStartY - touchEndY;

        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }, { passive: true });

    
    let wheelTimeout;
    let wheelDeltaX = 0;

    gallerySlider.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();

            wheelDeltaX += e.deltaX;

            clearTimeout(wheelTimeout);

            wheelTimeout = setTimeout(() => {
                if (Math.abs(wheelDeltaX) > 30) {
                    if (wheelDeltaX > 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                }

                wheelDeltaX = 0;
            }, 50);
        }
    }, { passive: false });

    // Desktop mouse drag
    let isDragging = false;
    let startX = 0;
    let currentX = 0;

    gallerySlider.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        currentX = e.clientX;
        gallerySlider.style.cursor = 'grabbing';
    });

    gallerySlider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        currentX = e.clientX;
    });

    gallerySlider.addEventListener('mouseup', () => {
        if (!isDragging) return;

        isDragging = false;
        gallerySlider.style.cursor = 'grab';

        const diff = startX - currentX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    });

    gallerySlider.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            gallerySlider.style.cursor = 'grab';
        }
    });

    gallerySlider.style.cursor = 'grab';
}


const galleryImages = document.querySelectorAll('.gallery-slide img');

galleryImages.forEach(img => {
    img.style.cursor = 'pointer';

    img.addEventListener('click', function () {
        const imgSrc = this.src;

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';

        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${imgSrc}" alt="Gallery Image">
            </div>
        `;

        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        `;

        const content = lightbox.querySelector('.lightbox-content');

        content.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
        `;

        const imgElement = lightbox.querySelector('img');

        imgElement.style.cssText = `
            max-width: 100%;
            max-height: 90vh;
            object-fit: contain;
        `;

        const closeBtn = lightbox.querySelector('.lightbox-close');

        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 40px;
            cursor: pointer;
            z-index: 10001;
        `;

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        function closeLightbox() {
            lightbox.remove();
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleEscape);
        }

        function handleEscape(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        }

        closeBtn.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', handleEscape);
    });
});


const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('show', window.pageYOffset > 300);
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const phone = document.getElementById('phone')?.value;
        const checkin = document.getElementById('checkin')?.value;
        const checkout = document.getElementById('checkout')?.value;
        const guests = document.getElementById('guests')?.value;
        const message = document.getElementById('message')?.value;

        if (!checkin || !checkout) {
            alert('Please select check-in and check-out dates.');
            return;
        }

        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (checkinDate < today) {
            alert('Check-in date cannot be in the past.');
            return;
        }

        if (checkoutDate <= checkinDate) {
            alert('Check-out date must be after check-in date.');
            return;
        }

        // Format dates
        const formatDate = (dateStr) => {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        };

        // Show success modal
        const modal = document.getElementById('successModal');
        const summary = document.getElementById('bookingSummary');
        
        summary.innerHTML = `
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Check-in:</strong> ${formatDate(checkin)}</p>
            <p><strong>Check-out:</strong> ${formatDate(checkout)}</p>
            <p><strong>Guests:</strong> ${guests}</p>
            ${message ? `<p><strong>Special Requests:</strong> ${message}</p>` : ''}
        `;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';

        bookingForm.reset();
    });
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Close modal on background click
window.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        closeSuccessModal();
    }
});


const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]')?.value;

        if (!email) return;

        alert(`Thank you for subscribing with: ${email}\nYou'll receive our latest offers and updates!`);

        this.reset();
    });
}


function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('[data-aos]');

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    animateOnScroll();
});

window.addEventListener('scroll', animateOnScroll);


window.addEventListener('DOMContentLoaded', () => {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    if (checkinInput && checkoutInput) {
        const today = new Date().toISOString().split('T')[0];

        checkinInput.setAttribute('min', today);
        checkoutInput.setAttribute('min', today);

        checkinInput.addEventListener('change', function () {
            if (!this.value) return;

            const selectedCheckin = new Date(this.value);
            selectedCheckin.setDate(selectedCheckin.getDate() + 1);

            const minCheckout = selectedCheckin.toISOString().split('T')[0];

            checkoutInput.setAttribute('min', minCheckout);

            if (checkoutInput.value && checkoutInput.value <= this.value) {
                checkoutInput.value = '';
            }
        });
    }
});

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }

                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');

    images.forEach(img => imageObserver.observe(img));
}


function debounce(func, wait = 10) {
    let timeout;

    return function (...args) {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            func.apply(this, args);
        }, wait);
    };
}

window.addEventListener('scroll', debounce(() => {
   
}));


console.log(
    '%c Welcome to Luxury Hotel! ',
    'background: #c9a961; color: white; font-size: 20px; padding: 10px;'
);

console.log(
    '%c Experience world-class hospitality ',
    'font-size: 14px; color: #666;'
);
