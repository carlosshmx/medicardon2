import { motion } from 'motion/react'
import { ArrowRight, AtSign, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { getActiveCategories } from '../utils/catalogUtils'
import WhatsAppButton from '../components/common/WhatsAppButton'
import ImageWithFallback from '../components/common/ImageWithFallback'

export default function HomePage() {
  const categories = getActiveCategories()

  return (
    <>
      <section className="hero">
        <motion.div
          className="hero-layout"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-content">
            <span className="eyebrow">Medicardon · Venezuela</span>
            <h1>{siteConfig.heroTitle}</h1>
            <p>{siteConfig.heroSubtitle}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/catalogo">Explorar catálogo <ArrowRight size={18} /></Link>
              <WhatsAppButton label="Contactar con Medicardon" />
            </div>
          </div>
          <div className="hero-image-panel">
            <ImageWithFallback src={siteConfig.heroImage} alt="Entorno médico profesional" eager />
          </div>
        </motion.div>
      </section>

      <section className="section" id="categorias">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Especialidades comerciales</span>
            <h2>Nuestras líneas de productos</h2>
            <p>Explore soluciones organizadas por especialidad y área de atención.</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <motion.article className="category-card" key={category.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Link to={`/categoria/${category.slug}`} className="category-card-image">
                  <ImageWithFallback src={category.image} alt={`Línea de ${category.name}`} eager={index === 0} />
                  <span className="category-index">0{index + 1}</span>
                </Link>
                <div className="category-card-body">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <Link className="text-link" to={`/categoria/${category.slug}`}>Ver especialidad <ArrowRight size={16} /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-copy">
            <span className="eyebrow">Conoce a Medicardon</span>
            <h2>{siteConfig.about.title}</h2>
            <p className="about-intro">{siteConfig.about.intro} Nuestra propuesta se orienta a ofrecer soluciones para distintas especialidades del sector salud, facilitando el acceso a productos especializados mediante una atención comercial cercana.</p>
          </div>
          <div className="about-cards">
            <article><span>01</span><h3>Quiénes somos</h3><p>Una casa comercial dedicada a la distribución de materiales médico-quirúrgicos.</p></article>
            <article><span>02</span><h3>Experiencia y compromiso</h3><p>Atención responsable y enfocada en las necesidades del sector salud.</p></article>
            <article><span>03</span><h3>Cobertura nacional</h3><p>Sedes en Punto Fijo y Coro, con envíos a nivel nacional.</p></article>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contacto">
        <div className="container">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">Atención comercial</span>
              <h2>Estamos disponibles para atender tus consultas</h2>
              <p>Obtén información sobre nuestras líneas de productos y atención comercial.</p>
            </div>
            <div className="contact-actions">
              <WhatsAppButton label={siteConfig.whatsapp} />
              <a className="button button-secondary" href={`mailto:${siteConfig.email}`}><Mail size={18} /> Correo</a>
              <a className="button button-secondary" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer"><AtSign size={18} /> Instagram</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
