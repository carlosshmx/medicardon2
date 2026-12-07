import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/catalog/ProductCard'
import { getPublishedProducts } from '../utils/catalogUtils'
import { searchCatalog } from '../utils/searchUtils'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const allProducts = getPublishedProducts()
  const results = useMemo(() => searchCatalog(allProducts, query), [allProducts, query])

  function updateQuery(value: string) {
    setQuery(value)
    setSearchParams(value ? { q: value } : {})
  }

  return (
    <div className="page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Buscar' }]} />
        <div className="search-heading">
          <span className="eyebrow">Buscador global</span>
          <h1>Encuentre un producto</h1>
          <div className="search-box">
            <Search size={20} />
            <input
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Nombre, referencia o marca"
              aria-label="Buscar en el catálogo"
              autoFocus
            />
          </div>
        </div>
        {query.trim() && (
          <p className="search-count">{results.length} resultado{results.length === 1 ? '' : 's'} para “{query}”</p>
        )}
        {query.trim() && results.length > 0 && (
          <div className="product-grid">
            {results.map(({ product, category, subcategory }) => (
              <div className="search-result" key={product.id}>
                <div className="search-result-path">
                  <Link to={`/categoria/${category.slug}`}>{category.name}</Link>
                  <span> / </span>
                  <Link to={`/categoria/${category.slug}/${subcategory.slug}`}>{subcategory.name}</Link>
                </div>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
        {query.trim() && results.length === 0 && (
          <div className="empty-state">
            <p>No encontramos coincidencias. Intente con otro nombre, referencia o marca.</p>
          </div>
        )}
        {!query.trim() && (
          <div className="empty-state"><p>Ingrese un término para buscar entre los productos publicados.</p></div>
        )}
      </div>
    </div>
  )
}
