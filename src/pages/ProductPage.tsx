import { useEffect, useState } from 'react'
import { Mail, MessageCircle, ZoomIn, X } from 'lucide-react'
import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ImageWithFallback from '../components/common/ImageWithFallback'
import { findProduct } from '../utils/catalogUtils'
import { siteConfig } from '../config/siteConfig'
import NotFoundPage from './NotFoundPage'

export default function ProductPage() {
  const { productSlug = '' } = useParams()
  const found = findProduct(productSlug)
  const [zoomOpen, setZoomOpen] = useState(false)

  useEffect(() => {
    if (!zoomOpen) return
    document.body.style.overflow = 'hidden'
    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', closeWithEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeWithEscape)
    }
  }, [zoomOpen])

  if (!found) return <NotFoundPage />
  const { product, category, subcategory } = found
  const productUrl = `${window.location.origin}/producto/${product.slug}`
  const whatsappMessage = `Hola, Medicardon. Me gustaría obtener información sobre el siguiente producto: ${product.name}.${product.code ? ` Referencia: ${product.code}.` : ''} ${productUrl}`
  const whatsappUrl = `https://wa.me/584125020635?text=${encodeURIComponent(whatsappMessage)}`
  const emailBody = `Hola, Medicardon.\n\nMe gustaría recibir información sobre:\nProducto: ${product.name}${product.code ? `\nReferencia: ${product.code}` : ''}\nCategoría: ${category.name}\nSubcategoría: ${subcategory.name}\nFicha: ${productUrl}`
  const emailUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Consulta: ${product.name}`)}&body=${encodeURIComponent(emailBody)}`

  return (
    <div className={`page product-page${product.material === 'Titanio' ? ' product-page-titanio' : ''}`}>
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Catálogo', to: '/catalogo' },
          { label: category.name, to: `/categoria/${category.slug}` },
          { label: subcategory.name, to: `/categoria/${category.slug}/${subcategory.slug}` },
          { label: product.name },
        ]} />
        <div className="product-detail">
          <button className="product-detail-image" type="button" onClick={() => setZoomOpen(true)} aria-label={`Ampliar imagen de ${product.name}`}>
            <ImageWithFallback src={product.image} alt={product.imageAlt || product.name} eager />
            <span><ZoomIn size={18} /> Ampliar</span>
          </button>
          <div className="product-detail-info">
            {product.code && <p className="product-code">Referencia {product.code}</p>}
            <h1>{product.name}</h1>
            {product.material && (
              <span className={`detail-material-badge material-${product.material.toLowerCase()}`}>
                {product.material}
              </span>
            )}
            {product.brand && <p className="product-brand">Marca: {product.brand}</p>}
            <p className="product-description">{product.description}</p>
            {(product.specifications?.length ?? 0) > 0 && (
              <div className="specifications">
                <h2>Especificaciones técnicas</h2>
                {product.specifications?.map((specification) => (
                  specification.label && specification.value && (
                    <div key={specification.label}><dt>{specification.label}</dt><dd>{specification.value}</dd></div>
                  )
                ))}
              </div>
            )}
            <div className="product-contact">
              <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Consultar este producto
              </a>
              <a className="button button-secondary" href={emailUrl}>
                <Mail size={18} /> Consultar por correo
              </a>
            </div>
          </div>
        </div>
      </div>
      {zoomOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Imagen ampliada de ${product.name}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setZoomOpen(false) }}>
          <button type="button" className="lightbox-close" onClick={() => setZoomOpen(false)} aria-label="Cerrar ampliación"><X size={24} /></button>
          <ImageWithFallback src={product.image} alt={product.imageAlt || product.name} className="lightbox-image" eager />
        </div>
      )}
    </div>
  )
}
