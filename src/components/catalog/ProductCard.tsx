import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types/catalog.types'
import ImageWithFallback from '../common/ImageWithFallback'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link to={`/producto/${product.slug}`} className="product-image-link" aria-label={`Ver ${product.name}`}>
        <ImageWithFallback src={product.image} alt={product.imageAlt || product.name} className="product-image" />
        {product.material && (
          <span className={`material-badge material-${product.material.toLowerCase()}`}>
            {product.material}
          </span>
        )}
      </Link>
      <div className="product-card-body">
        {product.code && <p className="product-code">{product.code}</p>}
        <h3>{product.name}</h3>
        {product.brand && <p className="product-brand">{product.brand}</p>}
        <Link className="text-link" to={`/producto/${product.slug}`}>
          Ver producto <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
