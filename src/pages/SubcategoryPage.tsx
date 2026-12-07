import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/catalog/ProductCard'
import { findSubcategory } from '../utils/catalogUtils'
import NotFoundPage from './NotFoundPage'

export default function SubcategoryPage() {
  const { categorySlug = '', subcategorySlug = '' } = useParams()
  const subcategory = findSubcategory(categorySlug, subcategorySlug)
  if (!subcategory) return <NotFoundPage />
  const categoryName = categorySlug.replaceAll('-', ' ')
  const products = subcategory.products.filter((product) => product.published)

  return (
    <div className="page">
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Catálogo', to: '/catalogo' },
          { label: categoryName.charAt(0).toUpperCase() + categoryName.slice(1), to: `/categoria/${categorySlug}` },
          { label: subcategory.name },
        ]} />
        <div className="page-heading"><span className="eyebrow">Subcategoría</span><h1>{subcategory.name}</h1>{subcategory.description && <p>{subcategory.description}</p>}</div>
        {products.length ? (
          <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="empty-state"><p>Actualmente no hay productos disponibles en esta sección.</p></div>
        )}
      </div>
    </div>
  )
}
