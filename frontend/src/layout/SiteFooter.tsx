import { Link } from 'react-router'
import { PageContainer } from '../components/ui/PageContainer'

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-school-navy text-white">
      <PageContainer className="flex flex-col gap-8 py-10 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src="/images/school/logo-clean.svg"
            alt="Centre Scolaire Noël Nyundo Logo"
            className="h-16 w-auto mb-4 sm:h-20"
            aria-hidden="true"
          />
          <p className="font-semibold text-lg">Centre Scolaire Noël Nyundo</p>
          <p className="mt-2 text-sm text-white/75 leading-relaxed">
            FOI • EXCELLENCE • PATRIOTISME
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-school-gold mb-3">Nous Contacter</h4>
          <address className="not-italic text-sm text-white/85 space-y-2">
            <p>Rwanda, Province de l'Ouest</p>
            <p>District de Rubavu, Secteur Rugerero</p>
            <p className="mt-2">
              <a href="tel:+250782547887" className="text-school-gold hover:underline">+250 782 547 887</a>
            </p>
            <p>
              <a href="mailto:centrescnoel2015@gmail.com" className="text-school-gold hover:underline">centrescnoel2015@gmail.com</a>
            </p>
            <p className="mt-2">B.P. 85 Gisenyi</p>
          </address>
        </div>
        <div>
          <h4 className="font-semibold text-school-gold mb-3">Liens Rapides</h4>
          <nav className="space-y-2 text-sm">
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/about">À Propos</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/admissions">Admissions</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/academics">Programmes</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/gallery">Galerie</Link>
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/contact">Contact</Link>
          </nav>
        </div>
        <div>
          <h4 className="font-semibold text-school-gold mb-3">Mentions Légales</h4>
          <nav className="space-y-2 text-sm">
            <Link className="text-white/85 hover:text-school-gold transition-colors block" to="/privacy">Politique de Confidentialité</Link>
          </nav>
          <p className="mt-6 text-xs text-white/50">
            &copy; {new Date().getFullYear()} Centre Scolaire Noël Nyundo. Tous droits réservés.
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}
