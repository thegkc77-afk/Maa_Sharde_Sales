import React from 'react'

export const CategoryCard = ({
  title,
  imageSrc,
  itemCount,
  onClick,
  variant = 'square',
}) => {
  if (variant === 'circular') {
    return (
      <button
        onClick={onClick}
        className="group flex flex-col items-center text-center gap-3 focus:outline-none select-none"
      >
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-outline-variant bg-gray-50 flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:border-secondary transition-all duration-200">
          <img
            src={imageSrc}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-bold text-text-dark group-hover:text-secondary transition-colors duration-150">
            {title}
          </span>
        </div>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className="group relative w-full h-[190px] rounded-[12px] overflow-hidden shadow-sm hover:shadow-lg border border-outline-variant flex items-end justify-start text-left focus:outline-none select-none bg-surface-high cursor-pointer transition-all duration-300"
    >
      <img
        src={imageSrc}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-10" />
      
      <div className="relative p-5 z-20 flex items-center justify-between gap-2 w-full">
        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-secondary transition-colors duration-150 leading-tight">
          {title}
        </h3>
        <span className="material-symbols-outlined text-sm text-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0">
          arrow_forward
        </span>
      </div>
    </button>
  )
}
export default CategoryCard
