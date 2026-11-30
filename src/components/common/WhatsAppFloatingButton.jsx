import React from 'react'

export const WhatsAppFloatingButton = () => {
  const phoneNumber = '919955556049'
  const defaultMessage = encodeURIComponent('Hello Maa Sharde Sales & Plumbing Store! I would like to inquire about plumbing and hardware supplies.')
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`

  return (
    <aside
      aria-label="Contact via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center group pointer-events-auto"
    >
      {/* Tooltip text pill */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct message on WhatsApp at +91 99555 56049"
        className="hidden md:flex items-center gap-2 mr-3 px-3.5 py-2 bg-white text-gray-800 text-xs font-bold rounded-full shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0"
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
        <span>Chat on WhatsApp: +91 99555 56049</span>
      </a>

      {/* WhatsApp Circular Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Maa Sharde Store on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 relative focus:outline-none focus:ring-4 focus:ring-green-300 cursor-pointer"
      >
        {/* Subtle Ping Animation */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-white"></span>
        </span>

        {/* WhatsApp Official SVG Icon */}
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.8 8.1 19.08L7.81 18.91L4.69 19.73L5.52 16.69L5.33 16.39C4.54 15.13 4.12 13.54 4.12 11.91C4.12 7.37 7.82 3.67 12.05 3.67ZM8.83 7.34C8.64 7.34 8.33 7.41 8.08 7.68C7.83 7.95 7.13 8.61 7.13 9.95C7.13 11.29 8.1 12.59 8.24 12.78C8.38 12.97 10.15 15.7 12.87 16.87C13.52 17.15 14.02 17.31 14.42 17.44C15.07 17.65 15.66 17.62 16.13 17.55C16.65 17.47 17.73 16.9 17.96 16.26C18.19 15.62 18.19 15.06 18.12 14.95C18.05 14.84 17.86 14.77 17.58 14.63C17.3 14.49 15.91 13.81 15.65 13.72C15.39 13.63 15.2 13.58 15.01 13.86C14.82 14.14 14.28 14.77 14.12 14.95C13.96 15.14 13.8 15.16 13.52 15.02C13.24 14.88 12.35 14.59 11.29 13.64C10.47 12.91 9.91 12.01 9.75 11.73C9.59 11.45 9.73 11.3 9.87 11.16C10 11.03 10.16 10.82 10.3 10.66C10.44 10.5 10.49 10.38 10.58 10.2C10.67 10.02 10.62 9.86 10.55 9.72C10.48 9.58 9.92 8.21 9.69 7.65C9.46 7.11 9.23 7.18 9.06 7.18C8.9 7.18 8.83 7.34 8.83 7.34Z" />
        </svg>
      </a>
    </aside>
  )
}

export default WhatsAppFloatingButton
