// Contact page content data.
//
// Verified address from Statut du Centre Scolaire Noël Nyundo (December 2019):
// Secteur RUGERERO, District de RUBAVU, Province de l'OUEST, République du Rwanda.

export type ContactOffice = {
  label: string
  phone?: string
  email?: string
  address?: string
  placeholder?: boolean
}

export type ContactFormSubject = {
  value: string
  label: string
}

export type ContactFAQ = {
  question: string
  answer: string
  placeholder?: boolean
}

export type LocationData = {
  address?: string
  city?: string
  province?: string
  country?: string
  coordinates?: { lat: number; lng: number }
  mapsUrl?: string
  placeholder?: boolean
}

export const contactPage = {
  hero: {
    eyebrow: 'WE ARE HERE TO HELP',
    title: 'Get in Touch',
    description: 'Parents, prospective families, and visitors are welcome to contact us. We look forward to hearing from you.',
    ctaLabel: 'Contact the School',
    ctaHref: '#contact-form',
    bgImage: '/images/contact/hero_image.jpg',
  },

  contactInfo: {
    title: 'Contact Information',
    description: 'Reach out to us through the channels below. Our team is ready to assist you.',
    offices: [
      {
        label: 'SECRETARIAT',
        phone: '+250 782 547 887',
        email: 'centrescnoel2015@gmail.com',
        placeholder: false,
      },
      {
        label: 'ADMISSIONS OFFICE',
        email: 'centrescnoel2015@gmail.com',
        placeholder: false,
      },
      {
        label: 'VISIT US',
        address: 'Rwanda, Western Province, Rubavu District, Rugerero Sector\nP.O. Box 85 Gisenyi',
        placeholder: false,
      },
    ],
    hours: [
      { days: 'Monday-Friday', hours: '08:00 - 17:00' },
      { days: 'Saturday', hours: '09:00 - 12:00' },
      { days: 'Sunday & Public Holidays', hours: 'Closed' },
    ],
    actions: [
      { label: 'Schedule a Visit', to: '/contact#contact-form' },
      { label: 'View Downloads', to: '/admissions#downloads' },
    ],
  } as {
    title: string
    description: string
    offices: ContactOffice[]
    hours: { days: string; hours: string }[]
    actions: { label: string; to: string }[]
  },

  form: {
    title: 'Send Us a Message',
    description: 'Fill out the form below and we\'ll get back to you as soon as possible. Fields marked * are required.',
    subjects: [
      { value: 'admissions', label: 'Admissions' },
      { value: 'academics', label: 'Academic Programs' },
      { value: 'general', label: 'General Information' },
      { value: 'other', label: 'Other' },
    ] as ContactFormSubject[],
    submitLabel: 'Send Message',
    submittingLabel: 'Sending...',
    successTitle: 'Message Received',
    successDescription: 'Thank you for contacting us. We have received your message and will respond within 1-2 business days.',
    errorTitle: 'Failed to Send',
    errorDescription: 'We were unable to send your message at this time. Please try again later or contact us directly by phone or email.',
    backendAvailable: true,
    placeholder: false,
  },

  location: {
    title: 'Locate Our School',
    description: 'Centre Scolaire Noël Nyundo is located in Rugerero Sector, Rubavu District, Western Province, Rwanda.',
    address: 'Rwanda, Western Province, Rubavu District, Rugerero Sector\nP.O. Box 85 Gisenyi',
    coordinates: { lat: -1.6741, lng: 29.3771 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centre+Scolaire+No%C3%ABl+Nyundo+Rugerero+Rubavu+Rwanda',
    placeholder: false,
  },

  faqs: {
    title: 'Frequently Asked Questions',
    description: 'Quick answers to common questions about contacting our school.',
    items: [
      {
        question: 'How can I learn about admissions?',
        answer: 'Visit our <a href="/admissions" className="text-school-gold underline">Admissions page</a> for details, or use the form above selecting "Admissions" as the subject.',
        placeholder: false,
      },
      {
        question: 'How can I get information about academic programs?',
        answer: 'Visit our <a href="/academics" className="text-school-gold underline">Academics page</a> for details, or use the form selecting "Academic Programs" as the subject.',
        placeholder: false,
      },
      {
        question: 'How do I arrange a school visit?',
        answer: 'Use the contact form mentioning "School Visit" in your message. Our team will help you plan a visit.',
        placeholder: false,
      },
      {
        question: 'How can alumni contact us?',
        answer: 'Alumni are welcome to contact us via the form (select "General Information"). We love staying in touch with our graduates.',
        placeholder: false,
      },
    ] as ContactFAQ[],
  },

  finalCta: {
    title: 'We Look Forward to Hearing from You',
    description: 'Whether you\'re a current parent, student, alumnus, or visitor, our doors are open. Contact us today.',
    primaryCta: { label: 'Send a Message', to: '#contact-form' },
    secondaryCta: { label: 'View Contact Details', to: '#contact-info' },
  },
}