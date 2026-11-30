import React from 'react'
import { useNavigate } from 'react-router-dom'

export const ComingSoonModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2C59]/60 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-[16px] shadow-2xl border border-gray-200 overflow-hidden animate-scaleUp">
        
        {/* Header Bar */}
        <div className="bg-[#0F2C59] px-6 py-5 text-white flex items-start justify-between border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F97316]"></span>
              <span className="text-[11px] font-bold tracking-wider text-orange-400 uppercase">
                Maa Sharde Store Notice
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Catalog Expansion in Progress
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            We are currently updating our online catalog with our complete warehouse inventory, including additional manufacturer product lines and contractor bulk items.
          </p>

          {/* Need Products Immediately Box */}
          <div className="bg-gray-50 rounded-[12px] border border-gray-200 p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#0F2C59] text-base">support_agent</span>
              <span className="text-xs font-bold text-[#0F2C59] uppercase tracking-wider">
                Need an item not listed online?
              </span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">
              Our showroom and sales counter carry full stocks for immediate pickup, project quotations, and delivery.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-gray-200 text-xs text-gray-700">
              <div className="flex items-center gap-1.5 font-medium">
                <span className="material-symbols-outlined text-xs text-[#F97316]">phone</span>
                <a href="https://wa.me/919955556049" target="_blank" rel="noopener noreferrer" className="hover:text-green-600">
                  +91 99555 56049
                </a>
              </div>
              <span className="hidden sm:inline text-gray-300">•</span>
              <div className="flex items-center gap-1.5 font-medium">
                <span className="material-symbols-outlined text-xs text-[#F97316]">schedule</span>
                <span>Mon–Sat: 10 AM – 8 PM</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                onClose()
                navigate('/contact')
              }}
              className="w-full py-3 rounded-[8px] bg-[#0F2C59] text-white hover:bg-[#F97316] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">mail</span>
              <span>Contact Sales Desk for Orders</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ComingSoonModal
