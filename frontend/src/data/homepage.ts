import {
  Badge,
  Cross,
  Flag,
  Globe,
  GraduationCap,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'

// Homepage content data.
//
// Verified information from Statut du Centre Scolaire Noël Nyundo (December 2019).
// Statistics remain placeholders pending official school data.

export const hero = {
  eyebrow: 'Centre Scolaire Noël Nyundo',
  title: 'Foi.\nExcellence.\nPatriotisme.',
  description:
    'Éducation pour un développement intégral des enfants et des jeunes dans une orientation chrétienne. Niveaux maternel, primaire et secondaire.',
  primaryCta: { label: 'Admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Découvrir l\'École', to: '/about' },
  bgImage: '/images/home/hero_image.jpg',
}

// Statistics shown on the dark navy strip below the hero.
// All figures are UNVERIFIED placeholders pending official data.
export const statistics = [
  {
    icon: Users,
    value: '—',
    label: 'Élèves',
    unit: 'Données en attente',
    placeholder: true,
  },
  {
    icon: GraduationCap,
    value: '—',
    label: 'Taux de réussite',
    unit: 'Données en attente',
    placeholder: true,
  },
  {
    icon: Globe,
    value: '—',
    label: 'Anciens élèves',
    unit: 'Données en attente',
    placeholder: true,
  },
  {
    icon: Badge,
    value: '5+',
    label: 'Années d\'existence',
    placeholder: false,
  },
]

// Principal / school message.
export const principalMessage = {
  name: 'Monseigneur Anaclet MWUMVANEZA',
  title: 'Évêque et Représentant Légal du Diocèse de Nyundo',
  signatureLabel: 'SIGNATURE OFFICIELLE',
  body: [
    'Le Centre Scolaire Noël de Nyundo a été fondé pour répondre aux besoins des parents de la zone environnante d\'avoir une école assurant une éducation de qualité.',
    'Notre mission est de contribuer au développement national et régional en dispensant une éducation de qualité aux niveaux maternel, primaire et secondaire, dans une orientation chrétienne.',
    'Nous visons l\'excellence dans la formation intellectuelle et l\'éducation de la conscience, en intégrant les dimensions physiques, affectives, intellectuelles, morales et spirituelles de chaque élève.',
  ],
  cta: { label: 'Lire le Message Complet', to: '/about' },
  image: '/images/home/hero_image.jpg',
}

// Core pillars (Devise: FOI, EXCELLENCE, PATRIOTISME).
export const pillars = [
  {
    icon: Cross,
    title: 'Foi',
    description: 'Une éducation ancrée dans les valeurs chrétiennes et la formation spirituelle.',
  },
  {
    icon: Trophy,
    title: 'Excellence',
    description: 'Viser les plus hauts standards dans l\'enseignement, le sport et les arts.',
  },
  {
    icon: Flag,
    title: 'Patriotisme',
    description: 'Cultiver le sens du devoir et l\'amour pour la patrie rwandaise.',
  },
]

// Why Families Choose Us cards.
export const whyChooseCards = [
  {
    title: 'Catholic Education',
    description: 'Nurturing spiritual growth through strong Catholic values and traditions.',
    image: '/images/gallery/faith_prayer_4.jpg',
  },
  {
    title: 'Qualified Teachers',
    description: 'Our staff are highly trained professionals dedicated to every child\u2019s success.',
    image: '/images/gallery/academics_classroom_3.jpg',
  },
  {
    title: 'Strong Discipline',
    description: 'Cultivating character and responsibility through clear guidelines and mentorship.',
    image: '/images/gallery/community_debate_3.jpg',
  },
  {
    title: 'Excellent Academic Performance',
    description: 'Consistently achieving top marks in national examinations and PLE.',
    image: '/images/gallery/academics_classroom_2.jpg',
  },
]

// Latest announcements. All dates and content are UNVERIFIED placeholders.
export const announcements = [
  {
    id: '1',
    tag: 'OFFICIAL NOTICE',
    tagColor: 'bg-school-navy',
    date: 'May 19, 2026',
    title: 'End of Term 2\nExamination Timetable',
    body: 'The examination timetable has been published. Please check and prepare accordingly.',
    cta: { label: 'Read More', to: '/notices/1' },
    placeholder: true,
  },
  {
    id: '2',
    tag: 'ALUMNI',
    tagColor: 'bg-[#2E7D32]',
    date: '[Date TBD]',
    title: '[Announcement Title TBD]',
    body: 'Official alumni information will be added here once confirmed.',
    cta: { label: 'Read More', to: '/notices/2' },
    placeholder: true,
  },
  {
    id: '3',
    tag: 'UPCOMING EVENT',
    tagColor: 'bg-[#4580D9]',
    date: '[Date TBD]',
    title: '[Event Title TBD]',
    body: 'Official event information will be added here once confirmed.',
    cta: { label: 'Read More', to: '/notices/3' },
    placeholder: true,
  },
  {
    id: '4',
    tag: 'ADMISSIONS',
    tagColor: 'bg-school-gold',
    date: '[Date TBD]',
    title: '[Admissions Title TBD]',
    body: 'Official admissions information will be added here once confirmed.',
    cta: { label: 'Read More', to: '/admissions' },
    placeholder: true,
  },
]

// School Life gallery images.
export const galleryImages = [
  { src: '/images/gallery/campus_4.jpg', alt: 'C.S. Noël Nyundo School campus grounds' },
  { src: '/images/gallery/academics_classroom_3.jpg', alt: 'Students engaged in classroom learning' },
  { src: '/images/gallery/faith_prayer_4.jpg', alt: 'Students attending Catholic mass' },
  { src: '/images/gallery/sports_athletics_3.jpg', alt: 'Students playing in the school playground' },
  { src: '/images/gallery/arts_music_3.jpg', alt: 'Nursery children in creative arts area' },
  { src: '/images/gallery/community_assembly_3.jpg', alt: 'Nursery children sharing breakfast together' },
]

// Final CTA banner.
export const finalCta = {
  title: 'Ready to Shape Your Future?',
  description: 'Join a community where faith, knowledge and character come together.',
  primaryCta: { label: 'Apply for admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Schedule a Visit', to: '/contact' },
}

// Map section.
export const mapSection = {
  title: 'Locate Us on Google Maps!',
  image: '/images/gallery/campus_4.jpg',
}

export type { LucideIcon }