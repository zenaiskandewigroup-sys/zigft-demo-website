import { clientConfig } from '@/data/clientConfig'

export function whatsappLink(message: string = clientConfig.contact.defaultWhatsAppMessage): string {
  const number = clientConfig.contact.whatsappNumber.replace(/\D/g, '')
  if (!number) return `https://wa.me/?text=${encodeURIComponent(`${clientConfig.contact.whatsappPlaceholder}\n\n${message}`)}`
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
