import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function WhatsAppButton({ label = 'WhatsApp', className = '' }: { label?: string; className?: string }) {
  return (
    <a className={`button button-whatsapp ${className}`} href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
      <MessageCircle size={18} />
      {label}
    </a>
  )
}
