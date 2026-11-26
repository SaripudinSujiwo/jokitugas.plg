import {
  FileText,
  FileEdit,
  Presentation,
  Network,
  PenTool,
  Languages,
  Palette,
  BookOpen,
  User,
  Award,
  Lightbulb,
  Video,
  CheckCircle2,
  BarChart,
  Target,
  ShieldCheck,
  Clock,
  MessageSquare,
  Users,
  Send,
  type LucideIcon,
} from 'lucide-react';

export const BRAND = {
  name: 'JokiTugas.plg',
  tagline: 'Teman Setia Tugas Anda',
  description:
    'Platform terpercaya untuk bantuan tugas akademik dengan kualitas tinggi, pengerjaan tepat waktu, dan kerahasiaan data 100% terjaga.',
} as const;

export const CONTACTS = {
  whatsappNumber: '6281271267286',
  whatsappDisplay: '0812-7126-7286',
  whatsappUrl: 'https://wa.me/6281271267286',
  email: 'saripudinsujiwo@gmail.com',
  emailUrl: 'mailto:saripudinsujiwo@gmail.com',
  instagramHandle: '@jokintugas.plg',
  instagramUrl: 'https://instagram.com/jokintugas.plg',
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return CONTACTS.whatsappUrl;
  return `${CONTACTS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Layanan', href: '#services' },
  { label: 'Cara Kerja', href: '#how-it-works' },
  { label: 'Testimoni', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export type ServiceCategory =
  | 'Semua'
  | 'Penulisan & Akademik'
  | 'Desain & Multimedia'
  | 'Teknis & Khusus';

export type CategoryTone = 'blue' | 'indigo' | 'sky' | 'emerald';

export interface ServiceItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'Semua'>;
  tone: CategoryTone;
  poster: string;
  posterAlt: string;
  popular?: boolean;
}

const SERVICE_POSTER_BASE = `${import.meta.env.BASE_URL}images/services/`;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Semua',
  'Penulisan & Akademik',
  'Desain & Multimedia',
  'Teknis & Khusus',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'makalah-artikel',
    icon: FileText,
    title: 'Makalah & Artikel',
    description: 'Penulisan makalah akademik, artikel ilmiah, dan jurnal',
    category: 'Penulisan & Akademik',
    tone: 'blue',
    poster: `${SERVICE_POSTER_BASE}makalah-artikel.webp`,
    posterAlt: 'Poster layanan penulisan Makalah & Artikel akademik JokiTugas.plg',
    popular: true,
  },
  {
    id: 'laporan-magang',
    icon: FileEdit,
    title: 'Laporan Magang',
    description: 'Penyusunan laporan magang dan PKL yang berkualitas',
    category: 'Penulisan & Akademik',
    tone: 'blue',
    poster: `${SERVICE_POSTER_BASE}laporan-magang.webp`,
    posterAlt: 'Poster layanan penyusunan Laporan Magang dan PKL JokiTugas.plg',
  },
  {
    id: 'powerpoint',
    icon: Presentation,
    title: 'PowerPoint (PPT)',
    description: 'Desain presentasi menarik dan profesional',
    category: 'Desain & Multimedia',
    tone: 'sky',
    poster: `${SERVICE_POSTER_BASE}powerpoint.webp`,
    posterAlt: 'Poster layanan desain presentasi PowerPoint (PPT) modern JokiTugas.plg',
    popular: true,
  },
  {
    id: 'cisco-packet-tracer',
    icon: Network,
    title: 'Cisco Packet Tracer',
    description: 'Simulasi jaringan dan konfigurasi perangkat',
    category: 'Teknis & Khusus',
    tone: 'indigo',
    poster: `${SERVICE_POSTER_BASE}cisco-packet-tracer.webp`,
    posterAlt: 'Poster layanan simulasi jaringan Cisco Packet Tracer JokiTugas.plg',
    popular: true,
  },
  {
    id: 'tugas-tulis-tangan',
    icon: PenTool,
    title: 'Tugas Tulis Tangan',
    description: 'Penulisan tugas dengan tulisan tangan yang rapi',
    category: 'Teknis & Khusus',
    tone: 'indigo',
    poster: `${SERVICE_POSTER_BASE}tugas-tulis-tangan.webp`,
    posterAlt: 'Poster layanan Tugas Tulis Tangan rapi dan terstruktur JokiTugas.plg',
  },
  {
    id: 'tugas-bahasa-arab',
    icon: Languages,
    title: 'Tugas Bahasa Arab',
    description: 'Bantuan tugas bahasa Arab dan terjemahan',
    category: 'Teknis & Khusus',
    tone: 'indigo',
    poster: `${SERVICE_POSTER_BASE}bahasa-arab.webp`,
    posterAlt: 'Poster layanan bantuan Tugas Bahasa Arab dan terjemahan JokiTugas.plg',
  },
  {
    id: 'desain-web-sosmed',
    icon: Palette,
    title: 'Desain Web / Feed Sosial Media',
    description: 'Desain website dan konten media sosial',
    category: 'Desain & Multimedia',
    tone: 'sky',
    poster: `${SERVICE_POSTER_BASE}web-food-social.webp`,
    posterAlt: 'Poster layanan Desain Web dan Feed Sosial Media JokiTugas.plg',
  },
  {
    id: 'latihan-soal',
    icon: BookOpen,
    title: 'Latihan Soal & Pembahasan',
    description: 'Pembuatan soal latihan dengan pembahasan lengkap',
    category: 'Teknis & Khusus',
    tone: 'indigo',
    poster: `${SERVICE_POSTER_BASE}latihan-soal.webp`,
    posterAlt: 'Poster layanan Latihan Soal dan Pembahasan langkah demi langkah JokiTugas.plg',
  },
  {
    id: 'essay',
    icon: FileText,
    title: 'Essay',
    description: 'Penulisan essay akademik dan kreatif',
    category: 'Penulisan & Akademik',
    tone: 'blue',
    poster: `${SERVICE_POSTER_BASE}essay.webp`,
    posterAlt: 'Poster layanan penulisan Essay akademik dan kreatif JokiTugas.plg',
  },
  {
    id: 'resume-cv',
    icon: User,
    title: 'Resume & CV',
    description: 'Pembuatan CV dan resume yang menarik',
    category: 'Desain & Multimedia',
    tone: 'sky',
    poster: `${SERVICE_POSTER_BASE}resume-cv.webp`,
    posterAlt: 'Poster layanan pembuatan Resume dan CV profesional JokiTugas.plg',
  },
  {
    id: 'karya-tulis-ilmiah',
    icon: Award,
    title: 'Karya Tulis Ilmiah',
    description: 'Penyusunan KTI untuk berbagai keperluan',
    category: 'Penulisan & Akademik',
    tone: 'blue',
    poster: `${SERVICE_POSTER_BASE}karya-tulis-ilmiah.webp`,
    posterAlt: 'Poster layanan penyusunan Karya Tulis Ilmiah (KTI) JokiTugas.plg',
  },
  {
    id: 'proposal',
    icon: Lightbulb,
    title: 'Proposal',
    description: 'Pembuatan proposal penelitian dan bisnis',
    category: 'Penulisan & Akademik',
    tone: 'blue',
    poster: `${SERVICE_POSTER_BASE}proposal.webp`,
    posterAlt: 'Poster layanan pembuatan Proposal penelitian dan bisnis JokiTugas.plg',
  },
  {
    id: 'video-animasi',
    icon: Video,
    title: 'Video Animasi',
    description: 'Pembuatan video animasi edukatif dan presentasi',
    category: 'Desain & Multimedia',
    tone: 'sky',
    poster: `${SERVICE_POSTER_BASE}video-animasi.webp`,
    posterAlt: 'Poster layanan pembuatan Video Animasi edukatif dan presentasi JokiTugas.plg',
  },
  {
    id: 'cek-turnitin',
    icon: CheckCircle2,
    title: 'Cek Turnitin',
    description: 'Pengecekan plagiarisme dengan Turnitin',
    category: 'Teknis & Khusus',
    tone: 'emerald',
    poster: `${SERVICE_POSTER_BASE}cek-turnitin.webp`,
    posterAlt: 'Poster layanan Cek Turnitin dan laporan kemiripan dokumen JokiTugas.plg',
  },
  {
    id: 'infografis-poster',
    icon: BarChart,
    title: 'Infografis / Poster Edukasi',
    description: 'Desain infografis dan poster edukatif',
    category: 'Desain & Multimedia',
    tone: 'sky',
    poster: `${SERVICE_POSTER_BASE}infografis.webp`,
    posterAlt: 'Poster layanan desain Infografis dan Poster Edukasi JokiTugas.plg',
  },
];

export interface TrustPillar {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    icon: ShieldCheck,
    title: '100% Rahasia',
    subtitle: 'Privasi Terjamin',
    description:
      'Privasi dan kerahasiaan data klien adalah prioritas utama tanpa pernah dibagikan ke pihak ketiga.',
    metric: '100%',
  },
  {
    icon: Clock,
    title: 'Fast Response & Tepat Waktu',
    subtitle: 'Siap Deadline Ketat',
    description:
      'Respons cepat untuk kebutuhan tugas dan pengerjaan sesuai deadline yang telah disepakati.',
    metric: '24/7',
  },
  {
    icon: Award,
    title: 'Profesional',
    subtitle: 'Tim Berpengalaman',
    description:
      'Dikerjakan tim berpengalaman lintas bidang studi dengan standar profesional dan track record terpercaya.',
    metric: '15+',
  },
  {
    icon: Target,
    title: 'Fokus Kualitas',
    subtitle: 'Standar Akademik',
    description:
      'Setiap tugas dikerjakan dari nol dengan standar akademik tinggi, bebas plagiarisme, plus revisi gratis.',
    metric: '2x',
  },
];

export interface TrustStat {
  value: string;
  label: string;
  detail: string;
}

export const TRUST_STATS: TrustStat[] = [
  {
    value: '15+',
    label: 'Layanan Akademik',
    detail: 'Makalah, Coding, PPT, Cisco hingga Turnitin',
  },
  {
    value: '100%',
    label: 'Privasi Terjaga',
    detail: 'Identitas & file tugas aman sepenuhnya',
  },
  {
    value: '2x',
    label: 'Gratis Revisi',
    detail: 'Sesuai instruksi awal agar hasil maksimal',
  },
  {
    value: 'DP 50%',
    label: 'Pembayaran Fleksibel',
    detail: 'Transfer bank, e-wallet, pelunasan saat selesai',
  },
];

export interface WorkflowStep {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  highlight: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Kirim Detail Tugas',
    description:
      'Hubungi kami via WhatsApp dan kirimkan detail tugas beserta deadline yang diinginkan',
    highlight: 'Konsultasi & estimasi harga gratis',
  },
  {
    number: '02',
    icon: Users,
    title: 'Tim Kami Kerjakan',
    description:
      'Tim profesional kami akan mengerjakan tugas sesuai dengan standar akademik yang tinggi',
    highlight: 'Orisinal dari nol & progres terpantau',
  },
  {
    number: '03',
    icon: Send,
    title: 'Tugas Dikirim',
    description:
      'Hasil tugas akan dikirim melalui WhatsApp atau email sesuai deadline yang disepakati',
    highlight: 'Gratis revisi maks. 2x sesuai instruksi',
  },
];

export interface TestimonialItem {
  name: string;
  initials: string;
  role: string;
  service: string;
  content: string;
  rating: number;
  avatarTone: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Sarah Putri',
    initials: 'SP',
    role: 'Mahasiswa Universitas Indonesia',
    service: 'Makalah Akademik',
    content:
      'Alhamdulillah tugas makalahnya bagus banget! Sesuai deadline dan hasilnya memuaskan. Tim JokiTugas.plg sangat profesional dan responsif.',
    rating: 5,
    avatarTone: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'Ahmad Rizki',
    initials: 'AR',
    role: 'Mahasiswa IT Telkom',
    service: 'Cisco Packet Tracer & Coding',
    content:
      'Cisco Packet Tracer dan coding assignment dikerjakan dengan sangat baik. Penjelasannya juga detail dan mudah dipahami. Recommended!',
    rating: 5,
    avatarTone: 'from-indigo-600 to-blue-500',
  },
  {
    name: 'Indira Sari',
    initials: 'IS',
    role: 'Mahasiswa Pascasarjana UGM',
    service: 'Proposal Tesis',
    content:
      'Bantuan untuk proposal tesis sangat membantu. Penelitian yang mendalam dan sesuai dengan standar akademik. Terima kasih banyak!',
    rating: 5,
    avatarTone: 'from-sky-600 to-blue-700',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'revisi',
    question: 'Apakah revisi bisa dilakukan?',
    answer:
      'Ya, kami menyediakan revisi gratis sesuai dengan instruksi awal. Revisi dapat dilakukan maksimal 2 kali untuk memastikan hasil sesuai dengan harapan Anda.',
  },
  {
    id: 'orisinalitas',
    question: 'Apakah tugas dijamin orisinal?',
    answer:
      'Tentu saja! Semua tugas dikerjakan dari nol dan dijamin bebas plagiarisme. Kami juga menyediakan layanan pengecekan Turnitin untuk memastikan originalitas.',
  },
  {
    id: 'durasi',
    question: 'Berapa lama pengerjaan tugas?',
    answer:
      'Waktu pengerjaan bervariasi tergantung kompleksitas tugas. Umumnya 1-7 hari kerja. Untuk tugas urgent, kami juga melayani dengan tambahan biaya express.',
  },
  {
    id: 'pembayaran',
    question: 'Bagaimana sistem pembayaran?',
    answer:
      'Pembayaran dapat dilakukan via transfer bank, e-wallet, atau aplikasi pembayaran digital. Sistem pembayaran fleksibel dengan DP 50% di awal dan pelunasan setelah tugas selesai.',
  },
  {
    id: 'keamanan-data',
    question: 'Apakah data saya aman?',
    answer:
      'Keamanan dan kerahasiaan data klien adalah prioritas utama kami. Semua informasi dijaga ketat dan tidak akan dibagikan kepada pihak ketiga.',
  },
  {
    id: 'bidang-studi',
    question: 'Bidang studi apa saja yang dilayani?',
    answer:
      'Kami melayani hampir semua bidang studi mulai dari Teknik, Ekonomi, Hukum, Pendidikan, Kesehatan, IT, Sosial, hingga Sains dan banyak lagi.',
  },
];
