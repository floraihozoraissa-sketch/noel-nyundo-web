// About page content data.
//
// Verified information from Statut du Centre Scolaire Noël Nyundo (December 2019).
// Founding date: 10 December 2019. Legal representative: Monseigneur Anaclet MWUMVANEZA.

export const aboutHero = {
  badge: 'SINCE 2019',
  title: 'About C. S Noël Nyundo',
  subtitle: 'Growing Faith, Knowledge, and Responsible Citizens for Rwanda.',
  bgImage: '/images/about/hero_image.jpg',
  badgePlaceholder: false,
}

// Heritage block ("A Legacy of Excellence").
//
// NOTE: The Figma reference shows "SINCE 2016" as the hero badge and
// "11+ YEARS OF HISTORY" as the stat card. These conflict with the verified
// founding date of 10 December 2019 ("5+ YEARS OF EXISTENCE"). Staff
// verification is required before publishing either set of figures.
//
// Verified figures are used for the timeline body text (founding by
// Monseigneur Anaclet MWUMVANEZA, Catholic Diocese of Nyundo). The hero
// badge and stat card figures match Figma but are flagged unverified.

export const heritage = {
  badge: 'Our Heritage',
  heading: 'A Legacy of Excellence',
  image: '/images/gallery/graduation2.jpg',
  imageAlt: 'Graduating students in caps and gowns',
  statCard: {
    number: '5+',
    label: 'YEARS OF HISTORY',
    placeholder: false,
  },
  timeline: [
    {
      heading: 'Our Beginning',
      body: 'Centre Scolaire Noël Nyundo was founded on 10 December 2019 by Monseigneur Anaclet MWUMVANEZA, Bishop and Legal Representative of the Catholic Diocese of Nyundo, to meet the needs of parents in the surrounding area for a school providing quality education.',
      placeholder: false,
    },
    {
      heading: 'Our Growth',
      body: "The school's mission is to contribute to national and regional development by providing quality education, covering nursery, primary and secondary levels, in a Christian orientation.",
      placeholder: false,
    },
    {
      heading: 'Our Future',
      body: 'To excel in intellectual formation and education of conscience, prepare children from nursery to primary, ensure quality primary and secondary education, and integrate the physical, affective, intellectual, moral and spiritual dimensions of students.',
      placeholder: false,
    },
  ],
  placeholder: false,
}

// Mission and Vision statements.
export const missionVision = {
  mission: {
    icon: 'target',
    label: 'OUR MISSION',
    text: 'To contribute to national and regional development by providing quality education at the primary level in a Christian orientation.',
    placeholder: false,
  },
  vision: {
    icon: 'eye',
    label: 'OUR VISION',
    text: 'Education for the integral development of children and youth in a Christian orientation.',
    placeholder: false,
  },
}

// Catholic identity values.
export const catholicIdentity = {
  title: 'Our Christian Identity',
  description:
    'Integral education at CSNN integrates spiritual and moral dimensions, in accordance with the vision of the Catholic Diocese of Nyundo.',
  values: [
    { icon: 'church', label: 'Morning Prayer' },
    { icon: 'bible', label: 'Moral Lesson' },
    { icon: 'scales', label: 'Discipline' },
    { icon: 'heart', label: 'Respect' },
    { icon: 'hands', label: 'Service' },
    { icon: 'users', label: 'Community' },
  ],
}

// Core values.
export const coreValues = {
  title: 'Our Core Values',
  description:
    'The motto of Centre Scolaire Noël Nyundo guides every decision, from leadership to the classroom.',
  values: [
    { icon: 'cross', title: 'Faith', description: 'An education rooted in Christian values and spiritual formation.' },
    { icon: 'flag', title: 'Patriotism', description: 'Cultivating a sense of duty and love for the Rwandan homeland.' },
    { icon: 'heart', title: 'Respect', description: 'Fostering dignity, empathy and mutual respect within the community.' },
    { icon: 'trophy', title: 'Excellence', description: 'Striving for the highest standards in teaching, sports and the arts.' },
  ],
}

// Leadership team structure (from Statuts Article 17).
export const leadership = [
  {
    name: 'Monseigneur Anaclet MWUMVANEZA',
    title: 'Bishop and Legal Representative of the Diocese of Nyundo (Promoter)',
    phone: '+250 782 547 887',
    email: 'centrescnoel2015@gmail.com',
    image: '/images/gallery/school_leadership.jpg',
    placeholder: false,
  },
  {
    name: 'Bishop\'s Delegate',
    title: 'Delegate of the Bishop of the Diocese of Nyundo',
    phone: '+250 782 547 887',
    email: 'centrescnoel2015@gmail.com',
    image: '/images/gallery/campus_5.jpg',
    placeholder: true,
  },
    {
      name: 'School Director',
      title: 'Director of the School',
      phone: '+250 782 547 887',
      email: 'centrescnoel2015@gmail.com',
      image: '/images/noel_teachers.png',
      placeholder: false,
    },
  {
    name: 'School Accountant',
    title: 'Accountant',
    phone: '+250 782 547 887',
    email: 'centrescnoel2015@gmail.com',
    image: '/images/gallery/arts_music_3.jpg',
    placeholder: true,
  },
  {
    name: 'School Secretary',
    title: 'Secretary',
    phone: '+250 782 547 887',
    email: 'centrescnoel2015@gmail.com',
    image: '/images/gallery/community_assembly_3.jpg',
    placeholder: true,
  },
]

// Facilities.
export const facilities = {
  title: 'Our Facilities',
  description:
    'Take a look at the modern environment that supports our students\' academic and physical development.',
  images: [
    { src: '/images/gallery/campus_main.jpg', alt: 'Main school building at C.S. Noël Nyundo' },
    { src: '/images/gallery/library.jpg', alt: 'School library at C.S. Noël Nyundo' },
    { src: '/images/gallery/playground_football.jpg', alt: 'School football playground' },
    { src: '/images/gallery/play_area.jpg', alt: 'School play area for younger children' },
    { src: '/images/gallery/school_area_with_flags.jpg', alt: 'School grounds with flags' },
    { src: '/images/gallery/school_gatefront.jpg', alt: 'School gate and main entrance' },
  ],
  ctaLabel: 'Explore Full Gallery',
  ctaTo: '/gallery',
}

// Final CTA.
export const aboutFinalCta = {
  title: 'Start Your Journey with Nyundo',
  description:
    'We are now accepting admissions for the next academic year. Secure your child\'s future today in an environment built on faith and excellence.',
  primaryCta: { label: 'Apply for admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Schedule a Visit', to: '/contact' },
}