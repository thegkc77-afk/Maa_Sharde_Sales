import React from 'react'
import { Link } from 'react-router-dom'
import { Rating } from '../common/Rating'
import { WishlistIcon } from '../common/WishlistIcon'
import { Button } from '../common/Button'
import { getProductImage, DEFAULT_PRODUCT_PLACEHOLDER } from '../../data/productImageMap'

export const ProductCard = ({
  id,
  title,
  imageSrc,
  rating,
  reviewCount,
  isProGrade = false,
  isSale = false,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
  variant = 'grid',
  sku = '',
  specifications = {},
}) => {
  const resolvedImage = getProductImage(id, imageSrc)

  if (variant === 'list') {
    // Compact Spec-Sheet Table Row Format (for Pro Contractors)
    return (
      <div className="w-full bg-surface-lowest border border-outline-variant hover:bg-surface-high transition-colors rounded-[10px] p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Product image and basic text details */}
        <div className="flex items-center gap-4 w-full md:w-2/5">
          <Link to={`/categories/${specifications.category || 'all'}/${id}`} className="flex-shrink-0">
            <img
              src={resolvedImage}
              alt={title}
              className="w-16 h-16 object-cover rounded-[10px] bg-gray-50 border border-outline-variant"
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = DEFAULT_PRODUCT_PLACEHOLDER
              }}
            />
          </Link>
          <div className="min-w-0">
            <div className="flex gap-2 mb-1 flex-wrap">
              {isProGrade && (
                <span className="bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                  PRO GRADE
                </span>
              )}
              {isSale && (
                <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                  HOT ITEM
                </span>
              )}
            </div>
            <Link
              to={`/categories/${specifications.category || 'all'}/${id}`}
              className="text-sm font-bold text-text-dark hover:text-secondary hover:underline transition-all block truncate"
            >
              {title}
            </Link>
            <p className="text-[11px] text-text-muted mt-0.5">SKU: <span className="font-semibold">{sku}</span></p>
          </div>
        </div>

        {/* Tech Specs block */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 w-full md:w-2/5 text-xs text-text-muted border-t md:border-t-0 pt-3 md:pt-0 border-outline-variant">
          <div>Material: <span className="font-semibold text-text-dark">{specifications.material || 'N/A'}</span></div>
          <div>Size/Dia: <span className="font-semibold text-text-dark">{specifications.size || specifications.diameter || 'N/A'}</span></div>
          <div>Conn Type: <span className="font-semibold text-text-dark text-[10px]">{specifications.connectionType || 'N/A'}</span></div>
          {specifications.finish && (
            <div className="col-span-2">Finish: <span className="font-semibold text-text-dark">{specifications.finish}</span></div>
          )}
        </div>

        {/* Availability and Quick Actions */}
        <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-1/5 border-t md:border-t-0 pt-3 md:pt-0 border-outline-variant">
          <div className="text-right">
            <span className="text-xs font-bold text-secondary flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">verified</span>
              Genuine Supply
            </span>
            <p className="text-[10px] text-text-muted">Inquire for Quote</p>
          </div>
          
          <div className="flex items-center gap-2">
            <WishlistIcon
              productId={id}
              isWishlisted={isWishlisted}
              onToggle={onToggleWishlist}
            />
            <Button
              label="Inquire"
              variant="primary"
              size="sm"
              icon="chat"
              onClick={() => onAddToCart(id)}
            />
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'editorial') {
    return (
      <Link
        to={`/categories/${specifications.category || 'all'}/${id}`}
        className="group relative w-full h-[190px] rounded-[12px] overflow-hidden flex flex-col justify-end text-left focus:outline-none select-none bg-[#F8FAFC] cursor-pointer"
      >
        {/* Full-bleed Product Image */}
        <img
          src={resolvedImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = DEFAULT_PRODUCT_PLACEHOLDER
          }}
        />

        {/* Smooth Dark Bottom Gradient Overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
          }}
        />

        {/* Top-Left Compact Badges */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 flex-wrap pointer-events-none">
          {isProGrade && (
            <span className="bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
              PRO GRADE
            </span>
          )}
          {isSale && (
            <span className="bg-[#EF4444] text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
              FEATURED
            </span>
          )}
        </div>

        {/* Top-Right Circular Wishlist Icon */}
        <div className="absolute top-2.5 right-2.5 z-20">
          <WishlistIcon
            productId={id}
            isWishlisted={isWishlisted}
            onToggle={onToggleWishlist}
            className="!p-1.5 bg-white/90 backdrop-blur-sm shadow-sm !border-white/40"
          />
        </div>

        {/* Bottom Content & Hover Action */}
        <div className="relative p-4 z-20 flex flex-col w-full">
          <h3 className="text-sm font-bold text-white group-hover:text-[#EA580C] transition-colors duration-200 leading-tight line-clamp-2">
            {title}
          </h3>

          <div className="flex items-center gap-2 mt-1.5 text-[11px] text-white/90 font-medium">
            <span className="flex items-center gap-1">
              <span className="text-amber-400">★</span>
              <span>{rating}</span>
              <span className="text-white/70">({reviewCount})</span>
            </span>
            <span className="text-white/40">•</span>
            <span className="text-emerald-300 font-semibold">Available</span>
          </div>

          <div className="max-h-0 opacity-0 translate-y-2 group-hover:max-h-10 group-hover:opacity-100 group-hover:translate-y-0 group-hover:mt-2.5 overflow-hidden transition-all duration-300 ease-out">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onAddToCart(id)
              }}
              className="w-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-[11px] font-bold px-3 py-1.5 rounded-[6px] flex items-center justify-center gap-1.5 shadow-md transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">add_shopping_cart</span>
              <span>Add to Inquiry</span>
            </button>
          </div>
        </div>
      </Link>
    )
  }

  // Standard Consumer Grid View Card Format (with rich hover animations)
  return (
    <div className="group relative bg-surface-lowest border border-outline-variant rounded-[10px] overflow-hidden flex flex-col h-full hover-lift custom-shadow hover:custom-shadow-hover transition-all duration-200">
      
      {/* Absolute Badges Block */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {isProGrade && (
          <span className="bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
            PRO GRADE
          </span>
        )}
        {isSale && (
          <span className="bg-[#EF4444] text-white text-[9px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
            FEATURED
          </span>
        )}
      </div>

      {/* Absolute Wishlist Button */}
      <div className="absolute top-3 right-3 z-10">
        <WishlistIcon
          productId={id}
          isWishlisted={isWishlisted}
          onToggle={onToggleWishlist}
        />
      </div>

      {/* Product Image Panel */}
      <Link
        to={`/categories/${specifications.category || 'all'}/${id}`}
        className="w-full h-[240px] bg-gray-50 flex items-center justify-center overflow-hidden border-b border-outline-variant"
      >
        <img
          src={resolvedImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = DEFAULT_PRODUCT_PLACEHOLDER
          }}
        />
      </Link>

      {/* Product Information Panel */}
      <div className="p-4 flex flex-col flex-grow gap-2.5">
        {/* Brand Tag */}
        {specifications.brand && (
          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none">
            {specifications.brand}
          </span>
        )}
        
        {/* Title */}
        <Link
          to={`/categories/${specifications.category || 'all'}/${id}`}
          className="text-sm font-semibold text-text-dark group-hover:text-secondary transition-colors duration-150 line-clamp-2 h-10 overflow-hidden leading-snug"
        >
          {title}
        </Link>

        {/* Rating stars display */}
        <div className="flex items-center gap-1.5">
          <Rating score={rating} />
          <span className="text-[11px] text-text-muted font-medium">({reviewCount})</span>
        </div>

        {/* Availability & Wholesale Status (No Price) */}
        <div className="flex items-center justify-between mt-auto pt-1 text-xs">
          <span className="font-bold text-secondary flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">verified</span>
            Available
          </span>
          <span className="text-[11px] text-text-muted font-medium">Wholesale & Retail</span>
        </div>

        {/* Dynamic Action Button */}
        <Button
          label="Add to Inquiry"
          variant="primary"
          size="sm"
          icon="add_shopping_cart"
          className="w-full mt-2 group-hover:bg-secondary group-hover:text-text-dark transition-colors duration-250"
          onClick={() => onAddToCart(id)}
        />
      </div>
    </div>
  )
}
export default ProductCard
