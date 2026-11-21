// About page content data.
//
// All school history dates, leadership names, achievements, and official
// information are marked as UNVERIFIED placeholders until confirmed by the
// school. Replace the `placeholder` values below with verified data.

export const aboutHero = {
  title: 'About C. S Noël Nyundo',
  subtitle: 'Growing Faith, Knowledge, and Responsible Citizens for Rwanda.',
  bgImage: '/images/about/hero_image.jpg',
}

// Heritage block.
// "SINCE 2016" and "11+ YEARS OF HISTORY" are design placeholders only.
export const heritage = {
  badge: 'Our Heritage',
  foundingYear: '[Year TBD]',
  foundingYearLabel: 'SINCE [YEAR]',
  yearsOfHistory: '11+',
  yearsOfHistoryLabel: 'YEARS OF HISTORY',
  title: 'A Legacy of Excellence',
  placeholder: true,
}

// Timeline entries.
export const timeline = [
  {
    heading: 'Our Beginning',
    body: 'Founded by the Catholic Diocese of Nyundo, the school began as a small initiative to provide quality education in the Western Province. From our first cohort of students, the mission was clear: Integrate academic mastery with unwavering faith.',
    placeholder: true,
  },
  {
    heading: 'Our Growth',
    body: 'Over the years, C.S Noël Nyundo has expanded into a leading institution. With modern laboratories, a comprehensive library, and sports facilities, we have evolved to meet the changing demands of the 21st-century learner while staying true to our roots.',
    placeholder: true,
  },
  {
    heading: 'Our Future',
    body: 'As we look forward, our focus remains on innovation and community leadership. We are committed to fostering Rwanda\u2019s next generation of thinkers, innovators, and moral leaders who will contribute meaningfully to the nation\u2019s vision.',
    placeholder: true,
  },
]

// Mission and Vision statements.
// These are design placeholders and must be confirmed.
export const missionVision = {
  mission: {
    icon: 'target',
    label: 'OUR MISSION',
    text: 'To provide a holistic and rigorous Catholic education that empowers students with academic excellence, spiritual maturity, and a profound sense of patriotism to serve the Rwanda community and the world.',
    placeholder: true,
  },
  vision: {
    icon: 'eye',
    label: 'OUR VISION',
    text: 'To provide a holistic and rigorous Catholic education that empowers students with academic excellence, spiritual maturity, and a profound sense of patriotism to serve the Rwanda community and the world.',
    placeholder: true,
  },
}

// Catholic identity values.
export const catholicIdentity = {
  title: 'Our Catholic Identity',
  description:
    'Spiritual growth is at the heart of our curriculum. We nurture students\u2019 souls through traditional Catholic practices and moral guidance.',
  values: [
    { icon: 'church', label: 'MORNING PRAYER' },
    { icon: 'bible', label: 'MORAL LESSON' },
    { icon: 'scales', label: 'DISCIPLINE' },
    { icon: 'heart', label: 'RESPECT' },
    { icon: 'hands', label: 'SERVICE' },
    { icon: 'users', label: 'COMMUNITY' },
  ],
}

// Core values.
export const coreValues = {
  title: 'Our Core Values',
  description:
    'These four pillars guide every decision we make, from the boardroom to the classroom.',
  values: [
    { icon: 'cross', title: 'Faith', description: 'Trusting in Divine guidance and maintaining strong Catholic traditions in all endeavors.' },
    { icon: 'trophy', title: 'Excellence', description: 'Striving for the highest standards in academics, sports and arts.' },
    { icon: 'flag', title: 'Patriotism', description: 'Cultivating a sense of duty and love for our country.' },
    { icon: 'heart', title: 'Respect', description: 'Fostering dignity, empathy, and mutual respect within our community.' },
  ],
}

// Leadership team.
// All names and titles are placeholders and must be confirmed.
export const leadership = [
  {
    name: '[Headmistress Name TBD]',
    title: 'Headmistress',
    phone: '[Phone TBD]',
    email: '[Email TBD]',
    image: '/images/gallery/campus_1.jpg',
    placeholder: true,
  },
  {
    name: '[Director of Studies Name TBD]',
    title: 'Director of Studies',
    phone: '[Phone TBD]',
    email: '[Email TBD]',
    image: '/images/gallery/campus_2.jpg',
    placeholder: true,
  },
  {
    name: '[Dean of Discipline Name TBD]',
    title: 'Dean of Discipline',
    phone: '[Phone TBD]',
    email: '[Email TBD]',
    image: '/images/gallery/campus_3.jpg',
    placeholder: true,
  },
]

// Facilities.
export const facilities = {
  title: 'Our Facilities',
  description:
    'Take a look at the modern environment that supports our student\u2019s academic and physical development.',
  images: [
    { src: '/images/gallery/campus_4.jpg', alt: 'C.S. Noël Nyundo School campus grounds' },
    { src: '/images/gallery/campus_5.jpg', alt: 'School building exterior at C.S. Noël Nyundo' },
    { src: '/images/gallery/academics_classroom_2.jpg', alt: 'Modern classroom at C.S. Noël Nyundo' },
    { src: '/images/gallery/interior_6.jpg', alt: 'School interior hallway' },
    { src: '/images/gallery/interior_7.jpg', alt: 'School interior common area' },
    { src: '/images/gallery/sports_athletics_2.jpg', alt: 'Sports field and athletics facilities' },
  ],
  ctaLabel: 'Explore Full Gallery',
  ctaTo: '/gallery',
}

// Final CTA.
export const aboutFinalCta = {
  title: 'Start Your Journey with Nyundo',
  description:
    'We are now accepting admissions for the next academic year. Secure your child\u2019s future today in an environment built on faith and excellence.',
  primaryCta: { label: 'Apply for admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Schedule a Visit', to: '/contact' },
}