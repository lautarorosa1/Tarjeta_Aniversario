import { birthday } from '../data/birthday.js'

/**
 * Genera un enlace de WhatsApp con un mensaje predefinido.
 * @param {string} message - Texto del mensaje a enviar.
 * @returns {string} URL lista para usar en un <a href="">.
 */
export function whatsappUrl(message) {
  return `https://wa.me/${birthday.whatsapp}?text=${encodeURIComponent(message)}`
}
