import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page not-found">
      <div className="container">
        <span className="eyebrow">Error 404</span>
        <h1>Página no encontrada</h1>
        <p>La ruta solicitada no existe o el contenido no está publicado.</p>
        <Link className="button button-primary" to="/"><ArrowLeft size={18} /> Volver al inicio</Link>
      </div>
    </div>
  )
}
