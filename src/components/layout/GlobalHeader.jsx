import React from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'
import { useUserStore } from '../../store/useUserStore'
import { SearchBar } from './SearchBar'

export const GlobalHeader = () => {
  const { cartItems, toggleCart } = useCartStore()
  const { wishlistItems } = useUserStore()

  // Calculate cart metrics
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  return (
    <header className="w-full bg-surface-lowest border-b border-outline-variant sticky top-0 z-30 shadow-sm">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] sm:h-[86px] flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <span className="material-symbols-outlined text-2xl sm:text-3xl text-secondary select-none">
            plumbing
          </span>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-primary leading-none">
              MAA SHARDE
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-secondary uppercase leading-none mt-1">
              Sales & Plumbing Store
            </span>
          </div>
        </Link>

        {/* Global Search Box (Desktop) */}
        <div className="hidden lg:block flex-grow max-w-[550px]">
          <SearchBar />
        </div>

        {/* WhatsApp Helpdesk Contact */}
        <div className="hidden xl:flex flex-col text-right flex-shrink-0">
          <span className="text-[11px] text-text-muted font-medium flex items-center justify-end gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            WhatsApp Helpdesk
          </span>
          <a
            href="https://wa.me/919955556049"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-primary hover:text-green-600 transition-colors flex items-center gap-1"
          >
            <span>+91 99555 56049</span>
          </a>
        </div>

        {/* Actions Menu */}
        <div className="flex items-center gap-5 sm:gap-6">
          {/* Wishlist Link */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 text-text-dark hover:text-secondary transition-colors duration-150 py-1.5"
            aria-label={`Wishlist: ${wishlistItems.length} items`}
          >
            <span className="material-symbols-outlined text-2xl select-none">
              favorite
            </span>
            <div className="hidden md:flex flex-col text-left text-xs leading-tight">
              <span className="text-text-muted">My</span>
              <span className="font-semibold">Wishlist</span>
            </div>
            {wishlistItems.length > 0 && (
              <span className="absolute -top-0.5 left-4 bg-red-500 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={toggleCart}
            className="relative flex items-center gap-1.5 text-text-dark hover:text-secondary transition-colors duration-150 py-1.5 focus:outline-none cursor-pointer"
            aria-label={`Open Cart: ${totalItemCount} items`}
          >
            <span className="material-symbols-outlined text-2xl select-none">
              shopping_cart
            </span>
            <div className="hidden md:flex flex-col text-left text-xs leading-tight">
              <span className="text-text-muted">My Cart</span>
              <span className="font-semibold text-primary">
                ₹{cartSubtotal.toFixed(2)}
              </span>
            </div>
            {totalItemCount > 0 && (
              <span className="absolute -top-0.5 left-4 bg-secondary text-text-dark text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-white">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Search Bar Wrapper */}
      <div className="w-full px-4 sm:px-6 pb-3 lg:hidden">
        <SearchBar />
      </div>
    </header>
  )
}

export default GlobalHeader
