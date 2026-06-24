/* ========================================
   DATA.JS - Dynamic Content
   Edit this file to update all website content
   ======================================== */

// Navigation Menu Items
const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonial' },
    { label: 'Contact', href: '#contact' }
];

// Profile / Hero Section
const profile = {
    name: "Dhimas",
    title: "Marketplace Specialist | Graphic Designer | Landing Page Developer",
    description: "Saya membantu bisnis bertumbuh melalui pengelolaan marketplace yang strategis, desain visual yang menarik, serta pembuatan landing page yang efektif dan berorientasi pada konversi. Dengan pengalaman menggabungkan kreativitas dan pemahaman bisnis, saya menghadirkan solusi digital yang mudah dipahami dan memberikan hasil nyata",
    image: "image/profile1.jpeg",
    cvFile: "assets/cv.pdf"
};

// About Section
const about = {
    story: [
        "Saya adalah seorang profesional digital dengan pengalaman sebagai Marketplace Specialist, Graphic Designer, dan Landing Page Developer. Berpengalaman dalam mengelola marketplace, menciptakan desain visual yang menarik, serta membangun landing page yang responsif dan berorientasi pada konversi.",
        "Saya percaya bahwa perpaduan antara strategi, kreativitas, dan fungsionalitas merupakan kunci untuk menghadirkan solusi digital yang efektif serta memberikan dampak nyata bagi perkembangan bisnis.",
    ],
    stats: [
        { number: "4+", label: "Years Experience" },
        { number: "30+", label: "Projects Completed" },
        { number: "20+", label: "Clients Worked With" },
        { number: "15+", label: "Technologies Mastered" }
    ]
};

// Work Experience
const experiences = [
    {
        year: "2022 — 2024",
        position: "Owner of GetGeestPerfume",
        company: "Perfume Business",
        description: "RND dan produksi parfum dengan berbagai varian. Mengelola pemasaran digital, penjualan online, dan pengembangan merek untuk mencapai pertumbuhan yang signifikan dalam pasar lokal."
    },
    {
        year: "2023 — 2024",
        position: "Manager Brand & Marketplace Kremesan King Abdi",
        company: "Karya Rasa Mandiri",
        description: "Mengelola strategi pemasaran digital, mengelola berjalannya sistem di internal, optimasi marketplace, dan pengembangan dan meningkatkan penjualan produk Kremesan King Abdi secara signifikan."
    },
    {
        year: "2025 — now",
        position: "Owner of SIF_Creative",
        company: "Startup Agency Creative",
        description: "Mengelola layanan Sosial media management, pembuatan konten, marketplace, host live, dan pembuatan landing page untuk klien dari berbagai industri. Fokus pada memberikan solusi kreatif yang meningkatkan kehadiran online dan konversi bisnis klien."
    }
];

// Skills & Technologies
const skills = [
    { name: "HTML5", icon: "🌐" },
    { name: "Canva", icon: "🎨" },
    { name: "Capcut", icon: "⚡" },
    { name: "Git", icon: "📦" },
    { name: "Figma", icon: "🎯" },
];

// Portfolio Projects
const projects = [
    {
        title: "E-Commerce Platform",
        category: "Marketplace Development",
        description: "A comprehensive marketplace platform with multi-vendor support, real-time inventory management, and integrated payment processing.",
        image: "image/projects/projects1.jpeg",
        technologies: [],
        link: "https://shopee.co.id/focusblend.coffee?categoryId=100636&entryPoint=ShopByPDP&itemId=26642582666&upstream=search"
    },
    {
        title: "Sosial Media",
        category: "Sosial Media Management",
        description: "Analytics dashboard for business intelligence with real-time data visualization, custom reporting, and role-based access control.",
        image: "image/projects/projects2.jpeg",
        technologies: ["FIgma", "Capcut", "Canva", "Adobe Photoshop"],
        link: "https://www.instagram.com/sifcreative/"
    },
    {
        title: "Design Graphic",
        category: "Design Graphic",
        description: "Secure RESTful API powering a mobile banking application with transaction processing, fraud detection, and compliance reporting.",
        image: "image/projects/projects3.jpeg",
        technologies: ["figma", "canva", "adobe photoshop"],
        link: "https://canva.link/tymz2ybffr7smr2"
    },
    {
        title: "Landing Page",
        category: "Landing Page Development",
        description: "Online education platform with video streaming, progress tracking, quiz engine, and certificate generation for 10,000+ active students.",
        image: "image/projects/projects4.jpeg",
        technologies: ["React", "css", "figma"],
        link: "https://dhimas-streamings.vercel.app/"
    }
];

// Testimonials
const testimonials = [
    {
        name: "John",
        role: "Focus Blend Coffee",
        text: "Working with this developer was a game-changer for our business. They didn't just write code — they understood our vision and delivered a product that exceeded our expectations."
    },
    {
        name: "Sarah",
        role: "Depot Mamujung",
        text: "Exceptional technical skills combined with genuine business acumen. The solution they built increased our operational efficiency by 40% and reduced costs significantly."
    },
    {
        name: "Aleyda",
        role: "SIF Agency Creative",
        text: "Reliable, creative, and incredibly skilled. They consistently deliver high-quality work on time and are always willing to go the extra mile to ensure client satisfaction."
    }
];

// Contact Information
const contacts = {
    ctaTitle: "Let's Build Something Great Together",
    ctaSubtitle: "Have a project in mind? I'd love to hear about it. Let's discuss how we can work together to bring your ideas to life.",
    email: {
        label: "Portofolio Presentation",
        value: "hello@yourname.com",
        href: "https://canva.link/tymz2ybffr7smr2"
    },
    whatsapp: {
        label: "WhatsApp",
        value: "+62 81335631692",
        href: "https://wa.me/6281335631692"
    },
    linkedin: {
        label: "Instagram",
        value: "Connect with me",
        href: "https://www.instagram.com/sifcreative/",
        icon: "instagram"
    }
};

// Footer Information
const footer = {
    name: "Dhimas Fattah",
    copyright: `© ${new Date().getFullYear()} All rights reserved.`,
    social: [
      
    ]
};