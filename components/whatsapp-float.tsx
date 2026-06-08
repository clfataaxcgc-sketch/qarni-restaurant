'use client'

import { FaWhatsapp } from 'react-icons/fa'

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/252638425642"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Qarni Restaurant on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-black shadow-lg shadow-black/40 transition-transform hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  )
}
