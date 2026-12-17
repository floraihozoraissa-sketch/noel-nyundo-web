import {
  Cross,
  Flag,
  Globe,
  GraduationCap,
  Shield,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'

// Homepage content data.
//
// Verified information from Statut du Centre Scolaire Noël Nyundo (December 2019).
// Statistics remain placeholders pending official school data.

export const hero = {
  title: 'Nurturing Faith.\nInspiring Excellence.\nBuilding Patriots.',
  description:
    'Providing a holistic Catholic education that empowers students to lead with integrity, achieve academic mastery, and serve their nation with pride.',
  primaryCta: { label: 'Apply for admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Discover Our School', to: '/about' },
  bgImage: '/images/home/hero_image.jpg',
}

// Statistics shown on the dark navy strip below the hero, in Figma order.
// Figures remain UNVERIFIED placeholders pending official data (except years).
export const statistics = [
  {
    icon: Users,
    value: '—',
    label: 'Students',
    unit: 'Data pending',
    placeholder: true,
  },
  {
    icon: Shield,
    value: '5+',
    label: 'Years of Excellence',
    placeholder: false,
  },
  {
    icon: GraduationCap,
    value: '—',
    label: 'PLE Pass Rate',
    unit: 'Data pending',
    placeholder: true,
  },
  {
    icon: Globe,
    value: '—',
    label: 'Alumni Worldwide',
    unit: 'Data pending',
    placeholder: true,
  },
]

// Principal / school message.
export const principalMessage = {
  name: 'Monseigneur Anaclet MWUMVANEZA',
  title: 'Bishop and Legal Representative of the Diocese of Nyundo',
  body: [
    'Welcome to C.S Noel Nyundo. Our institution stands as a beacon of rigor and spiritual growth. We believe that education is not merely the acquisition of knowledge, but the formation of character.',
    'Inspired by our motto: Faith, Excellence, Patriotism, we strive to create an environment where every student feels valued and prepared to contribute meaningfully to our nation.',
    'I invite you to explore our campus and discover the transformative journey that awaits your child here at Nyundo.',
  ],
  cta: { label: 'Read Full Message', to: '/about' },
  image: '/images/about/founder.jpg',
}

// Core pillars (Motto: FAITH, EXCELLENCE, PATRIOTISM).
// Descriptions match Figma design wording exactly.
export const pillars = [
  {
    icon: Cross,
    title: 'Faith',
    description: 'Deepening spiritual roots through Catholic traditions and daily prayer.',
    link: { label: 'Learn More', to: '/about' },
  },
  {
    icon: Trophy,
    title: 'Excellence',
    description: 'Striving for the highest score in academics, sports and arts.',
    link: { label: 'Learn More', to: '/about' },
  },
  {
    icon: Flag,
    title: 'Patriotism',
    description: 'Cultivating a sense of duty and love for our country.',
    link: { label: 'Learn More', to: '/about' },
  },
]

// Why Families Choose Us cards.
// Descriptions match Figma design wording exactly.
export const whyChooseCards = [
  {
    title: 'Catholic Education',
    description: 'Nurturing spiritual growth through strong Catholic values and traditions.',
    image: '/images/gallery/faith_prayer_4.jpg',
  },
  {
    title: 'Qualified Teachers',
    description: 'Our staff are highly trained professionals dedicated to every child’s success.',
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
// Only 3 images are shown on the homepage per Figma design.
export const galleryImages = [
  { src: '/images/gallery/campus_4.jpg', alt: 'C.S. Noël Nyundo School campus grounds' },
  { src: '/images/gallery/academics_classroom_3.jpg', alt: 'Students engaged in classroom learning' },
  { src: '/images/gallery/faith_prayer_4.jpg', alt: 'Students attending Catholic mass' },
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