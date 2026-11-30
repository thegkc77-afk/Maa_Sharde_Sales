import React from 'react'

export const BrandLogos = {
  'tata-pipes': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 100 40" className="h-7 w-auto" fill="none">
          <circle cx="20" cy="20" r="16" fill="#00539B" />
          <path d="M12 16h16M20 16v12M15 22h10" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <text x="42" y="24" fill="#00539B" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.5">TATA</text>
        </svg>
      </div>
      <span className="text-[9px] font-black tracking-widest text-[#00539B] uppercase mt-0.5">PIPES</span>
    </div>
  ),
  'prince': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 120 40" className="h-7 w-auto" fill="none">
          <path d="M10 24L14 12L20 18L26 12L30 24H10Z" fill="#E31E24" />
          <circle cx="14" cy="10" r="1.5" fill="#E31E24" />
          <circle cx="20" cy="15" r="1.5" fill="#E31E24" />
          <circle cx="26" cy="10" r="1.5" fill="#E31E24" />
          <text x="36" y="25" fill="#1A2B49" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.5">PRINCE</text>
        </svg>
      </div>
      <span className="text-[8.5px] font-bold tracking-wider text-[#E31E24] uppercase">PIPES & FITTINGS</span>
    </div>
  ),
  'ashirvad': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 125 36" className="h-7 w-auto" fill="none">
          <path d="M15 6C15 6 7 17 7 22C7 26.4 10.6 30 15 30C19.4 30 23 26.4 23 22C23 17 15 6 15 6Z" fill="#FDB913" />
          <path d="M15 12C15 12 10 20 10 23C10 25.8 12.2 28 15 28" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round" />
          <text x="30" y="23" fill="#D31820" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" letterSpacing="-0.3">ashirvad</text>
        </svg>
      </div>
      <span className="text-[8px] font-semibold text-gray-500 tracking-tight">by aliaxis</span>
    </div>
  ),
  'supreme': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="bg-[#E31E24] px-3.5 py-1 rounded-[4px] shadow-sm flex items-center justify-center">
        <span className="text-white font-black text-sm tracking-tight italic">Supreme</span>
      </div>
      <span className="text-[8px] font-bold text-[#004B87] uppercase tracking-wider mt-1">Total Piping Solutions</span>
    </div>
  ),
  'jaquar': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 110 32" className="h-6.5 w-auto" fill="none">
          <circle cx="12" cy="10" r="3" fill="#F97316" />
          <text x="18" y="22" fill="#0F172A" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5">jaquar</text>
        </svg>
      </div>
      <span className="text-[8px] font-medium text-gray-500 uppercase tracking-widest">Experience Bathing</span>
    </div>
  ),
  'parryware': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 120 34" className="h-6.5 w-auto" fill="none">
          <path d="M6 18C10 10 16 12 18 18C14 26 8 24 6 18Z" fill="#003366" opacity="0.85" />
          <path d="M14 14C18 6 24 8 26 14C22 22 16 20 14 14Z" fill="#F97316" opacity="0.9" />
          <text x="32" y="22" fill="#003366" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16">Parryware</text>
        </svg>
      </div>
      <span className="text-[8px] font-semibold text-[#003366] tracking-wide">Always in Fashion</span>
    </div>
  ),
  'crompton': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 120 34" className="h-6.5 w-auto" fill="none">
          <circle cx="14" cy="17" r="10" stroke="#0072CE" strokeWidth="2.5" />
          <path d="M14 7v20M7 14l14 6M7 20l14-6" stroke="#0072CE" strokeWidth="1.8" />
          <text x="30" y="22" fill="#0072CE" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.2">Crompton</text>
        </svg>
      </div>
      <span className="text-[8px] font-bold text-gray-500 uppercase tracking-wider">Pumps & Motors</span>
    </div>
  ),
  'cri-pumps': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 120 34" className="h-6.5 w-auto" fill="none">
          <rect x="4" y="6" width="22" height="22" rx="3" fill="#008852" />
          <path d="M10 17h10M15 12v10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <text x="32" y="22" fill="#008852" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16">C.R.I.</text>
        </svg>
      </div>
      <span className="text-[8px] font-bold text-[#E31E24] uppercase tracking-wider">PUMPS</span>
    </div>
  ),
  'ksb': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 90 34" className="h-7 w-auto" fill="none">
          <rect x="4" y="4" width="82" height="26" rx="4" fill="#003B70" />
          <text x="45" y="22" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" letterSpacing="2">KSB</text>
        </svg>
      </div>
      <span className="text-[8px] font-bold text-[#003B70] uppercase tracking-wider mt-0.5">Pumps & Valves</span>
    </div>
  ),
  'sintex': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 110 34" className="h-6.5 w-auto" fill="none">
          <path d="M8 24C12 20 16 28 20 24C24 20 28 28 32 24" stroke="#005BAA" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="11" r="5" fill="#F58220" />
          <text x="36" y="23" fill="#005BAA" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.5">SINTEX</text>
        </svg>
      </div>
      <span className="text-[8px] font-bold text-[#F58220] uppercase tracking-wider">Water Storage</span>
    </div>
  ),
  'hindware': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 120 34" className="h-6.5 w-auto" fill="none">
          <circle cx="14" cy="17" r="9" fill="#E31E24" />
          <path d="M10 17h8M14 13v8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <text x="30" y="23" fill="#1A202C" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" letterSpacing="-0.2">hindware</text>
        </svg>
      </div>
      <span className="text-[8px] font-semibold text-[#E31E24] uppercase tracking-wider">Sinks &amp; Sanitaryware</span>
    </div>
  ),
  'leader': () => (
    <div className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 110 34" className="h-6.5 w-auto" fill="none">
          <rect x="4" y="6" width="22" height="22" rx="4" fill="#D97706" />
          <path d="M9 20L15 12L21 20H9Z" fill="#FFFFFF" />
          <text x="32" y="23" fill="#92400E" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="17" letterSpacing="0.5">LEADER</text>
        </svg>
      </div>
      <span className="text-[8px] font-bold text-gray-500 uppercase tracking-wider">Valves &amp; Cocks</span>
    </div>
  )
}

export const BrandCard = ({ brandId, brandName, logoUrl }) => {
  const LogoRenderer = brandId ? BrandLogos[brandId] : null

  return (
    <div
      className="flex-shrink-0 w-[190px] sm:w-[210px] h-[86px] px-5 py-3 bg-white border border-gray-200/90 hover:border-[#0F2C59]/30 rounded-[14px] flex items-center justify-center select-none shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 group"
    >
      {/* Logo container */}
      <div className="flex items-center justify-center w-full">
        {LogoRenderer ? (
          <div className="group-hover:scale-105 transition-transform duration-200">
            <LogoRenderer />
          </div>
        ) : logoUrl ? (
          <img
            src={logoUrl}
            alt={`${brandName} official logo`}
            className="h-8 max-w-full object-contain"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center">
            <span className="text-sm font-black text-[#0F2C59] tracking-tight">{brandName}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default BrandCard
