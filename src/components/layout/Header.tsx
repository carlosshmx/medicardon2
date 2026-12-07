import { useEffect, useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { getActiveCategories } from '../../utils/catalogUtils'
import medicardonLogo from '../../assets/medicardon-logo.png'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const categories = getActiveCategories()

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 48)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <div className={`topbar${scrolled ? ' topbar-hidden' : ''}`}>
        <span>{siteConfig.description}</span>
        <span>Envíos a nivel nacional · Punto Fijo y Coro</span>
      </div>
      <header className={`header${scrolled ? ' header-scrolled' : ''}`}>
        <div className="header-inner">
          <nav className="header-side header-left" aria-label="Navegación principal izquierda">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/catalogo">Catálogo</NavLink>
          </nav>
          <Link className="logo" to="/" aria-label="Medicardon, inicio">
            <img src={medicardonLogo} alt="Medicardon - Material médico-quirúrgico" />
          </Link>
          <nav className="header-side header-right" aria-label="Navegación principal derecha">
            <Link to="/buscar" aria-label="Buscar"><Search size={20} /></Link>
            <a className="header-whatsapp" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          </nav>
          <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
            <Menu size={24} />
          </button>
        </div>
        <nav className="desktop-categories" aria-label="Categorías principales">
          {categories.map((category) => (
            <div className="category-menu" key={category.id}>
              <Link to={`/categoria/${category.slug}`}>
                {category.name} <ChevronDown size={14} />
              </Link>
              <div className="category-dropdown">
                {category.subcategories.filter((item) => item.active).map((subcategory) => (
                  <Link key={subcategory.id} to={`/categoria/${category.slug}/${subcategory.slug}`}>
                    {subcategory.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </header>
      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menú de navegación">
          <div className="drawer-head">
            <img className="drawer-logo" src={medicardonLogo} alt="Medicardon" />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú"><X size={24} /></button>
          </div>
          <nav className="drawer-nav">
            <Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <Link to="/catalogo" onClick={() => setMenuOpen(false)}>Catálogo completo</Link>
            <Link to="/buscar" onClick={() => setMenuOpen(false)}><Search size={18} /> Buscar productos</Link>
            {categories.map((category) => (
              <div className="drawer-category" key={category.id}>
                <button type="button" onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}>
                  {category.name} <ChevronDown size={18} />
                </button>
                {openCategory === category.id && (
                  <div className="drawer-subcategories">
                    {category.subcategories.filter((item) => item.active).map((subcategory) => (
                      <Link key={subcategory.id} to={`/categoria/${category.slug}/${subcategory.slug}`} onClick={() => setMenuOpen(false)}>
                        {subcategory.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
