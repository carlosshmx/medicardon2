export interface Specification {
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  image: string
  imageAlt?: string
  code?: string
  brand?: string
  material?: 'Acero' | 'Titanio'
  gallery?: string[]
  specifications?: Specification[]
  published: boolean
}

export interface Subcategory {
  id: string
  name: string
  slug: string
  description: string
  active: boolean
  products: Product[]
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  active: boolean
  subcategories: Subcategory[]
}

export interface CatalogData {
  categories: Category[]
}
