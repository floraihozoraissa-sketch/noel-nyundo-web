import { Link } from 'react-router'
import { PageContainer } from '../components/ui/PageContainer'

export function SiteFooter() {
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Centre+Scolaire+No%C3%ABl+Nyundo+Rugerero+Rubavu+Rwanda'
  const embedUrl = mapsUrl.replace('/maps/search/?api=1&query=', '/maps/embed/v1/place?key=AIzaSyDDFPUT1QRIwG02rYQY3T-QwIcwipxBq5Y&q=')

  return (
    <footer className="bg-school-navy text-white relative overflow-hidden">
      <PageContainer className="flex flex-col gap-8 py-10 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src="/images/school/logoRefined.png"
            alt="Centre Scolaire Noël Nyundo Logo"
            className="h-24 w-auto mb-4 sm:h-28"
            aria-hidden="true"
          />
          <p className="font-semibold text-lg">Centre Scolaire Noël Nyundo</p>
          <p className="mt-2 text-sm text-school-gold leading-relaxed font-poppins">
            FAITH • EXCELLENCE • PATRIOTISM
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-[#F5BE0B] mb-3">Contact Us</h4>
          <address className="not-italic text-sm text-white/85 space-y-2">
            <p>Rwanda, Western Province</p>
            <p>Rubavu District, Rugerero Sector</p>
            <p className="mt-2">
              <a href="tel:+250782547887" className="text-school-gold hover:underline">+250 782 547 887</a>
            </p>
            <p>
              <a href="mailto:centrescnoel2015@gmail.com" className="text-school-gold hover:underline">centrescnoel2015@gmail.com</a>
            </p>
            <p className="mt-2">P.O. Box 85 Gisenyi</p>
          </address>
          <div className="mt-6">
            <div className="overflow-hidden rounded-lg shadow-[0_4px_12px_0px_rgba(0,0,0,0.3)] aspect-[4/3] w-full">
              <iframe
                title="Centre Scolaire Noël Nyundo location on Google Maps"
                src={embedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-medium text-school-gold hover:underline font-inter"
            >
              <svg aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Open in Google Maps
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-[#F5BE0B] mb-3">Quick Links</h4>
          <nav className="space-y-2 text-sm">
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/about">About Us</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/admissions">Admissions</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/academics">Academics</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/gallery">Gallery</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/contact">Contact</Link>
          </nav>
        </div>
        <div>
          <h4 className="font-semibold text-[#F5BE0B] mb-3">Legal</h4>
          <nav className="space-y-2 text-sm">
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/privacy">Privacy Policy</Link>
          </nav>
          <p className="mt-6 text-xs text-white/50">
            &copy; 2026 Centre Scolaire Noël Nyundo. All rights reserved.
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}
