import React, { useState } from 'react'
import { Input } from '../components/common/FormControls'

export const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const phoneNumber = '919955556049'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name && message) {
      setSubmitted(true)
      
      // Formatted WhatsApp message
      const text = `*New Customer Inquiry - Maa Sharde Store*\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Contact Number:* ${phone || 'Not provided'}\n` +
        `📧 *Email:* ${email || 'Not provided'}\n` +
        `🏷️ *Subject:* ${subject || 'Product / Order Inquiry'}\n` +
        `💬 *Message Details:*\n${message}`

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`
      
      // Open WhatsApp chat in a new tab
      window.open(whatsappUrl, '_blank')

      setTimeout(() => {
        setSubmitted(false)
        setName('')
        setEmail('')
        setPhone('')
        setSubject('')
        setMessage('')
      }, 3000)
    }
  }

  const handleQuickWhatsAppChat = () => {
    const defaultText = `Hello Maa Sharde Store! I would like to inquire about product prices and availability.`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultText)}`, '_blank')
  }

  return (
    <div className="w-full bg-background py-12">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Title */}
        <div className="mb-8">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">Customer Support & Wholesale Desk</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-dark tracking-tight mt-1">Contact Us</h1>
          <p className="text-xs text-gray-500 mt-1">All inquiries are processed immediately via our direct WhatsApp helpline.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Form submissions */}
          <div className="lg:col-span-7 bg-white border border-outline-variant rounded-[16px] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3 mb-6">
              <h2 className="text-sm font-bold text-text-dark uppercase tracking-wider">
                Send an Inquiry
              </h2>
              <span className="text-[11px] font-bold text-green-600 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Direct WhatsApp Routing
              </span>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-[12px] text-center my-4 animate-fadeIn">
                <span className="material-symbols-outlined text-4xl mb-2 text-green-600">check_circle</span>
                <p className="text-sm font-bold">Inquiry Forwarded to WhatsApp!</p>
                <p className="text-xs mt-1 text-green-700">Connecting you directly with the Maa Sharde store manager at +91 99555 56049.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Your Name" id="name" value={name} onChange={setName} required />
                  <Input label="Mobile / WhatsApp Number" id="phone" type="tel" value={phone} onChange={setPhone} placeholder="e.g. +91 98765 43210" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Email Address (Optional)" id="email" type="email" value={email} onChange={setEmail} />
                  <Input label="Subject / Product" id="subject" value={subject} onChange={setSubject} placeholder="e.g. Tata Pipes 3/4-in quotation" />
                </div>
                
                <div className="flex flex-col gap-1.5 w-full">
                  <label htmlFor="msg" className="text-xs font-semibold text-text-dark">
                    Inquiry Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="msg"
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-[10px] text-xs sm:text-sm text-text-dark bg-surface-lowest border border-outline-variant placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="Describe the items, quantities, or project requirements you need..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-[10px] bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    {/* WhatsApp Icon */}
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.8 8.1 19.08L7.81 18.91L4.69 19.73L5.52 16.69L5.33 16.39C4.54 15.13 4.12 13.54 4.12 11.91C4.12 7.37 7.82 3.67 12.05 3.67ZM8.83 7.34C8.64 7.34 8.33 7.41 8.08 7.68C7.83 7.95 7.13 8.61 7.13 9.95C7.13 11.29 8.1 12.59 8.24 12.78C8.38 12.97 10.15 15.7 12.87 16.87C13.52 17.15 14.02 17.31 14.42 17.44C15.07 17.65 15.66 17.62 16.13 17.55C16.65 17.47 17.73 16.9 17.96 16.26C18.19 15.62 18.19 15.06 18.12 14.95C18.05 14.84 17.86 14.77 17.58 14.63C17.3 14.49 15.91 13.81 15.65 13.72C15.39 13.63 15.2 13.58 15.01 13.86C14.82 14.14 14.28 14.77 14.12 14.95C13.96 15.14 13.8 15.16 13.52 15.02C13.24 14.88 12.35 14.59 11.29 13.64C10.47 12.91 9.91 12.01 9.75 11.73C9.59 11.45 9.73 11.3 9.87 11.16C10 11.03 10.16 10.82 10.3 10.66C10.44 10.5 10.49 10.38 10.58 10.2C10.67 10.02 10.62 9.86 10.55 9.72C10.48 9.58 9.92 8.21 9.69 7.65C9.46 7.11 9.23 7.18 9.06 7.18C8.9 7.18 8.83 7.34 8.83 7.34Z" />
                    </svg>
                    <span>Send Inquiry on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleQuickWhatsAppChat}
                    className="px-4 py-3 rounded-[10px] bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Instant Chat</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Support and address coordinates */}
          <div className="lg:col-span-5 space-y-6">
            {/* Urgent Phone Hotline & WhatsApp */}
            <div className="bg-[#0F2C59] text-white p-6 sm:p-7 rounded-[16px] shadow-sm relative overflow-hidden">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#F97316] text-3xl mt-0.5">phone_in_talk</span>
                <div className="flex-grow">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-orange-400">
                    Direct Sales & WhatsApp Line
                  </h3>
                  <p className="text-xs text-blue-100 mt-1 leading-relaxed">
                    Contact our store counter directly for live quotations, stock confirmation, and site dispatch.
                  </p>
                  
                  <a
                    href="https://wa.me/919955556049"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl sm:text-2xl font-extrabold text-white hover:text-[#F97316] transition-colors mt-2 block"
                  >
                    +91 99555 56049
                  </a>

                  <div className="flex items-center gap-3 mt-4">
                    <a
                      href="https://wa.me/919955556049"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 bg-[#25D366] text-white text-xs font-bold rounded-[6px] hover:bg-[#20bd5a] flex items-center gap-1.5 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.04 20.16C10.66 20.16 9.3 19.8 8.1 19.08L7.81 18.91L4.69 19.73L5.52 16.69L5.33 16.39C4.54 15.13 4.12 13.54 4.12 11.91C4.12 7.37 7.82 3.67 12.05 3.67ZM8.83 7.34C8.64 7.34 8.33 7.41 8.08 7.68C7.83 7.95 7.13 8.61 7.13 9.95C7.13 11.29 8.1 12.59 8.24 12.78C8.38 12.97 10.15 15.7 12.87 16.87C13.52 17.15 14.02 17.31 14.42 17.44C15.07 17.65 15.66 17.62 16.13 17.55C16.65 17.47 17.73 16.9 17.96 16.26C18.19 15.62 18.19 15.06 18.12 14.95C18.05 14.84 17.86 14.77 17.58 14.63C17.3 14.49 15.91 13.81 15.65 13.72C15.39 13.63 15.2 13.58 15.01 13.86C14.82 14.14 14.28 14.77 14.12 14.95C13.96 15.14 13.8 15.16 13.52 15.02C13.24 14.88 12.35 14.59 11.29 13.64C10.47 12.91 9.91 12.01 9.75 11.73C9.59 11.45 9.73 11.3 9.87 11.16C10 11.03 10.16 10.82 10.3 10.66C10.44 10.5 10.49 10.38 10.58 10.2C10.67 10.02 10.62 9.86 10.55 9.72C10.48 9.58 9.92 8.21 9.69 7.65C9.46 7.11 9.23 7.18 9.06 7.18C8.9 7.18 8.83 7.34 8.83 7.34Z" />
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href="tel:+919955556049"
                      className="px-3.5 py-1.5 bg-white/15 text-white text-xs font-bold rounded-[6px] hover:bg-white/25 flex items-center gap-1.5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-xs">call</span>
                      <span>Call Now</span>
                    </a>
                  </div>
                  
                  <p className="text-[10px] text-blue-200/80 mt-2">Mon–Sat: 10:00 AM – 8:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Warehouse showroom */}
            <div className="bg-white border border-outline-variant rounded-[16px] p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider border-b border-outline-variant pb-2">
                Showroom & Warehouse Counter
              </h3>
              
              <div className="flex gap-3 text-xs text-text-muted">
                <span className="material-symbols-outlined text-secondary text-lg">location_on</span>
                <div>
                  <p className="font-bold text-text-dark">Maa Sharde Sales & Plumbing Store</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Maa+sharde+sales%2C+Raja+market%2C+New+Market+Station+Rd%2C+Fraser+Road+Area%2C+Patna%2C+Bihar+800001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block hover:text-secondary hover:underline transition-colors"
                  >
                    Maa sharde sales, Raja market, New Market Station Rd, Fraser Road Area, Patna, Bihar 800001
                  </a>
                </div>
              </div>

              <div className="flex gap-3 text-xs text-text-muted">
                <span className="material-symbols-outlined text-secondary text-lg">schedule</span>
                <div>
                  <p className="font-bold text-text-dark">Store Timings</p>
                  <p className="mt-1">Monday – Saturday: 10:00 AM – 8:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
export default Contact
