import catalogData from '../data/catalog.json'
import type { CatalogData, Category, Product, Subcategory } from '../types/catalog.types'

export const catalog = catalogData as CatalogData

export function validateCatalog(data: CatalogData): string[] {
  const errors: string[] = []
  const categoryIds = new Set<string>()
  const slugs = new Set<string>()

  for (const category of data.categories) {
    if (!category.id || !category.name || !category.slug) errors.push('Existe una categoría incompleta.')
    if (categoryIds.has(category.id)) errors.push(`ID de categoría repetido: ${category.id}`)
    if (slugs.has(category.slug)) errors.push(`Slug repetido: ${category.slug}`)
    categoryIds.add(category.id)
    slugs.add(category.slug)

    for (const subcategory of category.subcategories) {
      if (!subcategory.id || !subcategory.name || !subcategory.slug) errors.push(`Existe una subcategoría incompleta en ${category.name}.`)
      if (slugs.has(subcategory.slug)) errors.push(`Slug repetido: ${subcategory.slug}`)
      slugs.add(subcategory.slug)
      for (const product of subcategory.products) {
        if (!product.id || !product.slug || !product.name || !product.description || !product.image) {
          errors.push(`Existe un producto incompleto en ${subcategory.name}.`)
        }
        if (slugs.has(product.slug)) errors.push(`Slug repetido: ${product.slug}`)
        slugs.add(product.slug)
      }
    }
  }
  return errors
}

if (import.meta.env.DEV) {
  const catalogErrors = validateCatalog(catalog)
  if (catalogErrors.length) console.warn('[Medicardon] Validación del catálogo:', catalogErrors)
}

export function getActiveCategories(): Category[] {
  return catalog.categories.filter((category) => category.active)
}

export function findCategory(slug: string): Category | undefined {
  return getActiveCategories().find((category) => category.slug === slug)
}

export function findSubcategory(categorySlug: string, subcategorySlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find(
    (subcategory) => subcategory.active && subcategory.slug === subcategorySlug,
  )
}

export function findProduct(productSlug: string): {
  product: Product
  category: Category
  subcategory: Subcategory
} | undefined {
  for (const category of getActiveCategories()) {
    for (const subcategory of category.subcategories) {
      if (!subcategory.active) continue
      const product = subcategory.products.find(
        (item) => item.published && item.slug === productSlug,
      )
      if (product) return { product, category, subcategory }
    }
  }
  return undefined
}

export function getPublishedProducts(categorySlug?: string): Array<{ product: Product; category: Category; subcategory: Subcategory }> {
  const results: Array<{ product: Product; category: Category; subcategory: Subcategory }> = []
  for (const category of getActiveCategories()) {
    if (categorySlug && category.slug !== categorySlug) continue
    for (const subcategory of category.subcategories) {
      if (!subcategory.active) continue
      for (const product of subcategory.products) {
        if (product.published) results.push({ product, category, subcategory })
      }
    }
  }
  return results
}
