export type PlatformType = "android" | "ios" | "web";

export type ServiceSlug =
    | "product-design"
    | "build-applications"
    | "redesign-applications";

export interface ServiceItem {
    slug: ServiceSlug;
    title: string;
    shortTitle: string;
    summary: string;
    description: string;
    deliverables: string[];
    techStack: string[];
    process: { step: string; title: string; detail: string }[];
    metricsHighlight: string;
    /** Indonesian translation used by the ID/EN toggle on the service detail page. */
    id: ServiceTranslation;
}

export interface ServiceTranslation {
    title: string;
    shortTitle: string;
    summary: string;
    description: string;
    deliverables: string[];
    process: { title: string; detail: string }[];
    metricsHighlight: string;
}

export type PortfolioCategory = "Mobile App" | "Web Platform" | "UI/UX Design" | "Enterprise & AI";

export interface PortfolioProject {
    id: string;
    slug: string;
    clientName: string;
    title: string;
    subtitle: string;
    category: PortfolioCategory;
    tags: string[];
    platforms: PlatformType[];
    image?: string;
    visualVariant?: "landing";
    liveUrl?: string;
    year: string;
    industry: string;
    impactMetric: string;
    overview: string;
    challenge: string;
    solution: string;
    outcomes: string[];
    techStack: string[];
    serviceSlug: ServiceSlug;
}

export interface TestimonialItem {
    id: string;
    name: string;
    role: string;
    company: string;
    quote: string;
    initials: string;
    accentBg: string;
}

export interface ClientLogo {
    id: string;
    name: string;
    sector: string;
    featured: boolean;
}

export type TeamGroup = "leadership" | "engineering";

export interface TeamMember {
    id: string;
    group: TeamGroup;
    name: string;
    role: string;
    initials: string;
    experience?: string;
}

/**
 * CENTRALIZED COMPANY CONFIGURATION
 * Edit these values anytime to update Digilab by Haltev's real office address,
 * WhatsApp number, email, and social media links across the entire site.
 */
export const SITE_CONFIG = {
    brandName: "Digilab by Haltev",
    brandShort: "Digilab",
    brandSub: "by Haltev",
    logoSrc: "/assets/aistudio/haltev_55282220.png",
    tagline: "We build the digital products your business needs",
    heroDescription:
        "Haltev helps companies grow with technology. We give honest technology advice, and design, build, or redesign apps and websites that people enjoy using.",
    footerStatement:
        "We want every client to succeed for the long run, through honest advice and digital products that truly work.",
    contact: {
        hqTitle: "HQ - Jakarta Selatan",
        addressLine1: "Jl. Kemang Raya No. 48, Bangka,",
        addressLine2: "Kec. Mampang Prapatan, Kota Jakarta Selatan,",
        addressLine3: "Daerah Khusus Ibukota Jakarta 12730",
        phoneDisplay: "+62 21 - 5550 1920",
        whatsappNumber: "6281200001920",
        whatsappPrefill: "Halo Digilab by Haltev, saya tertarik berdiskusi mengenai pengembangan produk digital.",
        email: "hello@digilab.haltev.id",
    },
    social: {
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com",
        medium: "https://medium.com",
    },
    copyrightYear: "2026",
};

export const SERVICES: ServiceItem[] = [
    {
        slug: "product-design",
        title: "Product Design (UI/UX)",
        shortTitle: "Product Design (UI/UX)",
        summary: "We design apps and websites that look good and are easy to use, so your customers enjoy every step.",
        description:
            "We start by talking to your users and understanding your goals. Then we map out each step, sketch the screens, and turn them into a clickable design in Figma. Before anything is built, we test it with real people, so your developers receive a design that already works.",
        deliverables: [
            "User research and goal setting",
            "User flows and wireframes",
            "Clickable prototypes and design systems",
            "User testing and ready-to-build design files",
        ],
        techStack: ["Figma", "Design Tokens", "Storybook", "Maze", "WCAG AA"],
        process: [
            {
                step: "01",
                title: "Understand the goals",
                detail: "We talk with your team, study competitors, and agree on what success looks like.",
            },
            {
                step: "02",
                title: "Map the journey",
                detail: "We plan every step users take, including the tricky cases, before adding visuals.",
            },
            {
                step: "03",
                title: "Design the look",
                detail: "Consistent colors, fonts, and components that are easy for everyone to read.",
            },
            {
                step: "04",
                title: "Test and hand over",
                detail: "We test with real users and give developers clear, ready-to-use designs.",
            },
        ],
        metricsHighlight: "On average, users finish sign-up 38% faster in the apps we redesigned.",
        id: {
            title: "Desain Produk (UI/UX)",
            shortTitle: "Desain Produk (UI/UX)",
            summary:
                "Kami mendesain aplikasi dan website yang enak dilihat dan mudah dipakai, sehingga pelanggan Anda nyaman di setiap langkah.",
            description:
                "Kami mulai dengan berbicara kepada pengguna Anda dan memahami tujuan bisnis Anda. Lalu kami petakan setiap langkahnya, membuat sketsa layar, dan mengubahnya menjadi desain yang bisa diklik di Figma. Sebelum mulai dibangun, desainnya kami uji ke orang sungguhan, sehingga developer menerima desain yang sudah terbukti berfungsi.",
            deliverables: [
                "Riset pengguna dan penetapan tujuan",
                "Alur pengguna dan wireframe",
                "Prototipe yang bisa diklik dan design system",
                "Uji pengguna dan file desain siap dibangun",
            ],
            process: [
                {
                    title: "Memahami tujuan",
                    detail: "Kami berdiskusi dengan tim Anda, mempelajari kompetitor, dan menyepakati ukuran keberhasilan.",
                },
                {
                    title: "Memetakan alur",
                    detail: "Kami rencanakan setiap langkah pengguna, termasuk kasus yang rumit, sebelum masuk ke tampilan.",
                },
                {
                    title: "Mendesain tampilan",
                    detail: "Warna, huruf, dan komponen yang konsisten serta mudah dibaca semua orang.",
                },
                {
                    title: "Menguji dan menyerahkan",
                    detail: "Kami uji ke pengguna sungguhan dan memberi developer desain yang jelas dan siap pakai.",
                },
            ],
            metricsHighlight:
                "Rata-rata, pengguna menyelesaikan pendaftaran 38% lebih cepat di aplikasi yang kami desain ulang.",
        },
    },
    {
        slug: "build-applications",
        title: "Build Applications",
        shortTitle: "Build Applications",
        summary: "We build mobile apps, websites, landing pages, and web systems that fit the way your business works.",
        description:
            "From a simple landing page for a small business to a large app used by thousands of people, we handle the whole journey: planning, building, testing, and launching. After launch, we stay on to keep everything running smoothly.",
        deliverables: [
            "Android and iOS apps",
            "Websites, landing pages, and web systems",
            "Admin dashboards and backend systems",
            "Launch, monitoring, and maintenance",
        ],
        techStack: ["React", "Next.js", "TypeScript", "Flutter", "Node.js", "PostgreSQL"],
        process: [
            {
                step: "01",
                title: "Plan what to build",
                detail: "We agree on the features, the user flow, and the right technology.",
            },
            {
                step: "02",
                title: "Build in short cycles",
                detail: "You see real progress regularly and can give feedback early.",
            },
            {
                step: "03",
                title: "Test thoroughly",
                detail: "We check speed, security, and real devices before going live.",
            },
            {
                step: "04",
                title: "Launch and support",
                detail: "We publish to the web, App Store, or Play Store, then keep looking after it.",
            },
        ],
        metricsHighlight: "From small business landing pages to large company systems, built to last.",
        id: {
            title: "Pembuatan Aplikasi",
            shortTitle: "Pembuatan Aplikasi",
            summary:
                "Kami membuat aplikasi mobile, website, landing page, dan sistem web yang sesuai dengan cara kerja bisnis Anda.",
            description:
                "Mulai dari landing page sederhana untuk UMKM hingga aplikasi besar yang dipakai ribuan orang, kami tangani seluruh prosesnya: perencanaan, pembuatan, pengujian, dan peluncuran. Setelah diluncurkan, kami tetap mendampingi agar semuanya berjalan lancar.",
            deliverables: [
                "Aplikasi Android dan iOS",
                "Website, landing page, dan sistem web",
                "Dashboard admin dan sistem backend",
                "Peluncuran, pemantauan, dan perawatan",
            ],
            process: [
                {
                    title: "Rencanakan yang dibuat",
                    detail: "Kami sepakati fitur, alur pengguna, dan teknologi yang paling tepat.",
                },
                {
                    title: "Bangun bertahap",
                    detail: "Anda bisa melihat progres nyata secara rutin dan memberi masukan sejak awal.",
                },
                {
                    title: "Uji menyeluruh",
                    detail: "Kami cek kecepatan, keamanan, dan perangkat sungguhan sebelum rilis.",
                },
                {
                    title: "Luncurkan dan dampingi",
                    detail: "Kami rilis ke web, App Store, atau Play Store, lalu terus merawatnya.",
                },
            ],
            metricsHighlight: "Dari landing page UMKM hingga sistem perusahaan besar, dibuat agar tahan lama.",
        },
    },
    {
        slug: "redesign-applications",
        title: "Redesign Applications",
        shortTitle: "Redesign Applications",
        summary:
            "Make your current app or website look fresh, feel easier to use, and run faster, without starting over.",
        description:
            "We review your current app, find what confuses users and what slows your team down, then improve the design and the code step by step. Your business keeps running while your product gets better.",
        deliverables: [
            "Review of usability and design",
            "A new, modern interface",
            "Cleaner and faster front-end code",
            "Safe, gradual switch to the new version",
        ],
        techStack: ["Figma", "React", "Next.js", "Flutter", "Docker", "Cloud Hosting"],
        process: [
            {
                step: "01",
                title: "Review what exists",
                detail: "We find what bothers users, what looks inconsistent, and what runs slowly.",
            },
            {
                step: "02",
                title: "Set priorities",
                detail: "We fix the screens and features that matter most first.",
            },
            {
                step: "03",
                title: "Redesign and rebuild",
                detail: "A new design, cleaner code, and better speed.",
            },
            {
                step: "04",
                title: "Release step by step",
                detail: "We roll out gradually with no downtime and leave clear notes for your team.",
            },
        ],
        metricsHighlight: "A fresh look and an easier experience, released step by step with no downtime.",
        id: {
            title: "Redesign Aplikasi",
            shortTitle: "Redesign Aplikasi",
            summary:
                "Buat aplikasi atau website Anda tampil segar, lebih mudah dipakai, dan lebih cepat, tanpa harus mulai dari nol.",
            description:
                "Kami meninjau aplikasi Anda saat ini, mencari bagian yang membingungkan pengguna dan yang memperlambat tim Anda, lalu memperbaiki desain dan kodenya sedikit demi sedikit. Bisnis Anda tetap berjalan selama produk Anda semakin baik.",
            deliverables: [
                "Tinjauan kemudahan pakai dan desain",
                "Tampilan baru yang modern",
                "Kode tampilan yang lebih rapi dan cepat",
                "Peralihan ke versi baru secara aman dan bertahap",
            ],
            process: [
                {
                    title: "Tinjau yang sudah ada",
                    detail: "Kami cari hal yang mengganggu pengguna, tampilan yang tidak konsisten, dan bagian yang lambat.",
                },
                {
                    title: "Tentukan prioritas",
                    detail: "Kami perbaiki dulu layar dan fitur yang paling penting.",
                },
                {
                    title: "Desain dan bangun ulang",
                    detail: "Desain baru, kode yang lebih rapi, dan performa yang lebih cepat.",
                },
                {
                    title: "Rilis bertahap",
                    detail: "Kami rilis sedikit demi sedikit tanpa downtime dan meninggalkan catatan jelas untuk tim Anda.",
                },
            ],
            metricsHighlight: "Tampilan segar dan pengalaman yang lebih mudah, dirilis bertahap tanpa downtime.",
        },
    },
];

export const IMPACT_STATS = [
    {
        id: "projects",
        value: "200+",
        label: "Projects",
        description: "Projects finished with great results.",
    },
    {
        id: "clients",
        value: "90+",
        label: "Clients",
        description: "Clients who have worked with us.",
    },
    {
        id: "downloads",
        value: "50+",
        label: "Million",
        description: "Downloads across all the mobile apps we have built.",
    },
    {
        id: "ratings",
        value: "4.5+",
        label: "Store Rating",
        description: "Average rating on the App Store and Google Play.",
    },
    {
        id: "retention",
        value: "60%",
        label: "Return Rate",
        description: "of our clients come back to work with us again.",
    },
];

/** Company names published on https://haltev.id (client logos and testimonials). */
export const CLIENT_LOGOS: ClientLogo[] = [
    { id: "siemens", name: "Siemens", sector: "Industrial Technology", featured: true },
    { id: "kalbe", name: "Kalbe", sector: "Healthcare", featured: true },
    { id: "peruri", name: "PERURI", sector: "State-Owned Enterprise", featured: true },
    { id: "mrt", name: "MRT Jakarta", sector: "Transportation", featured: true },
    { id: "lionwings", name: "Lion Wings", sector: "Consumer Goods", featured: true },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
    {
        id: "p7",
        slug: "roti-tulus-bakery-landing-page",
        clientName: "Roti Tulus",
        title: "Roti Tulus Bakery Landing Page",
        subtitle: "A warm online storefront for a homemade bakery.",
        category: "Web Platform",
        tags: ["UMKM", "Food & Bakery", "Landing Page"],
        platforms: ["web"],
        image: "/images/portfolio_roti_tulus.jpg",
        visualVariant: "landing",
        liveUrl: "https://roti-tulus.vercel.app/",
        year: "2026",
        industry: "Food & Beverage UMKM",
        impactMetric: "One link to share, instead of word of mouth only",
        overview:
            'Roti Tulus bakes bread by hand in Metland Cibitung with a simple promise: soft bread, made with care. We built a landing page that shows that warmth, from a playful "preparing the dough" loading screen to the very last section.',
        challenge:
            "Most orders came from word of mouth and private chats. New customers had no single place to see the bakery and learn how to order.",
        solution:
            "We designed a phone-friendly page with tempting product photos and a clear way to order, so one link can be shared in WhatsApp groups and on social media.",
        outcomes: [
            "One link that shows the bakery, its products, and how to order",
            "The handmade story is clear from the first screen",
            "Built for customers who find the bakery on their phones",
        ],
        techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
        serviceSlug: "build-applications",
    },
    {
        id: "p8",
        slug: "aryati-eyewear-landing-page",
        clientName: "Aryati Eyewear",
        title: "Aryati Eyewear Storefront & Virtual Mirror",
        subtitle: "A stylish eyewear catalog where you can try frames on with your own camera.",
        category: "Web Platform",
        tags: ["UMKM", "Fashion & Eyewear", "Landing Page"],
        platforms: ["web"],
        image: "https://images.unsplash.com/photo-1605813808456-26c16c0dfb77?auto=format&fit=crop&w=1400&q=85",
        liveUrl: "https://kacamata-aryati.vercel.app/",
        year: "2026",
        industry: "Retail & Eyewear UMKM",
        impactMetric: "Try frames at home, then order via WhatsApp",
        overview:
            "Aryati Eyewear makes handmade frames in small batches. We built an online store that feels like a boutique, with a curated collection, a lookbook, and a Virtual Mirror that lets shoppers try frames using their own camera.",
        challenge:
            "Customers hesitated to buy glasses they could not try on, and the store in Metland Cibitung, Bekasi could only serve people who walked in.",
        solution:
            "We sorted the catalog by type (prescription, fashion, sunglasses, anti-radiation, photochromic) and added a Virtual Mirror that never uploads camera images, a cart that checks out via WhatsApp, and a help section for shipping, returns, sizes, and prescriptions.",
        outcomes: [
            "Virtual try-on that runs in the browser, with nothing uploaded",
            "Easy browsing across 9 frames and 5 lens types",
            "Cart-to-WhatsApp checkout, the way Indonesians already shop",
        ],
        techStack: ["Responsive Web", "JavaScript", "Camera API", "WhatsApp Checkout", "Vercel"],
        serviceSlug: "product-design",
    },
    {
        id: "p9",
        slug: "happy-learning-mandarin-landing-page",
        clientName: "Happy Learning Mandarin",
        title: "Happy Learning Mandarin Center Website",
        subtitle: "A cheerful sign-up website for Mandarin classes for kids, teens, and adults.",
        category: "Web Platform",
        tags: ["UMKM", "Education", "Landing Page"],
        platforms: ["web"],
        image: "https://happy-learning-website.vercel.app/assets/hero-children.jpg",
        liveUrl: "https://happy-learning-website.vercel.app",
        year: "2026",
        industry: "Education UMKM",
        impactMetric: "Programs, prices, and booking on one clear page",
        overview:
            "Happy Learning Mandarin Center in Harapan Indah, Bekasi teaches Mandarin the fun way. We built a website with the same cheerful spirit that gives parents and adult learners everything they need to pick a class and book a consultation.",
        challenge:
            "Parents kept asking the same questions about programs, schedules, and fees in chat, which slowed the admin team down.",
        solution:
            'We organized the site the way parents decide: classes by age (5–12, 13–17, 18+), HSK/YCT/TOCFL exam prep, clear monthly prices, a class photo gallery, and an easy-to-find "Book a Consultation" button.',
        outcomes: [
            "Prices for every program are shown upfront",
            "Clear class options: regular, intensive, and private",
            "Contact details, opening hours, and map in one place",
        ],
        techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
        serviceSlug: "build-applications",
    },
    {
        id: "p10",
        slug: "display-car-haltev",
        clientName: "PT Sinar Oto Sumatera",
        title: "Display Car Showroom Website",
        subtitle: "A clean car showroom website to showcase vehicle inventory.",
        category: "Web Platform",
        tags: ["OTOMOTIF", "Showroom", "Landing Page"],
        platforms: ["web"],
        liveUrl: "https://display-car-haltev.vercel.app/",
        image: "/images/portfolio_display_car_1795856883400.png",
        year: "2026",
        industry: "Otomotif Sumatera",
        impactMetric: "One page to showcase all available cars",
        overview:
            "PT Sinar Oto Sumatera is a car dealership based in Medan, North Sumatra. They needed a simple website to display their vehicle inventory so customers can browse available cars online before visiting the showroom.",
        challenge:
            "Most inquiries came through phone calls and walk-ins. Prospective buyers had no single place to see the car listings, photos, and specs, which slowed down the sales process.",
        solution:
            "We built a mobile-friendly showroom website with car listings, photo galleries, and detailed specs for each vehicle. Customers can browse the inventory and contact the dealer directly via WhatsApp.",
        outcomes: [
            "A single page that displays all available cars with photos and specs",
            "Car listings are easy to browse on mobile phones",
            "Direct WhatsApp contact for quicker sales inquiries",
        ],
        techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
        serviceSlug: "build-applications",
    },
    {
        id: "p11",
        slug: "haltev-otomotif",
        clientName: "CV Bahtera Motor Sulawesi",
        title: "Automotive Dealer Portal",
        subtitle: "A dealer login portal for managing automotive inventory.",
        category: "Web Platform",
        tags: ["OTOMOTIF", "Sistem Dealer", "Portal"],
        platforms: ["web"],
        liveUrl: "https://haltev-otomotif.vercel.app/login",
        image: "/images/portfolio_otomotif_portal_1795856883500.png",
        year: "2026",
        industry: "Otomotif Sulawesi",
        impactMetric: "Secure dealer access to inventory management",
        overview:
            "CV Bahtera Motor Sulawesi is an automotive dealer based in Makassar, South Sulawesi. They needed a login portal where their sales team can access and manage vehicle inventory and customer leads online.",
        challenge:
            "Inventory data was kept on paper and spreadsheets, making it hard for the sales team to check stock and follow up with customers quickly.",
        solution:
            "We created a dealer portal with a secure login, vehicle inventory management, and customer lead tracking. The sales team can now check stock and update customer information from any device.",
        outcomes: [
            "Secure login portal for the sales team",
            "Vehicle inventory accessible online from any device",
            "Faster customer follow-up with digital lead tracking",
        ],
        techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
        serviceSlug: "build-applications",
    },
];

/** Add only real, client-approved quotes. The home page hides the section while this is empty. */
export const TESTIMONIALS: TestimonialItem[] = [];

export const TEAM_MEMBERS: TeamMember[] = [
    {
        id: "m1",
        group: "leadership",
        name: "Abdu Halim Wibowo",
        role: "CEO of Haltev",
        initials: "AH",
    },
    {
        id: "m2",
        group: "engineering",
        name: "Vanya Mayazura Puspitaningrum",
        role: "Lead Project Engineer",
        initials: "VM",
        experience: "5 years of experience",
    },
    {
        id: "m3",
        group: "engineering",
        name: "Andrea Suryatanaya",
        role: "Product AI Engineer",
        initials: "AS",
        experience: "5 years of experience",
    },
    {
        id: "m4",
        group: "engineering",
        name: "Akhmad Fadilla Akbar",
        role: "Fullstack Engineer",
        initials: "AF",
        experience: "5 years of experience",
    },
];
