import React from 'react'
import { Link } from 'react-router-dom'

export const TopAppBar = () => {
  return (
    <div className="w-full bg-[#071b2c] text-white text-[11px] sm:text-xs border-b border-gray-800">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 min-h-[40px] py-1.5 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Promos & Locator */}
        <div className="hidden sm:flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-secondary">
              local_shipping
            </span>
            <span>Free Shipping on Orders</span>
          </div>
          <span className="text-gray-600 hidden md:inline">|</span>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Maa+sharde+sales%2C+Raja+market%2C+New+Market+Station+Rd%2C+Fraser+Road+Area%2C+Patna%2C+Bihar+800001"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 hover:text-secondary transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-sm text-tertiary">
              location_on
            </span>
            <span>Store Locator</span>
          </a>
        </div>

        {/* Right: Info Links */}
        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2 sm:gap-4 md:gap-6 text-gray-300">
          <Link to="/about" className="hover:text-secondary transition-colors duration-150 whitespace-nowrap">
            About Us
          </Link>
          <span className="text-gray-800">|</span>
          <Link to="/track-order" className="hover:text-secondary transition-colors duration-150 whitespace-nowrap">
            Track Order
          </Link>
          <span className="text-gray-800">|</span>
          <Link to="/support" className="hover:text-secondary transition-colors duration-150 whitespace-nowrap">
            Support
          </Link>
          <span className="text-gray-800">|</span>
          <Link to="/contact" className="hover:text-secondary transition-colors duration-150 whitespace-nowrap">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}
export default TopAppBar
