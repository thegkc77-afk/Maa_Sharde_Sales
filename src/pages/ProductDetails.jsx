import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products, reviews } from '../data/mockData'
import { getProductImage, DEFAULT_PRODUCT_PLACEHOLDER } from '../data/productImageMap'
import { useCartStore } from '../store/useCartStore'
import { useUserStore } from '../store/useUserStore'
import { Rating } from '../components/common/Rating'
import { Button } from '../components/common/Button'

export const ProductDetails = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleCart } = useCartStore()
  const { wishlistItems, toggleWishlistItem } = useUserStore()

  // Quantities selection
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('specs') // 'specs' or 'reviews'

  // Retrieve current product
  const product = products.find((p) => p.id === productId)

  // Track selected bundle checkbox states
  const [selectedCompanions, setSelectedCompanions] = useState(
    product && product.compatibleItems
      ? product.compatibleItems.reduce((acc, id) => ({ ...acc, [id]: true }), {})
      : {}
  )

  if (!product) {
    return (
      <div className="w-full bg-background py-16 text-center text-text-muted">
        <span className="material-symbols-outlined text-5xl text-gray-300">production_quantity_limits</span>
        <h2 className="text-lg font-bold text-text-dark mt-2">Product Not Found</h2>
        <p className="text-xs">It might have been discontinued or out of stock.</p>
        <Button label="Back to Shop" variant="primary" size="sm" onClick={() => navigate('/categories/all')} className="mt-4" />
      </div>
    )
  }

  // Retrieve companion items details
  const companions = products.filter((p) => product.compatibleItems?.includes(p.id))

  const handleCompanionCheckboxChange = (id) => {
    setSelectedCompanions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleAddToCart = () => {
    addToCart(product, qty)
    toggleCart()
  }

  const handleAddBundleToCart = () => {
    // Add primary product
    addToCart(product, qty)

    // Add selected companions
    companions.forEach((comp) => {
      if (selectedCompanions[comp.id]) {
        addToCart(comp, 1)
      }
    })
    toggleCart()
  }

  const isWishlisted = wishlistItems.includes(product.id)

  // Filter reviews
  const productReviews = reviews.filter((r) => r.productId === product.id)

  return (
    <div className="w-full bg-background py-6 sm:py-10 lg:py-12">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Breadcrumbs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-text-muted mb-6 sm:mb-8 uppercase tracking-wider font-semibold">
          <button onClick={() => navigate('/')} className="hover:text-secondary">Home</button>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <button onClick={() => navigate(`/categories/${product.category}`)} className="hover:text-secondary capitalize">{product.category}</button>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <span className="text-text-dark font-bold truncate max-w-[180px] sm:max-w-[300px]">{product.title}</span>
        </div>

        {/* Main Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10 sm:mb-12">

          {/* Left Column: Product Image Gallery */}
          <div className="lg:col-span-6 bg-surface-lowest border border-outline-variant rounded-[16px] overflow-hidden p-5 sm:p-10 flex items-center justify-center h-[260px] sm:h-[380px] lg:h-[480px] shadow-sm">
            <img
              src={getProductImage(product.id, product.imageSrc)}
              alt={`High-resolution photo of ${product.title}`}
              className="max-h-full max-w-full object-contain rounded-[10px] filter drop-shadow"
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = DEFAULT_PRODUCT_PLACEHOLDER
              }}
            />
          </div>

          {/* Right Column: Buying info, titles */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* SKU and stock indicators */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <span className="text-xs text-text-muted font-semibold">SKU: <span className="font-bold text-text-dark">{product.sku}</span></span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-xs font-bold text-green-600">In Stock (Est. {product.stockCount} units)</span>
              </div>
            </div>

            {/* Badges and Title */}
            <div>
              <div className="flex gap-2 mb-2">
                {product.isProGrade && (
                  <span className="bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
                    PRO GRADE
                  </span>
                )}
                {product.isSale && (
                  <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
                    SALE
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-text-dark tracking-tight leading-snug">
                {product.title}
              </h1>
            </div>

            {/* Star ratings summary */}
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant">
              <Rating score={product.rating} size="md" />
              <span className="text-xs text-text-dark font-bold">{product.rating} / 5.0</span>
              <span className="text-xs text-text-muted">({product.reviewCount} customer reviews)</span>
            </div>

            {/* Store Quotation and Availability Status */}
            <div className="flex flex-wrap items-center gap-3 py-1">
              <span className="text-xs font-bold text-secondary flex items-center gap-1.5 bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20">
                <span className="material-symbols-outlined text-base">price_check</span>
                Direct Wholesale & Retail Pricing on Inquiry
              </span>
              <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                In-Stock at Patna Showroom
              </span>
            </div>

            {/* Description intro */}
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {product.description}
            </p>

            {/* Compliance badges icons */}
            {product.certifications?.length > 0 && (
              <div className="flex items-center gap-3 py-2">
                {product.certifications.map((cert) => (
                  <span key={cert} className="text-[10px] bg-surface-high text-primary font-bold px-2 py-1 rounded-[6px] border border-outline-variant/40">
                    {cert}
                  </span>
                ))}
              </div>
            )}

            {/* Quantity and Cart buttons row */}
            <div className="flex items-center gap-4 border-y border-outline-variant py-4 my-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-text-muted uppercase">Quantity</span>
                <div className="flex items-center border border-outline-variant rounded-[10px] bg-gray-50 overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-sm hover:bg-gray-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-5 font-bold text-sm text-text-dark">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3 py-2 text-sm hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex-grow flex items-end gap-2 h-full mt-5">
                <Button
                  label="Add to Cart"
                  variant="primary"
                  size="md"
                  icon="shopping_cart"
                  className="flex-grow"
                  onClick={handleAddToCart}
                />
                <a
                  href={`https://wa.me/919955556049?text=${encodeURIComponent(`Hello Maa Sharde Store! I want to inquire about: ${product.title} (SKU: ${product.sku})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-[10px] flex items-center justify-center gap-1.5 font-bold text-xs transition-colors shadow-sm cursor-pointer"
                  title="Inquire about this product on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.8 8.1 19.08L7.81 18.91L4.69 19.73L5.52 16.69L5.33 16.39C4.54 15.13 4.12 13.54 4.12 11.91C4.12 7.37 7.82 3.67 12.05 3.67ZM8.83 7.34C8.64 7.34 8.33 7.41 8.08 7.68C7.83 7.95 7.13 8.61 7.13 9.95C7.13 11.29 8.1 12.59 8.24 12.78C8.38 12.97 10.15 15.7 12.87 16.87C13.52 17.15 14.02 17.31 14.42 17.44C15.07 17.65 15.66 17.62 16.13 17.55C16.65 17.47 17.73 16.9 17.96 16.26C18.19 15.62 18.19 15.06 18.12 14.95C18.05 14.84 17.86 14.77 17.58 14.63C17.3 14.49 15.91 13.81 15.65 13.72C15.39 13.63 15.2 13.58 15.01 13.86C14.82 14.14 14.28 14.77 14.12 14.95C13.96 15.14 13.8 15.16 13.52 15.02C13.24 14.88 12.35 14.59 11.29 13.64C10.47 12.91 9.91 12.01 9.75 11.73C9.59 11.45 9.73 11.3 9.87 11.16C10 11.03 10.16 10.82 10.3 10.66C10.44 10.5 10.49 10.38 10.58 10.2C10.67 10.02 10.62 9.86 10.55 9.72C10.48 9.58 9.92 8.21 9.69 7.65C9.46 7.11 9.23 7.18 9.06 7.18C8.9 7.18 8.83 7.34 8.83 7.34Z" />
                  </svg>
                  <span className="hidden sm:inline">WhatsApp</span>
                </a>
                <button
                  onClick={() => toggleWishlistItem(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`p-3.5 border border-outline-variant rounded-[10px] hover:bg-red-50 hover:text-red-500 transition-colors flex items-center justify-center ${isWishlisted ? 'text-red-500 border-red-200 bg-red-50' : 'text-text-muted bg-white'
                    }`}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}>
                    favorite
                  </span>
                </button>
              </div>
            </div>

            {/* Warranty Info */}
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span className="material-symbols-outlined text-sm text-secondary">verified</span>
              <span>{product.warranty || 'Limited Warranty'}</span>
            </div>
          </div>
        </div>

        {/* 3. "Required for Installation" Dynamic Bundle Widget */}
        {companions.length > 0 && (
          <div className="bg-surface-lowest border-2 border-primary/20 rounded-[16px] p-6 sm:p-8 mb-12 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-outline-variant pb-3">
              <span className="material-symbols-outlined text-secondary">extension</span>
              <div>
                <h3 className="text-base font-bold text-text-dark">Required & Recommended for Installation</h3>
                <p className="text-[11px] text-text-muted mt-0.5">Forget nothing! Check supply hoses, thread tapes, and sealants before beginning.</p>
              </div>
            </div>

            {/* Companion checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
              {companions.map((comp) => (
                <label
                  key={comp.id}
                  className={`flex items-start gap-3 p-3 border rounded-[10px] cursor-pointer transition-all duration-200 ${selectedCompanions[comp.id]
                      ? 'border-primary bg-surface-high/20'
                      : 'border-outline-variant bg-white hover:border-gray-400'
                    }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedCompanions[comp.id] || false}
                    onChange={() => handleCompanionCheckboxChange(comp.id)}
                    className="accent-primary rounded mt-1 cursor-pointer"
                  />
                  <img
                    src={comp.imageSrc}
                    alt=""
                    className="w-12 h-12 object-cover rounded bg-gray-50 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-text-dark truncate">{comp.title}</p>
                    <p className="text-[10px] text-text-muted mt-0.5">SKU: {comp.sku}</p>
                    <p className="text-[11px] font-semibold text-secondary mt-1">Available in Stock</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Bundle add CTA */}
            <div className="bg-gray-50 border border-outline-variant rounded-[10px] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold text-text-dark">Bundle Selection ({1 + Object.values(selectedCompanions).filter(Boolean).length} items selected)</p>
                <p className="text-xs text-text-muted mt-0.5">Get matched fittings and connection hoses together.</p>
              </div>
              <Button
                label="Add Installation Bundle to Inquiry"
                variant="primary"
                size="md"
                icon="library_add"
                onClick={handleAddBundleToCart}
              />
            </div>
          </div>
        )}

        {/* 4. Tabbed details spec sheets and review sheets */}
        <div className="bg-surface-lowest border border-outline-variant rounded-[16px] overflow-hidden shadow-sm">
          {/* Tabs bar */}
          <div className="flex overflow-x-auto scrollbar-none border-b border-outline-variant bg-gray-50">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-4 sm:px-6 py-3 sm:py-4 text-xs font-bold uppercase tracking-wider focus:outline-none transition-colors border-r border-outline-variant whitespace-nowrap ${activeTab === 'specs' ? 'bg-white text-primary border-t-2 border-t-primary' : 'text-text-muted hover:text-primary'
                }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 sm:px-6 py-3 sm:py-4 text-xs font-bold uppercase tracking-wider focus:outline-none transition-colors whitespace-nowrap ${activeTab === 'reviews' ? 'bg-white text-primary border-t-2 border-t-primary' : 'text-text-muted hover:text-primary'
                }`}
            >
              Customer Reviews ({productReviews.length})
            </button>
          </div>

          {/* Tab contents */}
          <div className="p-6 sm:p-8">
            {activeTab === 'specs' ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-text-dark mb-3">Product Overview</h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{product.description}</p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-text-dark mb-3">Specifications Table</h4>
                  <div className="border border-outline-variant rounded-[10px] overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <tbody>
                        {Object.entries(product.specifications).map(([key, val], idx) => (
                          <tr key={key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                            <td className="px-4 py-2.5 font-bold text-text-dark capitalize border-r border-outline-variant/60 w-1/3">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </td>
                            <td className="px-4 py-2.5 text-text-muted capitalize">
                              {val}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60">
                  <h4 className="text-sm font-bold text-text-dark">User Feedback</h4>
                  <span className="text-xs text-text-muted">Showing {productReviews.length} reviews</span>
                </div>

                {productReviews.length === 0 ? (
                  <div className="text-center py-6 text-text-muted text-xs">
                    No reviews yet. Be the first to review this product!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {productReviews.map((rev) => (
                      <div key={rev.id} className="pb-4 border-b border-outline-variant last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-text-dark">{rev.name}</span>
                            {rev.isPro && (
                              <span className="text-[9px] bg-primary text-white font-bold px-1.5 py-0.5 rounded">
                                PRO PLUMBER
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-text-muted">{rev.date}</span>
                        </div>
                        <Rating score={rev.rating} />
                        <p className="text-xs text-text-muted mt-2 leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
export default ProductDetails
