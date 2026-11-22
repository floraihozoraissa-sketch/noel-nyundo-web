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
    eyebrow: 'NOUS SOMMES LÀ POUR VOUS AIDER',
    title: 'Contactez le Centre Scolaire Noël Nyundo',
    description: 'Une question sur les admissions, les programmes ou la vie scolaire ? Nous serons ravis de vous aider.',
    ctaLabel: 'Contacter l\'École',
    ctaHref: '#contact-form',
    bgImage: '/images/contact/hero_image.jpg',
  },

  contactInfo: {
    title: 'Informations de Contact',
    description: 'Joignez-nous via les canaux ci-dessous. Notre équipe est prête à vous assister.',
    offices: [
      {
        label: 'SECRÉTARIAT',
        phone: '+250 782 547 887',
        email: 'centrescnoel2015@gmail.com',
        placeholder: false,
      },
      {
        label: 'BUREAU DES ADMISSIONS',
        email: 'centrescnoel2015@gmail.com',
        placeholder: false,
      },
      {
        label: 'NOUS RENDRE VISITE',
        address: 'Rwanda, Province de l\'Ouest, District de Rubavu, Secteur Rugerero\nB.P. 85 Gisenyi',
        placeholder: false,
      },
    ],
    hours: [
      { days: 'Lundi-Vendredi', hours: '08:00 - 17:00' },
      { days: 'Samedi', hours: '09:00 - 12:00' },
      { days: 'Dimanche & Jours fériés', hours: 'Fermé' },
    ],
    actions: [
      { label: 'Planifier une Visite', to: '/contact#contact-form' },
      { label: 'Voir les Téléchargements', to: '/admissions#downloads' },
    ],
  } as {
    title: string
    description: string
    offices: ContactOffice[]
    hours: { days: string; hours: string }[]
    actions: { label: string; to: string }[]
  },

  form: {
    title: 'Envoyez-nous un Message',
    description: 'Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais. Les champs marqués * sont obligatoires.',
    subjects: [
      { value: 'admissions', label: 'Admissions' },
      { value: 'academics', label: 'Programmes Scolaires' },
      { value: 'general', label: 'Information Générale' },
      { value: 'other', label: 'Autre' },
    ] as ContactFormSubject[],
    submitLabel: 'Envoyer le Message',
    submittingLabel: 'Envoi en cours...',
    successTitle: 'Message Reçu',
    successDescription: 'Merci de nous avoir contactés. Nous avons bien reçu votre message et vous répondrons sous 1-2 jours ouvrés.',
    errorTitle: 'Échec de l\'Envoi',
    errorDescription: 'Nous n\'avons pas pu envoyer votre message pour le moment. Veuillez réessayer plus tard ou nous contacter directement par téléphone ou email.',
    backendAvailable: true,
    placeholder: false,
  },

  location: {
    title: 'Localisez Notre École',
    description: 'Le Centre Scolaire Noël Nyundo est situé dans le Secteur Rugerero, District de Rubavu, Province de l\'Ouest, Rwanda.',
    address: 'Rwanda, Province de l\'Ouest, District de Rubavu, Secteur Rugerero\nB.P. 85 Gisenyi',
    coordinates: { lat: -1.6741, lng: 29.3771 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centre+Scolaire+No%C3%ABl+Nyundo+Rugerero+Rubavu+Rwanda',
    placeholder: false,
  },

  faqs: {
    title: 'Questions Fréquentes',
    description: 'Réponses rapides aux questions courantes sur le contact de notre école.',
    items: [
      {
        question: 'Comment m\'informer sur les admissions ?',
        answer: 'Consultez notre <a href="/admissions" className="text-school-gold underline">page Admissions</a> pour les détails, ou utilisez le formulaire ci-dessus en sélectionnant "Admissions" comme sujet.',
        placeholder: false,
      },
      {
        question: 'Comment obtenir des informations sur les programmes scolaires ?',
        answer: 'Visitez notre <a href="/academics" className="text-school-gold underline">page Programmes</a> pour les détails, ou utilisez le formulaire en sélectionnant "Programmes Scolaires" comme sujet.',
        placeholder: false,
      },
      {
        question: 'Comment organiser une visite de l\'école ?',
        answer: 'Utilisez le formulaire de contact en mentionnant "Visite de l\'école" dans votre message. Notre équipe vous aidera à planifier une visite.',
        placeholder: false,
      },
      {
        question: 'Comment les anciens élèves peuvent-ils nous contacter ?',
        answer: 'Les anciens élèves sont les bienvenus pour nous contacter via le formulaire (sélectionnez "Information Générale"). Nous aimons rester en contact avec nos diplômés.',
        placeholder: false,
      },
    ] as ContactFAQ[],
  },

  finalCta: {
    title: 'Nous Nous Réjouissons de Vous Entendre',
    description: 'Que vous soyez parent d\'élève, élève actuel, ancien élève ou visiteur, nos portes vous sont ouvertes. Contactez-nous dès aujourd\'hui.',
    primaryCta: { label: 'Envoyer un Message', to: '#contact-form' },
    secondaryCta: { label: 'Voir les Coordonnées', to: '#contact-info' },
  },
}