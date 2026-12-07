import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/catalog/ProductCard'
import ImageWithFallback from '../components/common/ImageWithFallback'
import { findCategory, getPublishedProducts } from '../utils/catalogUtils'
import NotFoundPage from './NotFoundPage'

export default function CategoryPage() {
  const { categorySlug = '' } = useParams()
  const category = findCategory(categorySlug)
  if (!category) return <NotFoundPage />
  const products = getPublishedProducts(category.slug)

  return (
    <div className="page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Catálogo', to: '/catalogo' }, { label: category.name }]} />
        <div className="category-hero">
          <div><span className="eyebrow">Especialidad</span><h1>{category.name}</h1><p>{category.description}</p></div>
          <ImageWithFallback src={category.image} alt={category.name} className="category-hero-image" eager />
        </div>
        <div className="subcategory-list">
          {category.subcategories.filter((item) => item.active).map((subcategory) => (
            <Link key={subcategory.id} to={`/categoria/${category.slug}/${subcategory.slug}`}>
              <span>{subcategory.name}</span><ArrowRight size={16} />
            </Link>
          ))}
        </div>
        <section className="catalog-section">
          <h2>Productos publicados</h2>
          {products.length ? (
            <div className="product-grid">{products.map(({ product }) => <ProductCard key={product.id} product={product} />)}</div>
          ) : (
            <div className="empty-state"><p>Actualmente no hay productos disponibles en esta sección.</p></div>
          )}
        </section>
      </div>
    </div>
  )
}
