import React from 'react'
import { useNavigate } from 'react-router-dom'

// Comprehensive categorization mapping as requested
export const megaMenuData = [
  {
    id: 'kitchen',
    name: 'Kitchen Products',
    icon: 'kitchen',
    accentColor: 'hover:text-amber-500 border-amber-500',
    iconColor: 'text-amber-500',
    bgLight: 'bg-amber-500/5',
    items: [
      { name: 'Kitchen Sink (Single Bowl)', query: 'Kitchen Sink (Single Bowl)' },
      { name: 'Kitchen Sink (Double Bowl)', query: 'Kitchen Sink (Double Bowl)' },
      { name: 'Stainless Steel Sink', query: 'Stainless Steel Sink' },
      { name: 'Quartz Kitchen Sink', query: 'Quartz Kitchen Sink' },
      { name: 'Kitchen Faucet', query: 'Kitchen Faucet' },
      { name: 'Pull-Out Kitchen Faucet', query: 'Pull-Out Kitchen Faucet' },
      { name: 'Mixer Tap', query: 'Mixer Tap' },
      { name: 'Water Purifier Tap', query: 'Water Purifier Tap' },
      { name: 'Soap Dispenser', query: 'Soap Dispenser' },
      { name: 'Sink Waste Coupling', query: 'Sink Waste Coupling' },
      { name: 'Sink Drain Pipe', query: 'Sink Drain Pipe' },
      { name: 'Bottle Trap', query: 'Bottle Trap' },
      { name: 'Angle Valve', query: 'Angle Valve' },
      { name: 'Flexible Hose', query: 'Flexible Hose' },
      { name: 'Kitchen Mixer', query: 'Kitchen Mixer' },
      { name: 'RO Water Faucet', query: 'RO Water Faucet' },
      { name: 'Dish Rack', query: 'Dish Rack' },
      { name: 'Sink Strainer', query: 'Sink Strainer' },
      { name: 'Kitchen Spray Head', query: 'Kitchen Spray Head' },
      { name: 'Corner Sink', query: 'Corner Sink' }
    ]
  },
  {
    id: 'bathroom',
    name: 'Bathroom Products',
    icon: 'bathroom',
    accentColor: 'hover:text-teal-500 border-teal-500',
    iconColor: 'text-teal-500',
    bgLight: 'bg-teal-500/5',
    items: [
      { name: 'Wash Basin', query: 'Wash Basin' },
      { name: 'Wall Hung Wash Basin', query: 'Wall Hung Wash Basin' },
      { name: 'Counter Top Basin', query: 'Counter Top Basin' },
      { name: 'Pedestal Basin', query: 'Pedestal Basin' },
      { name: 'Basin Mixer', query: 'Basin Mixer' },
      { name: 'Pillar Cock', query: 'Pillar Cock' },
      { name: 'Bib Cock', query: 'Bib Cock' },
      { name: 'Shower Head', query: 'Shower Head' },
      { name: 'Rain Shower', query: 'Rain Shower' },
      { name: 'Hand Shower', query: 'Hand Shower' },
      { name: 'Shower Arm', query: 'Shower Arm' },
      { name: 'Diverter', query: 'Diverter' },
      { name: 'Health Faucet', query: 'Health Faucet' },
      { name: 'Toilet Seat (WC)', query: 'Toilet Seat (WC)' },
      { name: 'Wall Hung Toilet', query: 'Wall Hung Toilet' },
      { name: 'One Piece Closet', query: 'One Piece Closet' },
      { name: 'Two Piece Closet', query: 'Two Piece Closet' },
      { name: 'Flush Tank', query: 'Flush Tank' },
      { name: 'Flush Plate', query: 'Flush Plate' },
      { name: 'Urinal', query: 'Urinal' },
      { name: 'Bathroom Mirror', query: 'Bathroom Mirror' },
      { name: 'Towel Rack', query: 'Towel Rack' },
      { name: 'Soap Holder', query: 'Soap Holder' },
      { name: 'Tumbler Holder', query: 'Tumbler Holder' },
      { name: 'Robe Hook', query: 'Robe Hook' },
      { name: 'Toilet Paper Holder', query: 'Toilet Paper Holder' },
      { name: 'Floor Drain', query: 'Floor Drain' },
      { name: 'Bottle Trap', query: 'Bottle Trap' },
      { name: 'Angle Cock', query: 'Angle Cock' },
      { name: 'Stop Valve', query: 'Stop Valve' }
    ]
  },
  {
    id: 'pipes',
    name: 'Pipes & Fittings',
    icon: 'schema',
    accentColor: 'hover:text-blue-500 border-blue-500',
    iconColor: 'text-blue-500',
    bgLight: 'bg-blue-500/5',
    items: [
      // Sub-headings can be simulated or represented
      { name: '— PIPES —', isHeader: true },
      { name: 'PVC Pipe', query: 'PVC Pipe' },
      { name: 'CPVC Pipe', query: 'CPVC Pipe' },
      { name: 'UPVC Pipe', query: 'UPVC Pipe' },
      { name: 'HDPE Pipe', query: 'HDPE Pipe' },
      { name: 'PPR Pipe', query: 'PPR Pipe' },
      { name: 'GI Pipe', query: 'GI Pipe' },
      { name: 'Copper Pipe', query: 'Copper Pipe' },
      { name: 'Stainless Steel Pipe', query: 'Stainless Steel Pipe' },
      { name: '— FITTINGS —', isHeader: true },
      { name: 'Elbow (45°)', query: 'Elbow (45°)' },
      { name: 'Elbow (90°)', query: 'Elbow (90°)' },
      { name: 'Tee', query: 'Tee' },
      { name: 'Reducer', query: 'Reducer' },
      { name: 'Coupling', query: 'Coupling' },
      { name: 'Union', query: 'Union' },
      { name: 'Socket', query: 'Socket' },
      { name: 'End Cap', query: 'End Cap' },
      { name: 'Plug', query: 'Plug' },
      { name: 'Nipple', query: 'Nipple' },
      { name: 'Cross Tee', query: 'Cross Tee' },
      { name: 'Bush', query: 'Bush' },
      { name: 'Adapter', query: 'Adapter' },
      { name: 'Flange', query: 'Flange' },
      { name: 'Pipe Clamp', query: 'Pipe Clamp' },
      { name: 'Saddle Clamp', query: 'Saddle Clamp' },
      { name: 'Flexible Connector', query: 'Flexible Connector' },
      { name: 'Pipe Sleeve', query: 'Pipe Sleeve' },
      { name: 'Compression Fitting', query: 'Compression Fitting' },
      { name: 'Threaded Connector', query: 'Threaded Connector' }
    ]
  },
  {
    id: 'valves',
    name: 'Valves',
    icon: 'settings_input_component',
    accentColor: 'hover:text-red-500 border-red-500',
    iconColor: 'text-red-500',
    bgLight: 'bg-red-500/5',
    items: [
      { name: 'Ball Valve', query: 'Ball Valve' },
      { name: 'Gate Valve', query: 'Gate Valve' },
      { name: 'Globe Valve', query: 'Globe Valve' },
      { name: 'Butterfly Valve', query: 'Butterfly Valve' },
      { name: 'Check Valve', query: 'Check Valve' },
      { name: 'Non Return Valve (NRV)', query: 'Non Return Valve (NRV)' },
      { name: 'Foot Valve', query: 'Foot Valve' },
      { name: 'Angle Valve', query: 'Angle Valve' },
      { name: 'Stop Valve', query: 'Stop Valve' },
      { name: 'Float Valve', query: 'Float Valve' },
      { name: 'Pressure Reducing Valve (PRV)', query: 'Pressure Reducing Valve' },
      { name: 'Safety Valve', query: 'Safety Valve' },
      { name: 'Solenoid Valve', query: 'Solenoid Valve' },
      { name: 'Needle Valve', query: 'Needle Valve' },
      { name: 'Diaphragm Valve', query: 'Diaphragm Valve' },
      { name: 'Plug Valve', query: 'Plug Valve' },
      { name: 'Control Valve', query: 'Control Valve' },
      { name: 'Air Release Valve', query: 'Air Release Valve' },
      { name: 'Flush Valve', query: 'Flush Valve' },
      { name: 'Mixer Valve', query: 'Mixer Valve' }
    ]
  },
  {
    id: 'tools',
    name: 'Accessories',
    icon: 'build',
    accentColor: 'hover:text-emerald-500 border-emerald-500',
    iconColor: 'text-emerald-500',
    bgLight: 'bg-emerald-500/5',
    items: [
      { name: 'PTFE Thread Seal Tape', query: 'PTFE' },
      { name: 'Pipe Sealant', query: 'Pipe Sealant' },
      { name: 'Rubber Washer', query: 'Rubber Washer' },
      { name: 'O-Ring Kit', query: 'O-Ring Kit' },
      { name: 'Hose Clamp', query: 'Hose Clamp' },
      { name: 'Flexible Braided Hose', query: 'Flexible Braided Hose' },
      { name: 'Pipe Hanger', query: 'Pipe Hanger' },
      { name: 'Wall Flange', query: 'Wall Flange' },
      { name: 'Pipe Clip', query: 'Pipe Clip' },
      { name: 'Drain Cover', query: 'Drain Cover' },
      { name: 'Floor Trap', query: 'Floor Trap' },
      { name: 'Gasket', query: 'Gasket' },
      { name: 'Expansion Plug', query: 'Expansion Plug' },
      { name: 'Silicone Sealant', query: 'Silicone Sealant' },
      { name: 'Water Meter', query: 'Water Meter' },
      { name: 'Pressure Gauge', query: 'Pressure Gauge' }
    ]
  }
]

export const StickyNavBarCard = ({ onClose, categoryId }) => {
  const navigate = useNavigate()
  const [filterText, setFilterText] = React.useState('')

  const handleItemClick = (categoryId, itemQuery) => {
    if (onClose) onClose()
    navigate(`/categories/${categoryId}?q=${encodeURIComponent(itemQuery)}`)
  }

  const handleCategoryHeaderClick = (categoryId) => {
    if (onClose) onClose()
    navigate(`/categories/${categoryId}`)
  }

  if (categoryId) {
    const category = megaMenuData.find(cat => cat.id === categoryId)
    if (!category) return null

    const regularItems = category.items.filter(item => !item.isHeader)
    const displayedItems = filterText
      ? regularItems.filter(item => item.name.toLowerCase().includes(filterText.toLowerCase()))
      : category.items

    const isRightAligned = categoryId === 'tools' || categoryId === 'valves'

    return (
      <div 
        className={`absolute top-14 ${
          isRightAligned ? 'right-0 sm:right-auto sm:left-0 lg:right-0 lg:left-auto' : 'left-0'
        } w-[340px] sm:w-[500px] md:w-[560px] bg-surface-lowest border border-outline-variant rounded-b-[14px] shadow-[0_20px_50px_rgba(0,0,0,0.25)] z-50 overflow-hidden text-text-dark animate-fadeIn`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative top accent */}
        <div className="h-[3px] bg-gradient-to-r from-primary to-secondary w-full" />
        
        <div className="p-4 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-outline-variant">
            <button
              onClick={() => handleCategoryHeaderClick(category.id)}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className={`p-2 rounded-[8px] ${category.bgLight} transition-all group-hover:scale-105 duration-200`}>
                <span className={`material-symbols-outlined text-xl select-none ${category.iconColor}`}>
                  {category.icon}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-text-dark group-hover:text-secondary transition-colors duration-150">
                  {category.name}
                </span>
                <span className="text-[10px] text-text-muted font-medium">
                  {regularItems.length} Products Available
                </span>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-surface-high text-secondary border border-outline-variant">
                {regularItems.length} Products
              </span>
              {onClose && (
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-text-muted hover:text-text-dark hover:bg-surface-high transition-colors focus:outline-none"
                  title="Close Menu"
                >
                  <span className="material-symbols-outlined text-sm select-none">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Item Filter Input */}
          <div className="relative mb-2.5">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted text-sm select-none">
              search
            </span>
            <input
              type="text"
              placeholder={`Filter all ${category.name.toLowerCase()}...`}
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full bg-surface-high/60 border border-outline-variant text-xs pl-8 pr-7 py-1.5 rounded-[8px] text-text-dark placeholder:text-text-muted outline-none focus:border-secondary transition-colors"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-dark text-xs select-none"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sub-items list (2 Columns on small/medium screens) */}
          <div className="max-h-[360px] overflow-y-auto scrollbar-thin pr-1">
            {displayedItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1">
                {displayedItems.map((item, idx) => {
                  if (item.isHeader) {
                    return (
                      <div
                        key={`hdr-${idx}`}
                        className="col-span-full text-[9px] font-bold text-text-muted tracking-wider uppercase pt-2 pb-1 select-none border-b border-outline-variant/30 mb-0.5 first:pt-0"
                      >
                        {item.name}
                      </div>
                    )
                  }
                  return (
                    <button
                      key={`item-${idx}`}
                      onClick={() => handleItemClick(category.id, item.query)}
                      className="group flex items-center justify-between text-left text-xs font-semibold text-text-muted hover:text-secondary hover:bg-surface-high transition-all py-1.5 px-2 rounded-[6px] focus:outline-none"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-secondary transition-colors flex-shrink-0" />
                        <span className="truncate group-hover:translate-x-0.5 transition-transform duration-200">
                          {item.name}
                        </span>
                      </div>
                      <span className="material-symbols-outlined text-xs select-none opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 text-secondary flex-shrink-0">
                        chevron_right
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-text-muted">
                No items matching "{filterText}"
              </div>
            )}
          </div>

          {/* Footer View All Link */}
          <div className="mt-2.5 pt-2 border-t border-outline-variant/60 flex items-center justify-between">
            <button
              onClick={() => handleCategoryHeaderClick(category.id)}
              className="w-full py-2 bg-primary/5 hover:bg-secondary hover:text-text-dark text-primary font-bold text-xs rounded-[8px] transition-all flex items-center justify-center gap-1.5 group"
            >
              <span>View All {category.name} ({regularItems.length} Products)</span>
              <span className="material-symbols-outlined text-sm select-none group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="absolute left-2 right-2 sm:left-4 sm:right-4 lg:left-10 lg:right-10 top-12 sm:top-14 bg-surface-lowest border border-outline-variant rounded-b-[16px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] z-50 overflow-hidden text-text-dark animate-fadeIn max-h-[75vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Decorative premium top gradient bar */}
      <div className="h-[3px] bg-gradient-to-r from-primary via-secondary to-tertiary w-full" />

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-outline-variant p-6 gap-y-6 md:gap-y-0">
        {megaMenuData.map((category) => (
          <div key={category.id} className="flex flex-col px-4 first:pl-0 last:pr-0">
            {/* Category Header */}
            <button
              onClick={() => handleCategoryHeaderClick(category.id)}
              className="flex items-center gap-2 pb-3 mb-3 border-b-2 border-transparent hover:border-secondary text-left w-full transition-all group focus:outline-none"
            >
              <div className={`p-1.5 rounded-[8px] ${category.bgLight} transition-colors group-hover:scale-105 duration-200`}>
                <span className={`material-symbols-outlined text-lg select-none ${category.iconColor}`}>
                  {category.icon}
                </span>
              </div>
              <span className="text-sm font-bold tracking-tight text-text-dark group-hover:text-secondary transition-colors duration-150">
                {category.name}
              </span>
            </button>

            {/* Sub-items list */}
            <div className="flex flex-col gap-1 max-h-[360px] overflow-y-auto scrollbar-thin pr-1">
              {category.items.map((item, idx) => {
                if (item.isHeader) {
                  return (
                    <div
                      key={`hdr-${idx}`}
                      className="text-[10px] font-bold text-text-muted tracking-wider uppercase pt-2 pb-1 select-none border-b border-outline-variant/30 mb-1 first:pt-0"
                    >
                      {item.name}
                    </div>
                  )
                }
                return (
                  <button
                    key={`item-${idx}`}
                    onClick={() => handleItemClick(category.id, item.query)}
                    className="group flex items-center justify-between text-left text-xs font-semibold text-text-muted hover:text-secondary transition-all py-1.5 px-2 hover:bg-surface-high rounded-[6px] focus:outline-none"
                  >
                    <span className="truncate group-hover:translate-x-1 transition-transform duration-200">
                      {item.name}
                    </span>
                    <span className="material-symbols-outlined text-xs select-none opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 text-secondary">
                      chevron_right
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Premium Footer section inside the mega menu card */}
      <div className="bg-surface-high/30 px-4 sm:px-8 py-3 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-text-muted tracking-wider uppercase">
          🔧 Residential Plumbing Fixtures & Professional Contractor Procurement
        </span>
        <button
          onClick={() => {
            if (onClose) onClose()
            navigate('/categories/all')
          }}
          className="text-xs font-bold text-secondary hover:text-orange-600 hover:underline transition-colors uppercase tracking-wider flex items-center gap-1"
        >
          <span>Explore All Departments</span>
          <span className="material-symbols-outlined text-sm select-none">arrow_forward</span>
        </button>
      </div>
    </div>
  )
}
