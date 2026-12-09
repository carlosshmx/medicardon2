import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/catalog/ProductCard'
import { findSubcategory } from '../utils/catalogUtils'
import type { Product } from '../types/catalog.types'
import NotFoundPage from './NotFoundPage'

type MaterialFilter = Product['material'] | 'todos'

export default function SubcategoryPage() {
  const { categorySlug = '', subcategorySlug = '' } = useParams()
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>('todos')
  const subcategory = findSubcategory(categorySlug, subcategorySlug)
  if (!subcategory) return <NotFoundPage />
  const categoryName = categorySlug.replaceAll('-', ' ')
  const products = subcategory.products.filter(
    (product) => product.published && (materialFilter === 'todos' || product.material === materialFilter),
  )
  const isTitaniumSelected = materialFilter === 'Titanio'

  return (
    <div className={`page subcategory-page${isTitaniumSelected ? ' subcategory-page-titanio' : ''}`}>
      <div className="container">
        <Breadcrumbs items={[
          { label: 'Catálogo', to: '/catalogo' },
          { label: categoryName.charAt(0).toUpperCase() + categoryName.slice(1), to: `/categoria/${categorySlug}` },
          { label: subcategory.name },
        ]} />
        <div className="page-heading">
          <span className="eyebrow">Subcategoría</span>
          <div className="subcategory-title-row">
            <h1>{subcategory.name}</h1>
            <div className="material-filters" role="group" aria-label="Filtrar productos por material">
              <button
                type="button"
                className={`material-filter-button material-acero${materialFilter === 'Acero' ? ' is-selected' : ''}`}
                aria-pressed={materialFilter === 'Acero'}
                onClick={() => setMaterialFilter(materialFilter === 'Acero' ? 'todos' : 'Acero')}
              >
                Acero
              </button>
              <button
                type="button"
                className={`material-filter-button material-titanio${materialFilter === 'Titanio' ? ' is-selected' : ''}`}
                aria-pressed={materialFilter === 'Titanio'}
                onClick={() => setMaterialFilter(materialFilter === 'Titanio' ? 'todos' : 'Titanio')}
              >
                Titanio
              </button>
            </div>
          </div>
          {subcategory.description && <p>{subcategory.description}</p>}
        </div>
        {products.length ? (
          <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="empty-state">
            <p>
              {materialFilter === 'todos'
                ? 'Actualmente no hay productos disponibles en esta sección.'
                : `Actualmente no hay productos de ${materialFilter} disponibles en esta sección.`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
