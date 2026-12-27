import React, { useState, useMemo, useEffect } from 'react'
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import { products, categories } from '../data/mockData'
import { ProductCard } from '../components/product/ProductCard'
import { useCartStore } from '../store/useCartStore'
import { useUserStore } from '../store/useUserStore'

export const ProductListing = () => {
  const { categoryId = 'all' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get('q') || ''
  const navigate = useNavigate()

  const { addToCart } = useCartStore()
  const { wishlistItems, toggleWishlistItem } = useUserStore()

  // State
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [proGradeOnly, setProGradeOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')
  const [activeSubFilter, setActiveSubFilter] = useState('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Sync queryParam into active sub-filter if present
  useEffect(() => {
    if (queryParam) {
      setActiveSubFilter(queryParam)
    } else {
      setActiveSubFilter('')
    }
  }, [queryParam, categoryId])

  // Current category details
  const currentCategory = useMemo(() => {
    if (categoryId === 'all') {
      return {
        id: 'all',
        name: 'All Plumbing & Sanitary Products',
        description: 'Explore our complete catalog of kitchen fixtures, bathroom faucets, CPVC/GI pipes, valves, and water supply equipment.',
        icon: 'storefront',
      }
    }
    const found = categories.find((c) => c.id === categoryId)
    if (found) return found
    return {
      id: categoryId,
      name: `${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)} Products`,
      description: 'High-quality plumbing & hardware supplies available with fast local Patna delivery and wholesale rates.',
      icon: 'category',
    }
  }, [categoryId])

  // Sub-filter chips for specific categories
  const subCategoryChips = useMemo(() => {
    if (categoryId === 'kitchen') {
      return [
        { label: 'All Kitchen', query: '' },
        { label: 'Kitchen Sinks', query: 'Sink' },
        { label: 'Faucets & Taps', query: 'Faucet' },
        { label: 'Swan Neck Taps', query: 'Swan' },
        { label: 'RO Purifier Taps', query: 'RO' },
        { label: 'Drain & Couplings', query: 'Coupling' },
        { label: 'Soap Dispensers', query: 'Soap' },
      ]
    }
    if (categoryId === 'bathroom') {
      return [
        { label: 'All Bathroom', query: '' },
        { label: 'Basin Mixers & Taps', query: 'Pillar' },
        { label: 'Showers', query: 'Shower' },
        { label: 'Concealed Diverters', query: 'Diverter' },
        { label: 'Health Faucets', query: 'Health' },
        { label: 'Western Commodes', query: 'Commode' },
        { label: 'Traps & Drains', query: 'Drain' },
      ]
    }
    if (categoryId === 'pipes') {
      return [
        { label: 'All Pipes & Fittings', query: '' },
        { label: 'CPVC Pipes', query: 'CPVC' },
        { label: 'UPVC Pipes', query: 'UPVC' },
        { label: 'GI Pipes', query: 'Tata' },
        { label: 'SWR Drainage', query: 'SWR' },
        { label: 'Fittings & Solvent', query: 'Cement' },
      ]
    }
    if (categoryId === 'valves') {
      return [
        { label: 'All Valves & Tanks', query: '' },
        { label: 'Ball Valves', query: 'Ball' },
        { label: 'Gate Valves', query: 'Gate' },
        { label: 'Check Valves (NRV)', query: 'Return' },
        { label: 'Float Valves', query: 'Float' },
        { label: 'Water Tanks', query: 'Overhead Water Tank' },
      ]
    }
    if (categoryId === 'filtration') {
      return [
        { label: 'All Water Heaters & Filtration', query: '' },
        { label: 'Water Heaters (Geysers)', query: 'Heater' },
        { label: 'RO Filtration Systems', query: 'RO' },
        { label: 'Filter Cartridges', query: 'Filter' },
        { label: 'Pressure Relief Valves', query: 'Relief' },
      ]
    }
    return [
      { label: 'All Products', query: '' },
      { label: 'Kitchen', category: 'kitchen' },
      { label: 'Bathroom', category: 'bathroom' },
      { label: 'Pipes & Fittings', category: 'pipes' },
      { label: 'Valves & Storage', category: 'valves' },
    ]
  }, [categoryId])

  // Available brands in the current category
  const availableBrands = useMemo(() => {
    const categoryProducts = categoryId === 'all' 
      ? products 
      : products.filter((p) => p.category === categoryId)
    const brandSet = new Set(categoryProducts.map((p) => p.brand).filter(Boolean))
    return Array.from(brandSet)
  }, [categoryId])

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let result = products

    // 1. Category Filter
    if (categoryId !== 'all') {
      result = result.filter((p) => p.category === categoryId)
    }

    // 2. Text / Query / Sub-filter
    const query = activeSubFilter || queryParam
    if (query) {
      const qLower = query.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(qLower) ||
          p.description?.toLowerCase().includes(qLower) ||
          p.sku.toLowerCase().includes(qLower) ||
          p.brand?.toLowerCase().includes(qLower) ||
          Object.values(p.specifications || {}).some((v) =>
            String(v).toLowerCase().includes(qLower)
          )
      )
    }

    // 3. Brand Filter
    if (selectedBrand !== 'all') {
      result = result.filter((p) => p.brand === selectedBrand)
    }

    // 4. In-Stock Filter
    if (inStockOnly) {
      result = result.filter((p) => p.inStock)
    }

    // 5. Pro-Grade Filter
    if (proGradeOnly) {
      result = result.filter((p) => p.isProGrade)
    }

    // 6. Sorting
    const sorted = [...result]
    if (sortBy === 'rating') {
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    } else if (sortBy === 'reviews') {
      sorted.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
    }

    return sorted
  }, [categoryId, activeSubFilter, queryParam, selectedBrand, inStockOnly, proGradeOnly, sortBy])

  const handleResetFilters = () => {
    setSelectedBrand('all')
    setInStockOnly(false)
    setProGradeOnly(false)
    setActiveSubFilter('')
    setSearchParams({})
  }

  const handleAddToCart = (id) => {
    const p = products.find((prod) => prod.id === id)
    if (p) addToCart(p, 1)
  }

  const handleToggleWishlist = (id) => {
    toggleWishlistItem(id)
  }

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-16">
      {/* Category Header Hero */}
      <section className="bg-[#0F2C59] text-white py-10 relative overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-300 mb-3" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
            <span className="text-gray-500">/</span>
            <Link to="/categories/all" className="hover:text-secondary transition-colors">Categories</Link>
            {categoryId !== 'all' && (
              <>
                <span className="text-gray-500">/</span>
                <span className="text-secondary font-semibold capitalize">{currentCategory.name}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-secondary mb-2 border border-white/10">
                <span className="material-symbols-outlined text-sm">inventory_2</span>
                <span>Authorized Plumbing & Sanitary Distribution</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {currentCategory.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 mt-1.5 max-w-2xl leading-relaxed">
                {currentCategory.description}
              </p>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-sm border border-white/15 rounded-[12px] p-4 text-xs">
              <span className="text-gray-300 block mb-1">Direct Wholesale & Retail Inquiry:</span>
              <a
                href={`https://wa.me/919955556049?text=${encodeURIComponent(`Hello Maa Sharde Store! I want to inquire about products in ${currentCategory.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold text-secondary hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-base text-green-400">chat</span>
                <span>+91 99555 56049 (WhatsApp)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Subcategory Pills Carousel Bar */}
      {subCategoryChips.length > 0 && (
        <section className="bg-white border-b border-outline-variant shadow-xs lg:sticky lg:top-[142px] z-10">
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider flex-shrink-0 mr-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">filter_list</span>
              Filter:
            </span>
            {subCategoryChips.map((chip, idx) => {
              const isSelected = chip.category 
                ? categoryId === chip.category 
                : activeSubFilter === chip.query

              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (chip.category) {
                      navigate(`/categories/${chip.category}`)
                    } else {
                      setActiveSubFilter(chip.query)
                      if (chip.query) {
                        setSearchParams({ q: chip.query })
                      } else {
                        setSearchParams({})
                      }
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-primary text-white shadow-sm ring-2 ring-primary/20'
                      : 'bg-surface-high text-text-dark hover:bg-gray-200 border border-outline-variant/60'
                  }`}
                >
                  <span>{chip.label}</span>
                  {isSelected && (
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* Main Content Area: Sidebar Filters + Products Grid */}
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Filter Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-[16px] border border-outline-variant shadow-sm h-fit space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
              <div className="flex items-center gap-1.5 font-bold text-sm text-text-dark uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">tune</span>
                <span>Refine List</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-primary hover:text-secondary font-bold uppercase transition-colors"
              >
                Reset All
              </button>
            </div>

            {/* Department Navigation */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
                Department
              </h4>
              <div className="space-y-1 text-xs">
                <Link
                  to="/categories/all"
                  className={`block px-2.5 py-1.5 rounded-[6px] font-semibold transition-colors ${
                    categoryId === 'all'
                      ? 'bg-primary/10 text-primary font-bold'
                      : 'text-text-muted hover:text-text-dark hover:bg-gray-50'
                  }`}
                >
                  All Plumbing & Sanitary
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/categories/${c.id}`}
                    className={`block px-2.5 py-1.5 rounded-[6px] transition-colors ${
                      categoryId === c.id
                        ? 'bg-primary/10 text-primary font-bold'
                        : 'text-text-muted hover:text-text-dark hover:bg-gray-50'
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Filter: Brand */}
            {availableBrands.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-outline-variant">
                <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
                  Manufacturer Brand
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <label className="flex items-center gap-2 text-xs font-medium text-text-muted hover:text-text-dark cursor-pointer">
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === 'all'}
                      onChange={() => setSelectedBrand('all')}
                      className="accent-primary"
                    />
                    <span>All Brands</span>
                  </label>
                  {availableBrands.map((b) => (
                    <label key={b} className="flex items-center gap-2 text-xs font-medium text-text-muted hover:text-text-dark cursor-pointer capitalize">
                      <input
                        type="radio"
                        name="brand"
                        checked={selectedBrand === b}
                        onChange={() => setSelectedBrand(b)}
                        className="accent-primary"
                      />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Filter: Badges & Availability */}
            <div className="space-y-2.5 pt-3 border-t border-outline-variant">
              <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
                Availability & Grade
              </h4>
              <div className="space-y-2 text-xs text-text-dark">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-primary rounded"
                  />
                  <span>In-Stock / Ready Dispatch</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={proGradeOnly}
                    onChange={(e) => setProGradeOnly(e.target.checked)}
                    className="accent-primary rounded"
                  />
                  <span>Pro Contractor Heavy-Duty</span>
                </label>
              </div>
            </div>

            {/* Store Pickup Guarantee Callout */}
            <div className="p-3.5 bg-surface-high/60 rounded-[10px] border border-outline-variant/60 text-xs text-text-muted space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-primary">
                <span className="material-symbols-outlined text-base">verified</span>
                <span>Genuine BIS / ISI Store</span>
              </div>
              <p className="text-[11px] leading-tight">
                All products carry manufacturer warranty and direct store pickup at Raja Market, Near Palika Hotel, Patna Station Road.
              </p>
            </div>
          </aside>

          {/* Right Product Grid & Filter Bar */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Filter Toolbar */}
            <div className="bg-white p-4 rounded-[12px] border border-outline-variant shadow-sm flex flex-wrap items-center justify-between gap-4">
              {/* Product Counter & Active Filters */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-text-dark">
                  Showing <span className="text-primary font-extrabold">{filteredProducts.length}</span> Products
                </span>
                {activeSubFilter && (
                  <span className="bg-secondary/15 text-text-dark text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    "{activeSubFilter}"
                    <button onClick={() => { setActiveSubFilter(''); setSearchParams({}); }} className="hover:text-red-600 font-bold">✕</button>
                  </span>
                )}
                {selectedBrand !== 'all' && (
                  <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 capitalize">
                    Brand: {selectedBrand}
                    <button onClick={() => setSelectedBrand('all')} className="hover:text-red-600 font-bold">✕</button>
                  </span>
                )}
              </div>

              {/* View Modes & Sorting */}
              <div className="flex items-center gap-3">
                {/* Mobile Filter Trigger Button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-1 text-xs font-bold px-3 py-1.5 bg-gray-100 rounded-[6px] border border-outline-variant"
                >
                  <span className="material-symbols-outlined text-sm">tune</span>
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <span className="hidden sm:inline">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="bg-gray-50 border border-outline-variant text-text-dark font-semibold text-xs py-1.5 px-2.5 rounded-[8px] outline-none focus:border-secondary"
                  >
                    <option value="featured">Featured / Best Match</option>
                    <option value="rating">Highest Customer Rating</option>
                    <option value="reviews">Most Reviewed</option>
                  </select>
                </div>

                {/* Grid / List View Toggle */}
                <div className="flex items-center border border-outline-variant rounded-[8px] overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-dark'}`}
                    title="Grid View"
                  >
                    <span className="material-symbols-outlined text-sm select-none">grid_view</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-dark'}`}
                    title="Spec-Sheet List View"
                  >
                    <span className="material-symbols-outlined text-sm select-none">view_list</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid / List View */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-[16px] border border-outline-variant p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-3xl">search_off</span>
                </div>
                <h3 className="text-base font-bold text-text-dark">
                  No products matched your current filters
                </h3>
                <p className="text-xs text-text-muted max-w-md mx-auto">
                  Try clearing your brand filters, or contact our store desk for customized order procurement.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-[8px] hover:bg-secondary hover:text-text-dark transition-colors"
                  >
                    Clear All Filters
                  </button>
                  <a
                    href="https://wa.me/919955556049?text=Hello%20Maa%20Sharde%20Store!%20I%20am%20looking%20for%20a%20specific%20plumbing%20fixture."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-600 text-white text-xs font-bold rounded-[8px] hover:bg-green-700 transition-colors"
                  >
                    WhatsApp Inquiries
                  </a>
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    imageSrc={product.imageSrc}
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    isProGrade={product.isProGrade}
                    isSale={product.isSale}
                    sku={product.sku}
                    specifications={product.specifications}
                    isWishlisted={wishlistItems.includes(product.id)}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    variant="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    imageSrc={product.imageSrc}
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    isProGrade={product.isProGrade}
                    isSale={product.isSale}
                    sku={product.sku}
                    specifications={product.specifications}
                    isWishlisted={wishlistItems.includes(product.id)}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    variant="list"
                  />
                ))}
              </div>
            )}

            {/* Wholesale & Contractor Banner at the bottom of listings */}
            <div className="bg-gradient-to-r from-[#0F2C59] to-[#1A365D] rounded-[16px] p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md mt-10">
              <div className="space-y-1.5 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 bg-secondary/20 text-secondary border border-secondary/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Contractor & Project Supply
                </div>
                <h3 className="text-lg font-bold">
                  Planning a Large Residential or Commercial Project?
                </h3>
                <p className="text-xs text-gray-300 max-w-xl">
                  Get direct wholesale volume pricing on kitchen sinks, mixers, CPVC pipes, and sanitaryware from Maa Sharde Sales & Plumbing Store, Patna.
                </p>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <a
                  href={`https://wa.me/919955556049?text=${encodeURIComponent('Hello Maa Sharde Store! I want to request a wholesale bulk project quote.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-secondary text-text-dark hover:bg-orange-500 font-bold text-xs rounded-[8px] transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  <span>WhatsApp Wholesale Desk</span>
                </a>
              </div>
            </div>

          </main>
        </div>
      </div>

      {/* Mobile Filter Modal Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end lg:hidden">
          <div className="w-full max-w-[300px] bg-white h-full p-6 flex flex-col justify-between overflow-y-auto animate-fadeIn">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
                <span className="font-bold text-sm text-text-dark uppercase">Filter Products</span>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 text-text-muted">
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              {/* Mobile Brands */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-text-dark uppercase">Brand</h4>
                <div className="space-y-1 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="m-brand"
                      checked={selectedBrand === 'all'}
                      onChange={() => setSelectedBrand('all')}
                    />
                    <span>All Brands</span>
                  </label>
                  {availableBrands.map((b) => (
                    <label key={b} className="flex items-center gap-2 cursor-pointer capitalize">
                      <input
                        type="radio"
                        name="m-brand"
                        checked={selectedBrand === b}
                        onChange={() => setSelectedBrand(b)}
                      />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant space-y-2">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full py-2.5 bg-primary text-white font-bold text-xs rounded-[8px]"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              <button
                onClick={() => { handleResetFilters(); setShowMobileFilters(false); }}
                className="w-full py-2 bg-gray-100 text-text-dark font-semibold text-xs rounded-[8px]"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductListing
