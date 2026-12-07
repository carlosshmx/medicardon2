import { AtSign, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { getActiveCategories } from '../../utils/catalogUtils'
import medicardonLogo from '../../assets/medicardon-logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="footer-logo" to="/">
            <img src={medicardonLogo} alt="Medicardon - Material médico-quirúrgico" />
          </Link>
          <p>Distribución de materiales médico-quirúrgicos para el sector salud.</p>
        </div>
        <div>
          <h3>Categorías</h3>
          {getActiveCategories().map((category) => (
            <Link key={category.id} to={`/categoria/${category.slug}`}>{category.name}</Link>
          ))}
        </div>
        <div>
          <h3>Contacto</h3>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {siteConfig.whatsapp}</a>
          <a href={`mailto:${siteConfig.email}`}><Mail size={17} /> {siteConfig.email}</a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer"><AtSign size={17} /> {siteConfig.instagram}</a>
        </div>
        <div>
          <h3>Cobertura</h3>
          {siteConfig.locations.map((location) => (
            <p className="footer-location" key={location}><MapPin size={16} /> {location}, Venezuela</p>
          ))}
          <p>Envíos a nivel nacional</p>
        </div>
      </div>
      <div className="footer-bottom container">
        © {new Date().getFullYear()} Medicardon. Todos los derechos reservados.
      </div>
    </footer>
  )
}
