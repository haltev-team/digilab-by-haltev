/**
 * Indonesian translations for the data in siteConfig.ts.
 * English stays in siteConfig.ts (the base); this file only holds the ID overlay,
 * and the `localize*` helpers return the right version for the active language.
 */
import {
    IMPACT_STATS,
    PortfolioProject,
    SERVICES,
    ServiceItem,
    SITE_CONFIG,
    TeamMember,
    TestimonialItem,
} from "../data/siteConfig";
import type { Lang } from "./lang";

type ProjectTranslation = Pick<
    PortfolioProject,
    "subtitle" | "industry" | "impactMetric" | "overview" | "challenge" | "solution" | "outcomes" | "tags"
> & { title?: string };

const PROJECTS_ID: Record<string, ProjectTranslation> = {
    "roti-tulus-bakery-landing-page": {
        title: "Landing Page Roti Tulus Bakery",
        subtitle: "Etalase online yang hangat untuk toko roti rumahan.",
        tags: ["UMKM", "Makanan & Roti", "Landing Page"],
        industry: "UMKM Makanan & Minuman",
        impactMetric: "Cukup satu link untuk dibagikan, tidak lagi hanya dari mulut ke mulut",
        overview:
            'Roti Tulus membuat roti dengan tangan di Metland Cibitung, dengan janji sederhana: "Lembutnya sampai ♥". Kami membuat landing page yang menampilkan kehangatan itu, mulai dari layar loading "menyiapkan adonan" yang lucu hingga bagian paling akhir.',
        challenge:
            "Sebagian besar pesanan datang dari mulut ke mulut dan chat pribadi. Pelanggan baru tidak punya satu tempat untuk mengenal toko dan tahu cara memesan.",
        solution:
            "Kami mendesain halaman yang nyaman dibuka di ponsel, dengan foto produk yang menggugah selera dan cara pesan yang jelas, sehingga cukup satu link untuk dibagikan di grup WhatsApp dan media sosial.",
        outcomes: [
            "Satu link yang menampilkan toko, produk, dan cara memesan",
            "Cerita roti buatan tangan langsung terlihat sejak layar pertama",
            "Dibuat untuk pelanggan yang menemukan toko lewat ponsel",
        ],
    },
    "aryati-eyewear-landing-page": {
        title: "Toko Online & Virtual Mirror Aryati Eyewear",
        subtitle: "Katalog kacamata yang stylish, bisa dicoba langsung pakai kamera sendiri.",
        tags: ["UMKM", "Fashion & Kacamata", "Landing Page"],
        industry: "UMKM Ritel & Kacamata",
        impactMetric: "Coba frame dari rumah, lalu pesan lewat WhatsApp",
        overview:
            "Aryati Eyewear membuat frame buatan tangan dalam jumlah terbatas. Kami membangun toko online yang terasa seperti butik, lengkap dengan koleksi pilihan, lookbook, dan Virtual Mirror yang memungkinkan pembeli mencoba frame lewat kamera mereka sendiri.",
        challenge:
            "Pelanggan ragu membeli kacamata yang tidak bisa dicoba, dan toko di Metland Cibitung, Bekasi hanya bisa melayani pembeli yang datang langsung.",
        solution:
            "Kami mengelompokkan katalog berdasarkan jenis (minus, fashion, kacamata hitam, anti-radiasi, photochromic), lalu menambahkan Virtual Mirror yang tidak pernah mengunggah gambar kamera, keranjang dengan checkout via WhatsApp, serta bagian bantuan untuk pengiriman, retur, ukuran, dan resep lensa.",
        outcomes: [
            "Coba frame secara virtual langsung di browser, tanpa ada yang diunggah",
            "Mudah memilih di antara 9 frame dan 5 jenis lensa",
            "Checkout dari keranjang ke WhatsApp, sesuai kebiasaan belanja orang Indonesia",
        ],
    },
    "happy-learning-mandarin-landing-page": {
        title: "Website Happy Learning Mandarin Center",
        subtitle: "Website pendaftaran yang ceria untuk kelas Mandarin anak, remaja, dan dewasa.",
        tags: ["UMKM", "Pendidikan", "Landing Page"],
        industry: "UMKM Pendidikan",
        impactMetric: "Program, biaya, dan pendaftaran dalam satu halaman yang jelas",
        overview:
            "Happy Learning Mandarin Center di Harapan Indah, Bekasi mengajarkan bahasa Mandarin dengan cara yang menyenangkan. Kami membuat website dengan semangat ceria yang sama, berisi semua yang dibutuhkan orang tua dan pelajar dewasa untuk memilih kelas dan menjadwalkan konsultasi.",
        challenge:
            "Orang tua terus menanyakan hal yang sama soal program, jadwal, dan biaya lewat chat, sehingga tim admin jadi kewalahan.",
        solution:
            'Kami menyusun website sesuai cara orang tua memutuskan: kelas berdasarkan usia (5–12, 13–17, 18+), persiapan ujian HSK/YCT/TOCFL, biaya bulanan yang jelas, galeri foto kelas, dan tombol "Konsultasi Sekarang" yang mudah ditemukan.',
        outcomes: [
            "Biaya setiap program ditampilkan sejak awal",
            "Pilihan kelas yang jelas: reguler, intensif, dan privat",
            "Kontak, jam buka, dan peta lokasi dalam satu tempat",
        ],
    },
    "display-car-haltev": {
        title: "Website Showroom Mobil Display Car",
        subtitle: "Website showroom yang bersih untuk menampilkan inventaris kendaraan.",
        tags: ["OTOMOTIF", "Showroom", "Landing Page"],
        industry: "Otomotif Sumatera",
        impactMetric: "Satu halaman untuk menampilkan semua mobil yang tersedia",
        overview:
            "PT Sinar Oto Sumatera adalah sebuah dealer mobil yang berbasis di Medan, Sumatera Utara. Mereka membutuhkan website sederhana untuk menampilkan inventaris kendaraan mereka sehingga pelanggan dapat meninjau mobil yang tersedia secara online sebelum datang ke showroom.",
        challenge:
            "Sebagian besar pertanyaan datang melalui telepon dan kunjungan langsung. Calon pembeli tidak punya satu tempat untuk melihat daftar mobil, foto, dan spesifikasi, sehingga mempersalahkan proses penjualan.",
        solution:
            "Kami membangun website showroom yang ramah ponsel dengan daftar mobil, galeri foto, dan spesifikasi detail untuk setiap kendaraan. Pelanggan dapat meninjau inventaris dan menghubungi dealer langsung melalui WhatsApp.",
        outcomes: [
            "Satu halaman yang menampilkan semua mobil yang tersedia dengan foto dan spesifikasi",
            "Daftar mobil mudah ditelusuri di ponsel",
            "Kontak langsung lewat WhatsApp untuk pertanyaan penjualan yang lebih cepat",
        ],
    },
    "haltev-otomotif": {
        title: "Portal Dealer Otomotif",
        subtitle: "Portal login dealer untuk mengelola inventaris otomotif.",
        tags: ["OTOMOTIF", "Sistem Dealer", "Portal"],
        industry: "Otomotif Sulawesi",
        impactMetric: "Akses dealer yang aman untuk manajemen inventaris",
        overview:
            "CV Bahtera Motor Sulawesi adalah dealer otomotif yang berbasis di Makassar, Sulawesi Selatan. Mereka membutuhkan portal login tempat tim penjualan dapat mengakses dan mengelola inventaris kendaraan serta calon pelanggan secara online.",
        challenge:
            "Data inventaris disimpan di kertas dan spreadsheet, sehingga sulit bagi tim penjualan untuk memeriksa stok dan menutup calon pelanggan dengan cepat.",
        solution:
            "Kami membuat portal dealer dengan login aman, manajemen inventaris kendaraan, dan pelacakan calon pelanggan. Tim penjualan sekarang dapat memeriksa stok dan memperbarui informasi pelanggan dari mana saja.",
        outcomes: [
            "Portal login yang aman bagi tim penjualan",
            "Inventaris kendaraan dapat diakses secara online dari setiap perangkat",
            "Penanganan pelanggan yang lebih cepat dengan pelacakan calon pelanggan digital",
        ],
    },
};

const TESTIMONIALS_ID: Record<string, Pick<TestimonialItem, "role" | "quote">> = {};

const STATS_ID: Record<string, { label: string; description: string }> = {
    projects: { label: "Proyek", description: "Proyek yang selesai dengan hasil memuaskan." },
    clients: { label: "Klien", description: "Klien yang sudah bekerja sama dengan kami." },
    downloads: { label: "Juta", description: "Total unduhan dari semua aplikasi mobile yang kami buat." },
    ratings: { label: "Rating Store", description: "Rating rata-rata di App Store dan Google Play." },
    retention: { label: "Kembali Lagi", description: "klien kami kembali bekerja sama dengan kami." },
};

const TEAM_ID: Record<string, Partial<Pick<TeamMember, "role" | "experience">>> = {
    m1: { role: "CEO Haltev" },
    m2: { experience: "Pengalaman 5 tahun" },
    m3: { experience: "Pengalaman 5 tahun" },
    m4: { experience: "Pengalaman 5 tahun" },
};

const SITE_ID = {
    tagline: "Kami membantu Anda dalam membangun produk digital yang dibutuhkan bisnis Anda",
    heroDescription:
        "Haltev membantu perusahaan tumbuh bersama teknologi. Kami memberi saran teknologi yang jujur, serta mendesain, membuat, dan meredesign aplikasi dan website yang nyaman dipakai.",
    footerStatement:
        "Kami ingin setiap klien sukses dalam jangka panjang, lewat saran yang jujur dan produk digital yang benar-benar bekerja.",
    hqTitle: "Kantor Pusat - Jakarta Selatan",
    whatsappPrefill:
        "Halo Digilab by Haltev, saya ingin berdiskusi tentang konsultasi teknologi, atau pembuatan produk digital.",
};

const SITE_EN_PREFILL =
    "Hello Digilab by Haltev, I would like to talk about technology consulting, or building a digital product.";

export function localizeProject(project: PortfolioProject, lang: Lang): PortfolioProject {
    if (lang === "en") return project;
    const tr = PROJECTS_ID[project.slug];
    if (!tr) return project;
    return { ...project, ...tr, title: tr.title ?? project.title };
}

export function localizeProjects(projects: PortfolioProject[], lang: Lang): PortfolioProject[] {
    return projects.map((p) => localizeProject(p, lang));
}

export function localizeService(service: ServiceItem, lang: Lang): ServiceItem {
    if (lang === "en") return service;
    const id = service.id;
    return {
        ...service,
        title: id.title,
        shortTitle: id.shortTitle,
        summary: id.summary,
        description: id.description,
        deliverables: id.deliverables,
        metricsHighlight: id.metricsHighlight,
        process: service.process.map((phase, index) => ({
            ...phase,
            title: id.process[index]?.title ?? phase.title,
            detail: id.process[index]?.detail ?? phase.detail,
        })),
    };
}

export function localizeServices(lang: Lang): ServiceItem[] {
    return SERVICES.map((s) => localizeService(s, lang));
}

export function localizeTestimonial(item: TestimonialItem, lang: Lang): TestimonialItem {
    if (lang === "en") return item;
    const tr = TESTIMONIALS_ID[item.id];
    return tr ? { ...item, ...tr } : item;
}

export function localizeStats(lang: Lang): typeof IMPACT_STATS {
    if (lang === "en") return IMPACT_STATS;
    return IMPACT_STATS.map((stat) => ({ ...stat, ...(STATS_ID[stat.id] ?? {}) }));
}

export function localizeTeamMember(member: TeamMember, lang: Lang): TeamMember {
    if (lang === "en") return member;
    const tr = TEAM_ID[member.id];
    return tr ? { ...member, ...tr } : member;
}

export function localizeSite(lang: Lang) {
    if (lang === "en") {
        return {
            tagline: SITE_CONFIG.tagline,
            heroDescription: SITE_CONFIG.heroDescription,
            footerStatement: SITE_CONFIG.footerStatement,
            hqTitle: SITE_CONFIG.contact.hqTitle,
            whatsappPrefill: SITE_EN_PREFILL,
        };
    }
    return SITE_ID;
}
