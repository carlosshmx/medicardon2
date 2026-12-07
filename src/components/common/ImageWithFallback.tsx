import { useState } from 'react'
import { PackageOpen } from 'lucide-react'

interface Props {
  src?: string
  alt: string
  className?: string
  eager?: boolean
}

export default function ImageWithFallback({ src, alt, className = '', eager = false }: Props) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
        <PackageOpen size={38} strokeWidth={1.5} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      onError={() => setFailed(true)}
    />
  )
}
