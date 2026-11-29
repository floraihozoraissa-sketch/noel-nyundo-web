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
  title: 'Nurturing Faith.\nInspiring Excellence.\nBuilding Patriots.',
  description:
    'A Catholic primary and secondary school in Rugerero Sector, Rubavu District, Western Province, Rwanda. We provide quality education rooted in Christian values, fostering academic excellence, character development, and service to the community.',
  primaryCta: { label: 'Apply for Admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Discover the School', to: '/about' },
  bgImage: '/images/home/hero_image.jpg',
}

// Statistics shown on the dark navy strip below the hero.
// All figures are UNVERIFIED placeholders pending official data.
export const statistics = [
  {
    icon: Users,
    value: '—',
    label: 'Students',
    unit: 'Data pending',
    placeholder: true,
  },
  {
    icon: GraduationCap,
    value: '—',
    label: 'Pass Rate',
    unit: 'Data pending',
    placeholder: true,
  },
  {
    icon: Globe,
    value: '—',
    label: 'Alumni',
    unit: 'Data pending',
    placeholder: true,
  },
  {
    icon: Badge,
    value: '5+',
    label: 'Years of Existence',
    placeholder: false,
  },
]

// Principal / school message.
export const principalMessage = {
  name: 'Monseigneur Anaclet MWUMVANEZA',
  title: 'Bishop and Legal Representative of the Diocese of Nyundo',
  body: [
    'Centre Scolaire Noël Nyundo was founded to meet the needs of parents in the surrounding area for a school providing quality education.',
    'Our mission is to contribute to national and regional development by providing quality education at nursery, primary and secondary levels, in a Christian orientation.',
    'We aim for excellence in intellectual formation and education of conscience, integrating the physical, affective, intellectual, moral and spiritual dimensions of each student.',
  ],
  cta: { label: 'Read Full Message', to: '/about' },
  image: '/images/about/founder.jpg',
}

// Core pillars (Motto: FAITH, EXCELLENCE, PATRIOTISM).
export const pillars = [
  {
    icon: Cross,
    title: 'Faith',
    description: 'An education rooted in Christian values and spiritual formation.',
  },
  {
    icon: Trophy,
    title: 'Excellence',
    description: 'Striving for the highest standards in teaching, sports and the arts.',
  },
  {
    icon: Flag,
    title: 'Patriotism',
    description: 'Cultivating a sense of duty and love for the Rwandan homeland.',
  },
]

// Why Families Choose Us cards.
export const whyChooseCards = [
  {
    title: 'Catholic Education',
    description: 'Nurturing spiritual growth through strong Christian values and traditions.',
    image: '/images/gallery/faith_prayer_4.jpg',
  },
  {
    title: 'Qualified Teachers',
    description: 'Our staff are highly trained professionals dedicated to every child\'s success.',
    image: '/images/gallery/academics_classroom_3.jpg',
  },
  {
    title: 'Strong Discipline',
    description: 'Cultivating character and responsibility through clear guidelines and mentorship.',
    image: '/images/gallery/community_debate_3.jpg',
  },
  {
    title: 'Academic Performance',
    description: 'Committed to quality education and strong national examination results.',
    image: '/images/gallery/academics_classroom_2.jpg',
  },
]

// Latest announcements. Only verified notices from the existing notices system.
export const announcements = [
  {
    id: '1',
    tag: 'OFFICIAL NOTICE',
    tagColor: 'bg-school-navy',
    date: 'May 19, 2026',
    title: 'End of Term 2 Examination Timetable',
    body: 'The examination timetable has been published. Please check and prepare accordingly.',
    cta: { label: 'Read More', to: '/notices/1' },
    placeholder: false,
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
  primaryCta: { label: 'Apply for Admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Schedule a Visit', to: '/contact' },
}

// Map section.
export const mapSection = {
  title: 'Locate Us on Google Maps!',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centre+Scolaire+No%C3%ABl+Nyundo+Rugerero+Rubavu+Rwanda',
}

// Admissions announcement bar.
export const announcementBar = {
  label: 'ADMISSIONS OPEN',
  message: 'Applications are now open for Nursery to Primary 6. Apply today.',
  link: '/admissions/apply',
}

export type { LucideIcon }