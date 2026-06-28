// ==========================================
// MOBILE MENU
// ==========================================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navOverlay = document.querySelector(".nav-overlay");

if (hamburger && navLinks) {
    // Toggle menu on hamburger click
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        hamburger.classList.toggle("active");
        
        if (navOverlay) {
            navOverlay.classList.toggle("active");
        }
        
        // Update aria-expanded
        const expanded = hamburger.classList.contains("active");
        hamburger.setAttribute("aria-expanded", expanded);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = expanded ? "hidden" : "";
    });
}

// Close menu when clicking overlay
if (navOverlay) {
    navOverlay.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.classList.remove("active");
        navOverlay.classList.remove("active");
        document.body.style.overflow = "";
        hamburger.setAttribute("aria-expanded", "false");
    });
}

// Close menu when clicking a link (mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        if (navLinks) {
            navLinks.classList.remove("open");
            hamburger.classList.remove("active");
            if (navOverlay) {
                navOverlay.classList.remove("active");
            }
            document.body.style.overflow = "";
            if (hamburger) {
                hamburger.setAttribute("aria-expanded", "false");
            }
        }
    });
});


// ==========================================
// STICKY NAVBAR (with scrolled styles)
// ==========================================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (navbar) {
        if (window.scrollY > 60) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }
});


// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        
        // Skip if it's just "#" or empty
        if (href === "#" || href === "") return;
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const navHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        }
    });
});


// ==========================================
// SCROLL REVEAL ANIMATION (Intersection Observer)
// ==========================================
const revealElements = document.querySelectorAll(
    ".service-card, .gallery-card, .choose-card, .team-card, " +
    ".testimonial-card, .mv-card, .process-card, .faq-item, " +
    ".about-grid, .hero-content, .hero-image-wrapper, .section-header, " +
    ".fade-up, .helpful-card, .social-card, .info-card"
);

// Add 'fade-up' class to elements that don't have it
revealElements.forEach(el => {
    if (!el.classList.contains('fade-up')) {
        el.classList.add('fade-up');
    }
});

// Create Intersection Observer
const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Optional: unobserve after animation to improve performance
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements
revealElements.forEach(el => {
    observer.observe(el);
});


// ==========================================
// UPDATE FOOTER YEAR
// ==========================================
const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Also update any copyright year in footer
const footerYear = document.querySelector(".footer-bottom p:first-child");
if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.textContent = footerYear.textContent.replace(/\d{4}/, year);
}


// ==========================================
// WHATSAPP FLOAT – smooth hover fix for mobile
// ==========================================
const whatsappFloat = document.querySelector(".whatsapp-float");
if (whatsappFloat) {
    // Remove pulse animation on mobile to prevent performance issues
    if (window.innerWidth < 768) {
        whatsappFloat.style.animation = "none";
    }
}


// ==========================================
// KEYBOARD ACCESSIBILITY – Enter/Space on buttons
// ==========================================
document.querySelectorAll("button, .btn, .hamburger").forEach(el => {
    el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            el.click();
        }
    });
});


// ==========================================
// CONSOLE LOG – Professional message
// ==========================================
console.log("%c The Hair Confection %c Luxury Salon Website ",
    "background:#D4AF37; color:#fff; padding:8px 12px; font-size:16px; font-weight:bold; border-radius:4px 0 0 4px;",
    "background:#111; color:#D4AF37; padding:8px 12px; font-size:16px; border-radius:0 4px 4px 0;"
);
console.log("✨ Designed & Developed by TechbyElla");
// ==========================================
// FAQ ACCORDION
// ==========================================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    
    if (question) {
        question.addEventListener("click", () => {
            // Close all other items
            faqItems.forEach(other => {
                if (other !== item && other.classList.contains("active")) {
                    other.classList.remove("active");
                }
            });
            
            // Toggle current item
            item.classList.toggle("active");
        });
    } else {
        // If no .faq-question, click on the whole item
        item.addEventListener("click", () => {
            // Close all other items
            faqItems.forEach(other => {
                if (other !== item && other.classList.contains("active")) {
                    other.classList.remove("active");
                }
            });
            
            // Toggle current item
            item.classList.toggle("active");
        });
    }
});


// ==========================================
// GALLERY FILTER
// ==========================================
const filterButtons = document.querySelectorAll(".filter-buttons button");
const galleryCards = document.querySelectorAll(".gallery-card, .gallery-item");

// Add data-category attributes to gallery cards if they don't have them
// This allows the filter to work with your existing HTML
galleryCards.forEach((card, index) => {
    if (!card.dataset.category) {
        const categories = ["braids", "wigs", "bridal", "colour", "treatment", "style"];
        card.dataset.category = categories[index % categories.length] || "style";
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        // Get filter value
        const filter = button.textContent.toLowerCase().trim();

        // Filter gallery items
        galleryCards.forEach(card => {
            const category = card.dataset.category ? card.dataset.category.toLowerCase() : "";
            
            if (filter === "all" || category === filter) {
                card.style.display = "block";
                // Add a small animation delay for smooth appearance
                card.style.opacity = "1";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Show all by default (if "All" button exists)
const allButton = document.querySelector('.filter-buttons button.active');
if (!allButton) {
    const firstButton = document.querySelector('.filter-buttons button');
    if (firstButton) {
        firstButton.classList.add('active');
    }
}


// ==========================================
// FORM SUBMISSION HANDLER
// ==========================================
const forms = document.querySelectorAll("form");

forms.forEach(form => {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Simple validation check
        const requiredFields = this.querySelectorAll("[required]");
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = "#ff0000";
                field.classList.add("error");
            } else {
                field.style.borderColor = "";
                field.classList.remove("error");
            }
        });
        
        if (!isValid) {
            alert("Please fill in all required fields.");
            return;
        }
        
        // Success message
        alert("Thank you! Your request has been received. We will contact you shortly.");
        
        // Reset form
        form.reset();
        
        // Reset any error styling
        form.querySelectorAll(".error").forEach(el => {
            el.classList.remove("error");
            el.style.borderColor = "";
        });
    });
});


// ==========================================
// SET MIN DATE FOR BOOKING FORM
// ==========================================
const dateInput = document.querySelector("#bookingForm input[type='date']");
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute("min", today);
}


// ==========================================
// PRICE / SERVICE DISPLAY (optional enhancement)
// ==========================================
const serviceSelect = document.querySelector("#bookingForm select");
if (serviceSelect) {
    serviceSelect.addEventListener("change", function() {
        // You can add price display logic here if needed
        // Example: Show selected service price
        console.log("Selected service:", this.value);
    });
}