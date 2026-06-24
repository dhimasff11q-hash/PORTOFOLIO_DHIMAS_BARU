/* ========================================
   MAIN.JS - Core Functionality
   Handles rendering, interactions, and animations
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    renderHero();
    renderAbout();
    renderExperience();
    renderSkills();
    renderPortfolio();
    renderTestimonials();
    renderContact();
    renderFooter();
    initScrollAnimations();
    initSmoothScroll();
});

/* ========================================
   NAVIGATION
   ======================================== */
function initNavigation() {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');
    
    // Render navigation items
    navItems.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.href;
        a.textContent = item.label;
        a.addEventListener('click', () => {
            // Close mobile menu
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
        li.appendChild(a);
        navMenu.appendChild(li);
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isActive);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNav();
    });
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

/* ========================================
   HERO SECTION
   ======================================== */
function renderHero() {
    document.getElementById('heroName').textContent = profile.name;
    document.getElementById('heroTitle').textContent = profile.title;
    document.getElementById('heroDescription').textContent = profile.description;
    
    const heroImage = document.getElementById('heroImage');
    heroImage.src = profile.image;
    heroImage.alt = `Profile photo of ${profile.name}`;
    
    // Set CV download link
    const btnCV = document.getElementById('btnCV');
    btnCV.href = profile.cvFile;
}

/* ========================================
   ABOUT SECTION
   ======================================== */
function renderAbout() {
    const aboutStory = document.getElementById('aboutStory');
    about.story.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        p.classList.add('reveal');
        aboutStory.appendChild(p);
    });
    
    const aboutStats = document.getElementById('aboutStats');
    about.stats.forEach(stat => {
        const statItem = document.createElement('div');
        statItem.classList.add('stat-item', 'reveal');
        statItem.innerHTML = `
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        aboutStats.appendChild(statItem);
    });
}

/* ========================================
   EXPERIENCE SECTION
   ======================================== */
function renderExperience() {
    const timeline = document.getElementById('timeline');
    
    experiences.forEach(exp => {
        const item = document.createElement('div');
        item.classList.add('timeline-item', 'reveal');
        item.innerHTML = `
            <span class="timeline-year">${exp.year}</span>
            <h3 class="timeline-position">${exp.position}</h3>
            <p class="timeline-company">${exp.company}</p>
            <p class="timeline-description">${exp.description}</p>
        `;
        timeline.appendChild(item);
    });
}

/* ========================================
   SKILLS SECTION
   ======================================== */
function renderSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    
    skills.forEach(skill => {
        const item = document.createElement('div');
        item.classList.add('skill-item', 'reveal');
        item.innerHTML = `
            <span class="skill-icon">${skill.icon}</span>
            <span class="skill-name">${skill.name}</span>
        `;
        skillsGrid.appendChild(item);
    });
}

/* ========================================
   PORTFOLIO SECTION
   ======================================== */
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    projects.forEach(project => {
        const item = document.createElement('article');
        item.classList.add('portfolio-item', 'reveal');
        
        const techHTML = project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join('');
        
        item.innerHTML = `
            <div class="portfolio-card">
                <div class="portfolio-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <div class="portfolio-overlay">
                        <div class="portfolio-overlay-content">
                            <p>Click to view project details</p>
                        </div>
                    </div>
                </div>
                <div class="portfolio-info">
                    <span class="portfolio-category">${project.category}</span>
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-description">${project.description}</p>
                    <div class="portfolio-tech">${techHTML}</div>
                    <a href="${project.link}" class="portfolio-link" target="_blank" rel="noopener noreferrer">
                        View Project
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"/>
                            <polyline points="12 5 19 12 12 19"/>
                        </svg>
                    </a>
                </div>
            </div>
        `;
        
        portfolioGrid.appendChild(item);
    });
}

/* ========================================
   TESTIMONIAL SECTION
   ======================================== */
function renderTestimonials() {
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    let currentIndex = 0;
    
    // Render testimonials
    testimonials.forEach((testimonial, index) => {
        const item = document.createElement('div');
        item.classList.add('testimonial-item');
        item.innerHTML = `
            <blockquote class="testimonial-quote">${testimonial.text}</blockquote>
            <cite class="testimonial-author">${testimonial.name}</cite>
            <p class="testimonial-role">${testimonial.role}</p>
        `;
        track.appendChild(item);
        
        // Create dot
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Navigation buttons
    document.getElementById('testimonialPrev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        goToSlide(currentIndex);
    });
    
    document.getElementById('testimonialNext').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % testimonials.length;
        goToSlide(currentIndex);
    });
    
    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Update dots
        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    // Auto-advance every 6 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % testimonials.length;
        goToSlide(currentIndex);
    }, 6000);
}

/* ========================================
   CONTACT SECTION
   ======================================== */
function renderContact() {
    document.getElementById('contactTitle').textContent = contacts.ctaTitle;
    document.getElementById('contactSubtitle').textContent = contacts.ctaSubtitle;
    
    const contactLinks = document.getElementById('contactLinks');
    
    const icons = {
        email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
        whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
        linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
        github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`
    };
    
    Object.values(contacts).forEach(contact => {
        if (typeof contact === 'object' && contact.href) {
            const a = document.createElement('a');
            a.href = contact.href;
            a.classList.add('contact-link');
            if (contact.href.startsWith('mailto:') || contact.href.startsWith('http')) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
            a.innerHTML = `
                ${icons[contact.icon] || ''}
                <span>${contact.label}</span>
            `;
            contactLinks.appendChild(a);
        }
    });
}

/* ========================================
   FOOTER
   ======================================== */
function renderFooter() {
    document.getElementById('footerName').textContent = footer.name;
    document.getElementById('footerCopyright').textContent = footer.copyright;
    
    const footerSocial = document.getElementById('footerSocial');
    footer.social.forEach(social => {
        const a = document.createElement('a');
        a.href = social.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', social.name);
        a.innerHTML = social.icon;
        footerSocial.appendChild(a);
    });
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with reveal classes
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

/* ========================================
   SMOOTH SCROLL
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}