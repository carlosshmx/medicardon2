import { ChevronRight, House } from 'lucide-react'
import { Link } from 'react-router-dom'

export interface Crumb {
  label: string
  to?: string
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Ruta de navegación">
      <Link to="/" aria-label="Inicio"><House size={15} /></Link>
      {items.map((item) => (
        <span className="breadcrumb-item" key={item.label}>
          <ChevronRight size={14} />
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}
