import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StickyNavBarCard } from './StickyNavBarCard'

const navCategories = [
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'pipes', label: 'Pipes & Fittings' },
  { id: 'valves', label: 'Valves' },
  { id: 'tools', label: 'Accessories' }
]

export const StickyNavBar = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)
  const [isPinned, setIsPinned] = useState(false)
  const navRef = useRef(null)
  const hoverTimeoutRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false)
        setActiveCategory(null)
        setIsPinned(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMegaMenuOpen(false)
        setActiveCategory(null)
        setIsPinned(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    }
  }, [])

  const handleCategoryClick = (catId) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setIsMegaMenuOpen(false)
    setActiveCategory(null)
    setIsPinned(false)
    navigate(`/categories/${catId}`)
  }

  const handleCategoryMouseEnter = (catId) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    if (!isPinned && !isMegaMenuOpen) {
      setActiveCategory(catId)
    }
  }

  const handleCategoryMouseLeave = () => {
    if (!isPinned) {
      hoverTimeoutRef.current = setTimeout(() => {
        setActiveCategory(null)
      }, 200)
    }
  }

  const handleClose = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setIsMegaMenuOpen(false)
    setActiveCategory(null)
    setIsPinned(false)
  }

  return (
    <nav ref={navRef} className="w-full bg-primary text-white lg:sticky lg:top-[86px] z-20 shadow-md">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-12 sm:h-14 flex items-center justify-between gap-2 relative">
        {/* Left: Mega Menu Trigger */}
        <div
          className="h-full flex items-center flex-shrink-0"
          onMouseEnter={() => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
            if (!isPinned) {
              setActiveCategory(null)
              setIsMegaMenuOpen(true)
            }
          }}
          onMouseLeave={() => {
            if (!isPinned) {
              hoverTimeoutRef.current = setTimeout(() => {
                setIsMegaMenuOpen(false)
              }, 200)
            }
          }}
        >
          <button
            onClick={() => {
              setActiveCategory(null)
              setIsPinned(false)
              setIsMegaMenuOpen(prev => !prev)
            }}
            className="flex items-center gap-1.5 sm:gap-2 h-full px-3 sm:px-5 bg-secondary text-text-dark font-bold text-xs sm:text-sm hover:bg-orange-500 transition-colors duration-200 focus:outline-none select-none cursor-pointer whitespace-nowrap"
            aria-expanded={isMegaMenuOpen}
            aria-haspopup="true"
          >
            <span className="material-symbols-outlined select-none text-lg sm:text-xl">menu</span>
            <span className="hidden xs:inline sm:inline">SHOP BY CATEGORY</span>
            <span className="xs:hidden sm:hidden">CATEGORIES</span>
            <span className={`material-symbols-outlined select-none text-sm transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`}>
              keyboard_arrow_down
            </span>
          </button>

          {/* Mega Menu Dropdown Overlay */}
          {isMegaMenuOpen && (
            <StickyNavBarCard onClose={handleClose} />
          )}
        </div>

        {/* Center: Category links with Click & Hover dropdown */}
        <div className="flex items-center h-full overflow-x-auto scrollbar-none gap-2 sm:gap-4 md:gap-6 px-2 md:px-0">
          {navCategories.map((cat) => {
            const isOpen = activeCategory === cat.id
            return (
              <div
                key={cat.id}
                className="relative h-full flex items-center"
                onMouseEnter={() => handleCategoryMouseEnter(cat.id)}
                onMouseLeave={handleCategoryMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`text-xs font-bold uppercase tracking-wider h-full flex items-center gap-1 px-2 border-b-2 transition-all focus:outline-none select-none cursor-pointer whitespace-nowrap ${
                    isOpen
                      ? 'text-secondary border-secondary bg-white/5'
                      : 'text-gray-200 hover:text-secondary border-transparent hover:border-secondary'
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                >
                  <span>{cat.label}</span>
                  <span className={`material-symbols-outlined text-[14px] select-none transition-transform duration-200 ${isOpen ? 'rotate-180 text-secondary' : 'text-gray-400'}`}>
                    keyboard_arrow_down
                  </span>
                </button>

                {isOpen && (
                  <StickyNavBarCard
                    categoryId={cat.id}
                    onClose={handleClose}
                  />
                )}
              </div>
            )
          })}
        </div>

        {/* Right: Deals Link */}
        <Link
          to="/deals"
          onClick={handleClose}
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary hover:text-orange-400 h-full border-b-2 border-transparent hover:border-secondary transition-all"
        >
          <span className="material-symbols-outlined text-sm select-none animate-pulse">
            local_offer
          </span>
          <span>DEALS</span>
        </Link>
      </div>
    </nav>
  )
}
export default StickyNavBar

