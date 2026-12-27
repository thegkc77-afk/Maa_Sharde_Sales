/**
 * Reusable Product Image Mapping System for Maa Sharde Sales
 * Maps each product by its unique ID to its accurate product-focused image.
 */

export const DEFAULT_PRODUCT_PLACEHOLDER = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="%23F8FAFC"/><rect x="120" y="120" width="360" height="360" rx="24" fill="%23F1F5F9" stroke="%23CBD5E1" stroke-width="4" stroke-dasharray="8 8"/><path d="M250 240 L350 240 L350 340 L250 340 Z" fill="none" stroke="%2364748B" stroke-width="6"/><circle cx="300" cy="290" r="24" fill="%2364748B"/><path d="M220 400 L380 400" stroke="%2394A3B8" stroke-width="4" stroke-linecap="round"/><text x="300" y="440" font-family="system-ui, sans-serif" font-size="18" font-weight="bold" fill="%23334155" text-anchor="middle">MAA SHARDE SALES</text><text x="300" y="468" font-family="system-ui, sans-serif" font-size="14" fill="%2364748B" text-anchor="middle">Hardware Product Image</text></svg>`

export const productImageMap = {
  // ==========================================
  // 1. KITCHEN PLUMBING & FIXTURES
  // ==========================================
  'KITCHEN-SINK-SB1': {
    id: 'KITCHEN-SINK-SB1',
    name: 'Single Bowl Stainless Steel Kitchen Sink (24×18 Inch)',
    image: '/products/real/kitchen-sink-single.jpg',
    fallback: '/products/kitchen/sink_single_ss.svg',
  },
  'sink-single-24x18': {
    id: 'sink-single-24x18',
    name: 'Single Bowl Stainless Steel Kitchen Sink (24×18 Inch)',
    image: '/products/real/kitchen-sink-single.jpg',
    fallback: '/products/kitchen/sink_single_ss.svg',
  },

  'KITCHEN-SINK-DB2': {
    id: 'KITCHEN-SINK-DB2',
    name: 'Double Bowl Stainless Steel Kitchen Sink (37×18 Inch)',
    image: '/products/real/kitchen-sink-double.jpg',
    fallback: '/products/kitchen/sink_double_ss.svg',
  },
  'sink-double-37x18': {
    id: 'sink-double-37x18',
    name: 'Double Bowl Stainless Steel Kitchen Sink (37×18 Inch)',
    image: '/products/real/kitchen-sink-double.jpg',
    fallback: '/products/kitchen/sink_double_ss.svg',
  },

  'KITCHEN-SINK-QZ1': {
    id: 'KITCHEN-SINK-QZ1',
    name: 'Quartz Granite Kitchen Sink - Matte Black (24×18 Inch)',
    image: '/products/real/kitchen-sink-quartz.jpg',
    fallback: '/products/kitchen/sink_black_granite.svg',
  },
  'sink-quartz-24x18': {
    id: 'sink-quartz-24x18',
    name: 'Quartz Granite Kitchen Sink - Matte Black (24×18 Inch)',
    image: '/products/real/kitchen-sink-quartz.jpg',
    fallback: '/products/kitchen/sink_black_granite.svg',
  },

  'KITCHEN-FAUCET-PD1': {
    id: 'KITCHEN-FAUCET-PD1',
    name: 'Jaguar Pull-Down 360° Swivel Chrome Kitchen Faucet',
    image: '/products/real/kitchen-faucet-pulldown.jpg',
    fallback: '/products/kitchen/faucet_pulldown.svg',
  },
  'faucet-jaguar-pulldown': {
    id: 'faucet-jaguar-pulldown',
    name: 'Jaguar Pull-Down 360° Swivel Chrome Kitchen Faucet',
    image: '/products/real/kitchen-faucet-pulldown.jpg',
    fallback: '/products/kitchen/faucet_pulldown.svg',
  },

  'KITCHEN-FAUCET-SWAN': {
    id: 'KITCHEN-FAUCET-SWAN',
    name: 'Swan Neck Flexible Silicone Spout Kitchen Sink Tap',
    image: '/products/real/kitchen-faucet-swanneck.jpg',
    fallback: '/products/kitchen/faucet_swanneck.svg',
  },

  'KITCHEN-FAUCET-MIXER': {
    id: 'KITCHEN-FAUCET-MIXER',
    name: 'Parryware Dual Lever Hot & Cold Brass Sink Mixer Tap',
    image: '/products/real/kitchen-faucet-mixer.jpg',
    fallback: '/products/kitchen/faucet_sinkmixer.svg',
  },

  'KITCHEN-FAUCET-RO1': {
    id: 'KITCHEN-FAUCET-RO1',
    name: 'Solid Brass Chrome RO Drinking Water Purifier Tap',
    image: '/products/real/kitchen-faucet-ro.jpg',
    fallback: '/products/kitchen/faucet_ro.svg',
  },

  'KITCHEN-COUP-1': {
    id: 'KITCHEN-COUP-1',
    name: 'SS 304 Sink Waste Coupling (4-Inch) with Strainer Basket',
    image: '/products/real/kitchen-waste-coupling.jpg',
    fallback: '/products/kitchen/waste_coupling.svg',
  },

  'KITCHEN-DRAIN-1': {
    id: 'KITCHEN-DRAIN-1',
    name: 'Flexible Expandable Accordion Kitchen Sink P-Trap Drain Pipe',
    image: '/products/real/kitchen-drain-pipe.jpg',
    fallback: '/products/kitchen/drain_pipe.svg',
  },

  'KITCHEN-DISP-1': {
    id: 'KITCHEN-DISP-1',
    name: 'Under-Counter Stainless Steel Liquid Soap Dispenser (350ml)',
    image: '/products/real/kitchen-soap-dispenser.jpg',
    fallback: '/products/kitchen/soap_dispenser.svg',
  },

  // ==========================================
  // 2. BATHROOM FAUCETS & SANITARYWARE
  // ==========================================
  'BATH-FAUCET-PIL1': {
    id: 'BATH-FAUCET-PIL1',
    name: 'Jaquar Continental Chrome Plated Brass Pillar Tap',
    image: '/products/real/bath-faucet-pillar.jpg',
    fallback: '/products/bathroom/faucet_pillar.svg',
  },

  'BATH-FAUCET-MIX1': {
    id: 'BATH-FAUCET-MIX1',
    name: 'Chrome Basin Mixer',
    image: '/products/real/bath-faucet-basinmixer.jpg',
    fallback: '/products/bathroom/faucet_basinmixer.svg',
  },

  'BATH-SHOWER-RAIN1': {
    id: 'BATH-SHOWER-RAIN1',
    name: '8-Inch Ultra-Thin Square SS 304 Overhead Rain Shower Head',
    image: '/products/real/bath-shower-rain.jpg',
    fallback: '/products/bathroom/shower_rain.svg',
  },

  'BATH-DIVERT-CON1': {
    id: 'BATH-DIVERT-CON1',
    name: 'Concealed 3-Inlet Brass High-Flow Bath & Shower Diverter Body',
    image: '/products/real/bath-diverter.jpg',
    fallback: '/products/bathroom/diverter_concealed.svg',
  },

  'BATH-SHOWER-HAND1': {
    id: 'BATH-SHOWER-HAND1',
    name: '5-Function Chrome Handheld Shower with 1.5m SS Hose',
    image: '/products/real/bath-shower-handheld.jpg',
    fallback: '/products/bathroom/shower_handheld.svg',
  },

  'BATH-HEALTH-FAUC1': {
    id: 'BATH-HEALTH-FAUC1',
    name: 'Heavy Brass Health Faucet / Bidet Spray with 1m Braided Hose',
    image: '/products/real/bath-health-faucet.jpg',
    fallback: '/products/bathroom/health_faucet.svg',
  },

  'BATH-COMMODE-WH1': {
    id: 'BATH-COMMODE-WH1',
    name: 'Hindware Italian Wall-Hung Ceramic Western Toilet Commode',
    image: '/products/real/bath-commode-wallhung.jpg',
    fallback: '/products/bathroom/commode_wallhung.svg',
  },

  'BATH-BOTTLE-TRAP1': {
    id: 'BATH-BOTTLE-TRAP1',
    name: 'Solid Brass Cylindrical Basin Bottle Trap (Chrome Finish)',
    image: '/products/real/bath-bottle-trap.jpg',
    fallback: '/products/bathroom/bottle_trap.svg',
  },

  'BATH-FLOOR-DRAIN1': {
    id: 'BATH-FLOOR-DRAIN1',
    name: 'SS 304 Anti-Odor Cockroach Trap Square Floor Drain (5x5")',
    image: '/products/real/bath-floor-drain.jpg',
    fallback: '/products/bathroom/floor_drain.svg',
  },

  'BATH-ANGLE-COCK2': {
    id: 'BATH-ANGLE-COCK2',
    name: '2-in-1 Dual Knob Brass Angle Stop Cock for Geyser & Bidet',
    image: '/products/real/bath-angle-cock.jpg',
    fallback: '/products/bathroom/angle_cock.svg',
  },

  // ==========================================
  // 3. PIPES & FITTINGS
  // ==========================================
  'PIPE-CPVC-PRINCE1': {
    id: 'PIPE-CPVC-PRINCE1',
    name: 'Prince FlowGuard CPVC SDR-11 Plumbing Pipe (10 ft, 1")',
    image: '/products/real/pipe-cpvc.jpg',
    fallback: '/products/pipes/pipe_cpvc.svg',
  },

  'PIPE-UPVC-SUPREME1': {
    id: 'PIPE-UPVC-SUPREME1',
    name: 'Supreme UPVC SCH-40 Pressure Plumbing Pipe (10 ft, 3/4")',
    image: '/products/real/pipe-upvc.jpg',
    fallback: '/products/pipes/pipe_upvc.svg',
  },

  'PIPE-GI-TATA1': {
    id: 'PIPE-GI-TATA1',
    name: 'Tata Pipes Heavy Class B Galvanized Iron Pipe (1.5")',
    image: '/products/real/pipe-gi.jpg',
    fallback: '/products/pipes/pipe_gi.svg',
  },

  'PIPE-SWR-ASHIRVAD1': {
    id: 'PIPE-SWR-ASHIRVAD1',
    name: 'Ashirvad SWR PVC Ring-Fit Drainage Pipe (110mm, 10 ft)',
    image: '/products/real/pipe-swr.jpg',
    fallback: '/products/pipes/pipe_swr.svg',
  },

  'FITT-CPVC-ELBOW1': {
    id: 'FITT-CPVC-ELBOW1',
    name: 'Heavy CPVC 90° Brass Threaded Female Elbow (1" x 1/2")',
    image: '/products/real/pipe-brass-elbow.jpg',
    fallback: '/products/pipes/cpvc_brass_elbow.svg',
  },

  'FITT-CPVC-TEE1': {
    id: 'FITT-CPVC-TEE1',
    name: 'CPVC Equal Tee Plumbing Fitting Connector (1 Inch)',
    image: '/products/real/pipe-cpvc-tee.jpg',
    fallback: '/products/pipes/cpvc_tee.svg',
  },

  'FITT-CPVC-UNION1': {
    id: 'FITT-CPVC-UNION1',
    name: 'CPVC 3-Piece Union Fitting for Pump Connections (1 Inch)',
    image: '/products/real/pipe-union.jpg',
    fallback: '/products/pipes/cpvc_union.svg',
  },

  'FITT-SOLVENT-CEM1': {
    id: 'FITT-SOLVENT-CEM1',
    name: 'Heavy Duty CPVC Solvent Cement Adhesive Liquid (250ml Can)',
    image: '/products/real/pipe-solvent-cement.jpg',
    fallback: '/products/pipes/solvent_cement.svg',
  },

  'FITT-PTFE-TAPE1': {
    id: 'FITT-PTFE-TAPE1',
    name: 'High-Density PTFE Teflon Thread Seal Tape (Pack of 10 Rolls)',
    image: '/products/real/pipe-ptfe-tape.jpg',
    fallback: '/products/pipes/ptfe_tape.svg',
  },

  'FITT-GI-CLAMPS1': {
    id: 'FITT-GI-CLAMPS1',
    name: 'GI Rubber Lined Pipe Hanging Clamps (Pack of 10, 1 Inch)',
    image: '/products/real/pipe-clamps.jpg',
    fallback: '/products/pipes/gi_pipe_clamps.svg',
  },

  // ==========================================
  // 4. VALVES, TAPS & STORAGE
  // ==========================================
  'VALVE-BRASS-BALL1': {
    id: 'VALVE-BRASS-BALL1',
    name: 'Heavy Duty Forged Brass Full Port Ball Valve (1 Inch)',
    image: '/products/real/valve-brass-ball.jpg',
    fallback: '/products/valves/brass_ball_valve.svg',
  },

  'VALVE-GM-GATE1': {
    id: 'VALVE-GM-GATE1',
    name: 'Leader Industrial Bronze / Gunmetal Gate Valve (1.5 Inch)',
    image: '/products/real/valve-gate.jpg',
    fallback: '/products/valves/gunmetal_gate_valve.svg',
  },

  'VALVE-NRV-CHECK1': {
    id: 'VALVE-NRV-CHECK1',
    name: 'Vertical Brass Spring Loaded Non-Return Check Valve (1 Inch)',
    image: '/products/real/valve-check.jpg',
    fallback: '/products/valves/non_return_valve.svg',
  },

  'VALVE-FLOAT-SS1': {
    id: 'VALVE-FLOAT-SS1',
    name: 'Heavy Overhead Tank Brass Float Ball Valve (1 Inch)',
    image: '/products/real/valve-float.jpg',
    fallback: '/products/valves/float_valve.svg',
  },

  'VALVE-PRESSURE-REL1': {
    id: 'VALVE-PRESSURE-REL1',
    name: 'Geyser & Solar Heater Pressure Relief Safety Valve (1/2")',
    image: '/products/real/valve-pressure-relief.jpg',
    fallback: '/products/valves/pressure_relief.svg',
  },

  'VALVE-FOOT-STRAIN1': {
    id: 'VALVE-FOOT-STRAIN1',
    name: 'Heavy Cast Iron Bottom Strainer Foot Valve for Pump (2")',
    image: '/products/real/valve-foot.jpg',
    fallback: '/products/valves/foot_valve.svg',
  },

  'VALVE-Y-STRAINER1': {
    id: 'VALVE-Y-STRAINER1',
    name: 'Screwed End Cast Iron Y-Strainer Sediment Filter Valve (1")',
    image: '/products/real/valve-y-strainer.jpg',
    fallback: '/products/valves/y_strainer.svg',
  },

  'TANK-SINTEX-1000L': {
    id: 'TANK-SINTEX-1000L',
    name: 'Sintex 1000 Litre 4-Layer Antibacterial Overhead Water Tank',
    image: '/products/tanks/sintex-pure-1000.jpg',
    fallback: '/products/valves/tank_sintex.svg',
  },

  'FITT-BRASS-TANKNIP1': {
    id: 'FITT-BRASS-TANKNIP1',
    name: 'Heavy Brass Water Tank Nipple Connector Fitting (1 Inch)',
    image: '/products/real/tank-connector.jpg',
    fallback: '/products/valves/tank_connector.svg',
  },

  'VALVE-ANGLE-STOP1': {
    id: 'VALVE-ANGLE-STOP1',
    name: 'Solid Brass Chrome Angle Stop Cock Valve 1/2" with Flange',
    image: '/products/real/valve-angle-heavy.jpg',
    fallback: '/products/valves/angle_valve_heavy.svg',
  },

  // ==========================================
  // 5. WATER HEATER & FILTRATION SYSTEMS
  // ==========================================
  'HEAT-RO-WH1': {
    id: 'HEAT-RO-WH1',
    name: 'Jaquar 25L Vertical Storage Electric Water Heater Geyser',
    image: '/products/real/geyser.jpg',
    fallback: '/products/filtration/water_heater_geyser.svg',
  },

  'HEAT-RO-FL1': {
    id: 'HEAT-RO-FL1',
    name: '5-Stage Under-Sink Commercial RO Water Filtration Purifier System',
    image: '/products/real/ro-system.jpg',
    fallback: '/products/filtration/ro_filtration_system.svg',
  },
}

/**
 * Gets the product image path by unique ID, returning clean fallback or placeholder if missing.
 * @param {string} id Product unique ID
 * @param {string} [providedSrc] Optional provided image URL
 * @returns {string} Image source path
 */
const withBase = (path) => {
  if (!path || path.startsWith('data:') || path.startsWith('http')) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

export function getProductImage(id, providedSrc) {
  if (id && productImageMap[id]) {
    return withBase(productImageMap[id].image)
  }
  // Try case-insensitive matching or clean lookup
  if (id) {
    const key = Object.keys(productImageMap).find(
      (k) => k.toLowerCase() === id.toLowerCase()
    )
    if (key) {
      return withBase(productImageMap[key].image)
    }
  }
  if (providedSrc && !providedSrc.includes('unsplash.com')) {
    return withBase(providedSrc)
  }
  return DEFAULT_PRODUCT_PLACEHOLDER
}

export default productImageMap
