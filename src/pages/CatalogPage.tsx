import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ImageWithFallback from '../components/common/ImageWithFallback'
import { getActiveCategories } from '../utils/catalogUtils'

export default function CatalogPage() {
  return (
    <div className="page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Catálogo' }]} />
        <div className="page-heading">
          <span className="eyebrow">Catálogo digital</span>
          <h1>Explore nuestras especialidades</h1>
        </div>
        <div className="category-grid">
          {getActiveCategories().map((category) => (
            <article className="category-card catalog-category" key={category.id}>
              <Link to={`/categoria/${category.slug}`} className="category-card-image">
                <ImageWithFallback src={category.image} alt={`Categoría ${category.name}`} />
              </Link>
              <div className="category-card-body">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
                <Link className="text-link" to={`/categoria/${category.slug}`}>Explorar <ArrowRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
