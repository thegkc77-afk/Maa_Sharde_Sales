import React from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { TopAppBar } from './components/layout/TopAppBar'
import { GlobalHeader } from './components/layout/GlobalHeader'
import { StickyNavBar } from './components/layout/StickyNavBar'
import { Footer } from './components/layout/Footer'
import { MiniCart } from './components/cart/MiniCart'
import { ScrollToTop } from './components/common/ScrollToTop'
import { WhatsAppFloatingButton } from './components/common/WhatsAppFloatingButton'

// Pages
import { Home } from './pages/Home'
import { ProductDetails } from './pages/ProductDetails'
import { ProductListing } from './pages/ProductListing'
import { CartPage } from './pages/CartPage'
import { Checkout } from './pages/Checkout'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Support } from './pages/Support'
import { TrackOrder } from './pages/TrackOrder'
import { Account } from './pages/Account'
import { ComingSoon } from './pages/ComingSoon'

import './App.css'

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-background font-sans antialiased text-text-dark">
        {/* Layout Headers */}
        <TopAppBar />
        <GlobalHeader />
        <StickyNavBar />

        {/* Dynamic Pages */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<ProductListing />} />
            <Route path="/categories/:categoryId" element={<ProductListing />} />
            <Route path="/categories/:categoryId/:productId" element={<ProductDetails />} />
            <Route path="/deals" element={<ComingSoon />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/support" element={<Support />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/account" element={<Account />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Floating overlays, WhatsApp inquiry button & cart sliders */}
        <MiniCart />
        <WhatsAppFloatingButton />

        {/* Structural Footer */}
        <Footer />
      </div>
    </HashRouter>

  )
}

export default App
