import type { Category, Subcategory, Product } from '../types/catalog.types'

export interface SearchResult {
  product: Product
  category: Category
  subcategory: Subcategory
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchCatalog(results: SearchResult[], query: string): SearchResult[] {
  const normalizedQuery = normalize(query)
  if (!normalizedQuery) return []

  return results.filter(({ product }) =>
    [product.name, product.code, product.brand]
      .filter(Boolean)
      .some((value) => normalize(value as string).includes(normalizedQuery)),
  )
}
