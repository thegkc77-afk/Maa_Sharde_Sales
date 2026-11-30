import React from 'react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  const socialLinks = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/919955556049',
      color: 'hover:bg-[#25D366] hover:text-white',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.8 8.1 19.08L7.81 18.91L4.69 19.73L5.52 16.69L5.33 16.39C4.54 15.13 4.12 13.54 4.12 11.91C4.12 7.37 7.82 3.67 12.05 3.67ZM8.83 7.34C8.64 7.34 8.33 7.41 8.08 7.68C7.83 7.95 7.13 8.61 7.13 9.95C7.13 11.29 8.1 12.59 8.24 12.78C8.38 12.97 10.15 15.7 12.87 16.87C13.52 17.15 14.02 17.31 14.42 17.44C15.07 17.65 15.66 17.62 16.13 17.55C16.65 17.47 17.73 16.9 17.96 16.26C18.19 15.62 18.19 15.06 18.12 14.95C18.05 14.84 17.86 14.77 17.58 14.63C17.3 14.49 15.91 13.81 15.65 13.72C15.39 13.63 15.2 13.58 15.01 13.86C14.82 14.14 14.28 14.77 14.12 14.95C13.96 15.14 13.8 15.16 13.52 15.02C13.24 14.88 12.35 14.59 11.29 13.64C10.47 12.91 9.91 12.01 9.75 11.73C9.59 11.45 9.73 11.3 9.87 11.16C10 11.03 10.16 10.82 10.3 10.66C10.44 10.5 10.49 10.38 10.58 10.2C10.67 10.02 10.62 9.86 10.55 9.72C10.48 9.58 9.92 8.21 9.69 7.65C9.46 7.11 9.23 7.18 9.06 7.18C8.9 7.18 8.83 7.34 8.83 7.34Z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com',
      color: 'hover:bg-[#1877F2] hover:text-white',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      color: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com',
      color: 'hover:bg-[#FF0000] hover:text-white',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      name: 'Google Maps Store Location',
      url: 'https://www.google.com/maps/search/?api=1&query=Maa+sharde+sales%2C+Raja+market%2C+New+Market+Station+Rd%2C+Fraser+Road+Area%2C+Patna%2C+Bihar+800001',
      color: 'hover:bg-[#4285F4] hover:text-white',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      )
    }
  ]

  return (
    <footer className="w-full bg-[#0d2b45] text-white pt-14 pb-8 border-t border-gray-800">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main 2-Column Info & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 pb-10 border-b border-gray-800">
          
          {/* Corporate / Store Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-2xl">plumbing</span>
              <span className="text-xl font-bold tracking-tight">MAA SHARDE</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md">
              Authorized distributor of premium plumbing, piping, and hardware supplies. Providing direct manufacturer supply of genuine fixtures, PVC/CPVC pipes, and industrial fittings for homeowners and contractors.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider block mb-2.5">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Maa Sharde on ${social.name}`}
                    className={`w-9 h-9 rounded-full bg-gray-800/90 border border-gray-700 text-gray-300 flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-110 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact & Sales Counter Column */}
          <div className="flex flex-col gap-3.5">
            <h3 className="text-sm font-bold tracking-wider uppercase text-secondary">
              Store & Sales Desk
            </h3>
            
            <div className="flex flex-col gap-3 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-base text-secondary mt-0.5">phone</span>
                <div>
                  <a
                    href="https://wa.me/919955556049"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white text-xs sm:text-sm hover:text-green-400 transition-colors"
                  >
                    +91 99555 56049 (WhatsApp)
                  </a>
                  <p className="text-[11px] text-gray-400">Mon–Sat: 10:00 AM – 8:00 PM IST</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-base text-secondary mt-0.5">email</span>
                <p className="text-gray-300">sales@maashardeplumbing.com</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-base text-secondary mt-0.5">store</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Maa+sharde+sales%2C+Raja+market%2C+New+Market+Station+Rd%2C+Fraser+Road+Area%2C+Patna%2C+Bihar+800001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-secondary transition-colors leading-relaxed"
                >
                  Maa sharde sales, Raja market, New Market Station Rd, Fraser Road Area, Patna, Bihar 800001
                </a>
              </div>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[8px] bg-secondary text-text-dark font-bold text-xs hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">mail</span>
                  <span>Contact Sales Counter</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[11px] text-gray-500">
          <p>© 2026 Maa Sharde Sales & Plumbing Store. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <Link to="/contact" className="hover:text-secondary">Store Hours</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-secondary">Wholesale Inquiries</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-secondary">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
