export const admissionsHero = {
  badge: 'ENROLLMENT 2026',
  title: 'Admissions &\nEnrollment',
  description: 'Join a community dedicated to Faith, Excellence, and Patriotism. We are currently accepting applications from Nursery to Primary 6. Start your child\'s transformative journey with us today.',
  primaryCta: { label: 'Apply for Admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Download Admission Form', to: '#downloads' },
  bgImage: '/images/admissions/hero_image.jpg',
}

export const admissionProcess = {
  title: 'Our Admission Process',
  description: 'Follow these simple steps to secure your child\'s place at C.S Noël Nyundo.',
  steps: [
    {
      number: 1,
      title: 'Inquiry',
      description: 'Visit the school or inquire online to learn about our curriculum and values.',
      icon: 'search',
      placeholder: true,
    },
    {
      number: 2,
      title: 'Application',
      description: 'Complete the admission form and submit required documents to the office.',
      icon: 'file-text',
      placeholder: true,
    },
    {
      number: 3,
      title: 'Assessment',
      description: 'Students undergo a friendly placement test to determine their learning level.',
      icon: 'check-circle',
      placeholder: true,
    },
    {
      number: 4,
      title: 'Interview',
      description: 'A brief meeting between parents, the student, and the school leadership.',
      icon: 'message-square',
      placeholder: true,
    },
    {
      number: 5,
      title: 'Admission',
      description: 'Receive the acceptance letter and complete the fee payment to enroll.',
      icon: 'mail',
      placeholder: true,
    },
  ],
}

export const generalRequirements = {
  title: 'General Requirements',
  description: 'Essential criteria for all prospective students joining our academic family.',
  requirements: [
    {
      title: 'Minimum Age',
      description: 'Children must be at least 3 years old to be admitted.',
      icon: 'calendar',
      placeholder: false,
    },
    {
      title: 'Birth Certificate',
      description: 'A certified birth certificate is required for admission.',
      icon: 'file-text',
      placeholder: false,
    },
    {
      title: "Parents' Identity Cards",
      description: 'Valid identity cards of both parents are required.',
      icon: 'users',
      placeholder: false,
    },
    {
      title: 'Previous Academic Report',
      description: 'Academic report from the completed school year, if the child was already attending school.',
      icon: 'book',
      placeholder: false,
    },
    {
      title: 'Proof of Payment',
      description: 'Proof of payment of 5,000 FRW (non-refundable) is required.',
      icon: 'banknote',
      placeholder: false,
    },
    {
      title: 'Entrance Exam',
      description: 'Successful completion of our internal literacy and numeracy assessment is mandatory.',
      icon: 'check-circle',
      placeholder: true,
    },
    {
      title: 'Residency',
      description: 'Preference is given to students residing within commutable distance of the school.',
      icon: 'map-pin',
      placeholder: true,
    },
    {
      title: 'Digital Literacy',
      description: 'Upper primary students should have a basic familiarity with computing concepts.',
      icon: 'monitor',
      placeholder: true,
    },
    {
      title: 'Uniform Policy',
      description: 'All students must commit to adhering to the school\'s formal dress and grooming code.',
      icon: 'shirt',
      placeholder: true,
    },
  ],
}

export const tuitionFees = {
  title: 'Tuition & Fee Structure',
  description: 'Our fees are designed to be competitive while ensuring the highest quality of education, facilities, and spiritual formation for your child.',
  tiers: [
    {
      label: 'Nursery Section (N1 - N3)',
      registration: '25,000 RWF',
      tuitionPerTerm: '120,000 RWF',
      learningResources: '15,000 RWF',
      activityFee: '10,000 RWF',
      totalPerTerm: '145,000 RWF',
      placeholder: true,
    },
    {
      label: 'Lower Primary (P1 - P3)',
      registration: '25,000 RWF',
      tuitionPerTerm: '120,000 RWF',
      learningResources: '15,000 RWF',
      activityFee: '10,000 RWF',
      totalPerTerm: '145,000 RWF',
      placeholder: true,
    },
    {
      label: 'Upper Primary (P4 - P6)',
      registration: '25,000 RWF',
      tuitionPerTerm: '120,000 RWF',
      learningResources: '15,000 RWF',
      activityFee: '10,000 RWF',
      totalPerTerm: '145,000 RWF',
      placeholder: true,
    },
  ],
  inclusions: [
    'Standard Tuition',
    'Learning Materials',
    'Computer Lab access',
    'Basic First Aid',
    'Library Services',
    'Co-curricular clubs',
  ],
  ctaLabel: 'Download Full Fee Policy',
  ctaTo: '#downloads',
}

export const uniform = {
  title: 'Our School Uniform',
  description: 'The uniform is a symbol of our shared identity and academic discipline. All students are required to wear the full official uniform during school hours and at official school events.',
  kits: [
    'Main Shirt/Blouse',
    'Trousers/Skirt',
    'School Tie',
    'School sweater',
    'Official Socks',
    'Sports Kit',
  ],
  downloadGuideLabel: 'Download Uniform Guide',
  downloadGuideTo: '#downloads',
  storeLabel: 'Uniform Store',
  storeDescription: 'Available at the main administration block.',
  placeholder: true,
}

export const academicCalendar = {
  title: 'Academic Calendar 2026',
  description: 'Key dates and milestones in the upcoming academic sessions.',
  events: [
    {
      month: 'May',
      date: '28',
      title: 'Term 1 Commencement',
      description: 'Orientation for new students and parents followed by regular classes.',
      placeholder: true,
    },
    {
      month: 'June',
      date: '10',
      title: 'Science & Innovation Fair',
      description: 'Annual showcase of student scientific projects and innovations.',
      placeholder: true,
    },
    {
      month: 'July',
      date: '07',
      title: 'Parent-Teacher Association Meeting',
      description: 'Collaborative session between parents and teachers on student progress.',
      placeholder: true,
    },
    {
      month: 'Aug',
      date: '18',
      title: 'End of Term 3 Examinations',
      description: 'Final assessments for the academic year.',
      placeholder: true,
    },
  ],
}

export const paymentMethods = {
  title: 'Payment Methods',
  description: 'Secure and reliable options for your child\'s school fees.',
  methods: [
    {
      name: 'Equity Bank',
      accountNumber: '00123-456789-01',
      accountHolder: 'C.S Noël Nyundo',
      placeholder: true,
    },
    {
      name: 'Mobile Money',
      merchantCode: '1234567',
      accountHolder: 'C.S Noël Nyundo',
      placeholder: true,
    },
    {
      name: 'Airtel Money',
      merchantCode: '+250 788 233 044',
      accountHolder: 'C.S Noël Nyundo',
      placeholder: true,
    },
  ],
}

export const faqs = {
  title: 'Frequently Asked Questions',
  description: 'Common queries about enrollment, school life, and academic policies.',
  items: [
    {
      question: 'What documents are required for admission?',
      answer: 'Required documents typically include birth certificate, previous school reports, immunization records, and passport photos. Please contact the admissions office for the complete list.',
      placeholder: true,
    },
    {
      question: 'How much are the school fees?',
      answer: 'Fee structure varies by grade level. Please refer to the Tuition & Fee Structure section above or download the full fee policy.',
      placeholder: true,
    },
    {
      question: 'When does Term 1 begin?',
      answer: 'Term 1 usually begins in September. The exact date is published on our academic calendar.',
      placeholder: true,
    },
    {
      question: 'Is there a school bus service?',
      answer: 'School transport availability depends on demand and route feasibility. Please inquire at the administration office for current routes.',
      placeholder: true,
    },
  ],
}

export const contactAdmissions = {
  title: 'Contact Administration',
  description: 'Our team is here to guide you through every step of your child\'s enrollment. Feel free to reach out for inquiries or to book a campus tour.',
  offices: [
    {
      label: 'MAIN OFFICE',
      phone: '+250 788 123 456',
      placeholder: true,
    },
    {
      label: 'ADMISSIONS OFFICE',
      email: 'admissions@gmail.com',
      placeholder: true,
    },
    {
      label: 'VISIT US',
      address: 'Rwanda, Western Province, Rubavu, Rugerero',
      placeholder: true,
    },
  ],
  hours: [
    { days: 'Monday-Friday', hours: '08:00 AM - 17:00 PM' },
    { days: 'Saturday', hours: '09:00 AM - 12:00 PM' },
    { days: 'Sunday & Public Holidays', hours: 'Closed' },
  ],
  actions: [
    { label: 'Schedule a Campus Visit', to: '/contact' },
    { label: 'View all Downloads', to: '#downloads' },
  ],
}

export const downloads = {
  title: 'Important Documents',
  description: 'Download important documents and educational resources.',
  documents: [
    {
      title: '2026 PDF Admission Prospectus',
      size: '2.4 MB',
      placeholder: true,
    },
    {
      title: '2026 PDF Admission Prospectus',
      size: '2.4 MB',
      placeholder: true,
    },
    {
      title: '2026 PDF Admission Prospectus',
      size: '2.4 MB',
      placeholder: true,
    },
  ],
}

export const admissionsFinalCta = {
  title: 'Ready To Start?',
  description: 'Admissions for the upcoming academic session are now open. Join a community where faith and excellence meet to create tomorrow\'s leaders.',
  primaryCta: { label: 'Apply for admission', to: '/admissions/apply' },
  secondaryCta: { label: 'Download Admission Form', to: '#downloads' },
}