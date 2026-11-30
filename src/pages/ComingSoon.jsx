import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'

export const ComingSoon = () => {
  const navigate = useNavigate()

  return (
    <div className="w-full bg-background py-8 sm:py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[880px] mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-text-muted mb-8 uppercase tracking-wider font-semibold">
          <button onClick={() => navigate('/')} className="hover:text-secondary cursor-pointer">Home</button>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <span className="text-text-dark">Store Notice</span>
        </div>

        {/* Main Notice Box */}
        <div className="bg-white border border-gray-200 rounded-[16px] overflow-hidden shadow-sm mb-8">
          <div className="bg-[#0F2C59] p-8 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#F97316]"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                Official Store Update
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Catalog Expansion in Progress
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-2 max-w-xl leading-relaxed">
              We are actively uploading hundreds of authorized manufacturer product listings, detailed dimensional blueprints, and contractor pricing to our digital showroom.
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-5 rounded-[12px] bg-gray-50 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-[8px] bg-[#0F2C59]/10 text-[#0F2C59] flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">inventory_2</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">Over 500+ Items</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Complete range of PVC, CPVC, SWR fittings, brass valves, and bathroom fixtures.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-[12px] bg-gray-50 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-[8px] bg-[#0F2C59]/10 text-[#0F2C59] flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">verified</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">Genuine Brands</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Authorized supply from Tata Pipes, Prince, Ashirvad, Supreme, Jaquar, Parryware, and Sintex.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-[12px] bg-gray-50 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-[8px] bg-[#0F2C59]/10 text-[#0F2C59] flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-xl">local_shipping</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">Immediate Fulfillment</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Physical counter sales, wholesale billing, and site delivery are operating normally.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Support & Orders Banner */}
            <div className="bg-[#0F2C59]/5 border border-[#0F2C59]/15 rounded-[12px] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-[#0F2C59]">Need an immediate quote or bulk order?</h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  Contact our sales desk directly for item availability and wholesale estimates.
                </p>
              </div>
              <Button
                label="Contact Sales Desk"
                variant="primary"
                size="sm"
                icon="call"
                onClick={() => navigate('/contact')}
              />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center justify-center pt-4">
          <button
            onClick={() => navigate('/')}
            className="text-xs font-semibold text-gray-500 hover:text-[#0F2C59] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ComingSoon
