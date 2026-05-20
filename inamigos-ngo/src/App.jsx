import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiHeart, 
  FiUsers, 
  FiX, 
  FiDollarSign, 
  FiArrowRight, 
  FiCheck,
  FiMail,
  FiUser
} from 'react-icons/fi'

// Section imports
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Trust from './sections/Trust'
import Projects from './sections/Projects'
import ImpactStats from './sections/ImpactStats'
import Gallery from './sections/Gallery'
import VolunteerCTA from './sections/VolunteerCTA'
import Footer from './sections/Footer'

function App() {
  // Modal and Navigation states
  const [isDonateOpen, setIsDonateOpen] = useState(false)
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Gallery Filter State
  const [galleryFilter, setGalleryFilter] = useState('all')

  // Donation form state
  const [donationAmount, setDonationAmount] = useState('50')
  const [customAmount, setCustomAmount] = useState('')
  const [donationCause, setDonationCause] = useState('Education')
  const [donationStep, setDonationStep] = useState(1) // 1: form, 2: loading, 3: success
  const [donorName, setDonorName] = useState('')

  // Volunteer form state
  const [volunteerName, setVolunteerName] = useState('')
  const [volunteerEmail, setVolunteerEmail] = useState('')
  const [volunteerArea, setVolunteerArea] = useState('Education')
  const [volunteerStep, setVolunteerStep] = useState(1) // 1: form, 2: loading, 3: success

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  // Framer Motion Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  // Handle donation submission
  const handleDonateSubmit = (e) => {
    e.preventDefault()
    setDonationStep(2)
    setTimeout(() => {
      setDonationStep(3)
    }, 1500)
  }

  // Handle volunteer submission
  const handleVolunteerSubmit = (e) => {
    e.preventDefault()
    setVolunteerStep(2)
    setTimeout(() => {
      setVolunteerStep(3)
    }, 1500)
  }

  // Handle newsletter subscription
  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (newsletterEmail) {
      setNewsletterSubscribed(true)
      setTimeout(() => {
        setNewsletterEmail('')
        setNewsletterSubscribed(false)
      }, 4000)
    }
  }

  // Scroll to section helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen bg-white text-brand-black selection:bg-brand-red-light selection:text-brand-red-dark font-sans antialiased overflow-x-hidden">
      
      {/* 1. NAVBAR */}
      <Navbar 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
        setIsDonateOpen={setIsDonateOpen}
        setDonationStep={setDonationStep}
        setIsVolunteerOpen={setIsVolunteerOpen}
      />

      {/* 2. HERO */}
      <Hero 
        setIsDonateOpen={setIsDonateOpen}
        setDonationStep={setDonationStep}
        setIsVolunteerOpen={setIsVolunteerOpen}
        setVolunteerStep={setVolunteerStep}
        fadeInUp={fadeInUp}
        fadeIn={fadeIn}
        staggerContainer={staggerContainer}
      />

      {/* 3. ABOUT */}
      <About 
        fadeInUp={fadeInUp}
        staggerContainer={staggerContainer}
      />

      {/* 3.5. TRUST */}
      <Trust 
        fadeInUp={fadeInUp}
        staggerContainer={staggerContainer}
      />

      {/* 4. PROJECTS */}
      <Projects 
        setIsDonateOpen={setIsDonateOpen}
        setDonationCause={setDonationCause}
        setDonationAmount={setDonationAmount}
        setDonationStep={setDonationStep}
        fadeInUp={fadeInUp}
        staggerContainer={staggerContainer}
      />

      {/* 5. IMPACT STATS */}
      <ImpactStats 
        fadeInUp={fadeInUp}
        staggerContainer={staggerContainer}
      />

      {/* 6. GALLERY */}
      <Gallery 
        galleryFilter={galleryFilter}
        setGalleryFilter={setGalleryFilter}
        fadeInUp={fadeInUp}
        fadeIn={fadeIn}
        staggerContainer={staggerContainer}
      />

      {/* 7. VOLUNTEER CTA */}
      <VolunteerCTA 
        setIsVolunteerOpen={setIsVolunteerOpen}
        setVolunteerStep={setVolunteerStep}
        setIsDonateOpen={setIsDonateOpen}
        setDonationStep={setDonationStep}
        fadeInUp={fadeInUp}
      />

      {/* 8. FOOTER */}
      <Footer 
        scrollToSection={scrollToSection}
        setIsVolunteerOpen={setIsVolunteerOpen}
        newsletterEmail={newsletterEmail}
        setNewsletterEmail={setNewsletterEmail}
        newsletterSubscribed={newsletterSubscribed}
        handleNewsletterSubmit={handleNewsletterSubmit}
      />

      {/* ======================================================== */}
      {/* DONATION MODAL (Apple-style Backdrop & Animations) */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isDonateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDonateOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-gray-border z-10 p-6 md:p-8"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsDonateOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-brand-black transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
                aria-label="Close"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Steps Rendering */}
              {donationStep === 1 && (
                <form onSubmit={handleDonateSubmit} className="flex flex-col text-left space-y-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-brand-black flex items-center space-x-2">
                      <FiHeart className="w-6 h-6 text-brand-red fill-brand-red" />
                      <span>Empower a Cause Today</span>
                    </h3>
                    <p className="text-sm text-gray-500 font-semibold mt-1">
                      Choose an amount and specify the cause you wish to support.
                    </p>
                  </div>

                  {/* Preset Amounts */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Select Amount</label>
                    <div className="grid grid-cols-4 gap-2.5">
                      {['15', '25', '50', '100'].map((amount) => (
                        <button
                          type="button"
                          key={amount}
                          onClick={() => {
                            setDonationAmount(amount)
                            setCustomAmount('')
                          }}
                          className={`py-3.5 rounded-2xl text-sm font-extrabold cursor-pointer border transition-all ${
                            donationAmount === amount && !customAmount
                              ? 'bg-brand-red border-brand-red text-white shadow-red-glow'
                              : 'bg-white border-brand-gray-border text-brand-black hover:bg-brand-light-bg'
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount */}
                  <div className="flex flex-col space-y-1">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FiDollarSign className="text-gray-400 w-4 h-4" />
                      </div>
                      <input
                        type="number"
                        placeholder="Custom Amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value)
                          setDonationAmount('')
                        }}
                        className="w-full bg-brand-light-bg border border-brand-gray-border rounded-2xl pl-10 pr-4 py-3 text-sm text-brand-black font-semibold focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Cause Selection */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Support Initiative</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {['Education', 'Healthcare', 'Environment'].map((cause) => (
                        <button
                          type="button"
                          key={cause}
                          onClick={() => setDonationCause(cause)}
                          className={`py-3 rounded-xl text-xs font-extrabold cursor-pointer border transition-all ${
                            donationCause === cause
                              ? 'bg-brand-black border-brand-black text-white'
                              : 'bg-white border-brand-gray-border text-brand-black hover:bg-brand-light-bg'
                          }`}
                        >
                          {cause}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Impact Message Box */}
                  <div className="p-4 bg-brand-red-soft rounded-2xl border border-brand-red/10 flex items-start space-x-3">
                    <span className="p-1 rounded-full bg-white text-brand-red shadow-sm mt-0.5">
                      <FiHeart className="w-3.5 h-3.5 fill-brand-red" />
                    </span>
                    <p className="text-xs text-brand-red-dark font-semibold leading-relaxed">
                      {donationAmount === '15' && "A $15 donation provides stationery kits for 2 primary school children."}
                      {donationAmount === '25' && "A $25 donation provides complete hygiene kits for 4 young girls."}
                      {donationAmount === '50' && "A $50 donation covers a child's complete primary schooling resources for a quarter."}
                      {donationAmount === '100' && "A $100 donation plants 20 clean-air saplings and funds ecological training."}
                      {!donationAmount && customAmount && `Your custom donation of $${customAmount} will directly cover raw medical supplies and emergency meals.`}
                      {!donationAmount && !customAmount && "Select an amount to see the tangible change you make."}
                    </p>
                  </div>

                  {/* Donor Info */}
                  <div className="flex flex-col space-y-1">
                    <input
                      type="text"
                      placeholder="Your Full Name (Optional)"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full bg-brand-light-bg border border-brand-gray-border rounded-2xl px-4 py-3 text-sm text-brand-black font-semibold focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-brand-red text-white text-base font-bold shadow-red-glow hover:bg-brand-red-hover hover:scale-101 transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Donation</span>
                    <FiArrowRight className="w-5 h-5" />
                  </button>
                </form>
              )}

              {donationStep === 2 && (
                <div className="flex flex-col items-center justify-center py-16 space-y-4">
                  <div className="w-12 h-12 rounded-full border-4 border-brand-red/20 border-t-brand-red animate-spin"></div>
                  <h4 className="font-extrabold text-brand-black text-lg">Processing Donation</h4>
                  <p className="text-xs text-gray-500 font-semibold">Simulating standard secure payment gateway...</p>
                </div>
              )}

              {donationStep === 3 && (
                <div className="flex flex-col items-center justify-center text-center py-8 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
                    <FiCheck className="w-8 h-8 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-brand-black">Thank you, {donorName || 'Generous Friend'}!</h3>
                    <p className="text-sm text-gray-500 font-semibold mt-2 px-4 max-w-sm mx-auto">
                      Your contribution of <span className="text-brand-red font-bold">${donationAmount || customAmount}</span> towards <span className="font-bold text-brand-black">{donationCause}</span> has been processed successfully. A tax-deductible receipt will be sent shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsDonateOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-brand-black hover:bg-brand-dark-gray text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* VOLUNTEER SIGNUP MODAL (Apple-style Backdrop & Animations) */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isVolunteerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVolunteerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-gray-border z-10 p-6 md:p-8"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsVolunteerOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-brand-black transition-colors rounded-full hover:bg-gray-100 cursor-pointer"
                aria-label="Close"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Steps Rendering */}
              {volunteerStep === 1 && (
                <form onSubmit={handleVolunteerSubmit} className="flex flex-col text-left space-y-5">
                  <div>
                    <h3 className="text-2xl font-extrabold text-brand-black flex items-center space-x-2">
                      <FiUsers className="w-6 h-6 text-brand-red" />
                      <span>Join Our Volunteer Base</span>
                    </h3>
                    <p className="text-sm text-gray-500 font-semibold mt-1">
                      Lend your skills and construct clean futures for local communities.
                    </p>
                  </div>

                  {/* Form fields */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FiUser className="text-gray-400 w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="John Doe"
                        required
                        value={volunteerName}
                        onChange={(e) => setVolunteerName(e.target.value)}
                        className="w-full bg-brand-light-bg border border-brand-gray-border rounded-2xl pl-10 pr-4 py-3 text-sm text-brand-black font-semibold focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FiMail className="text-gray-400 w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        required
                        value={volunteerEmail}
                        onChange={(e) => setVolunteerEmail(e.target.value)}
                        className="w-full bg-brand-light-bg border border-brand-gray-border rounded-2xl pl-10 pr-4 py-3 text-sm text-brand-black font-semibold focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Area of Interest */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Field of Focus</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Education', 'Healthcare', 'Environment'].map((area) => (
                        <button
                          type="button"
                          key={area}
                          onClick={() => setVolunteerArea(area)}
                          className={`py-3 rounded-xl text-xs font-extrabold cursor-pointer border transition-all ${
                            volunteerArea === area
                              ? 'bg-brand-red border-brand-red text-white shadow-red-glow'
                              : 'bg-white border-brand-gray-border text-brand-black hover:bg-brand-light-bg'
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message box */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Why do you want to join? (Optional)</label>
                    <textarea
                      rows="3"
                      placeholder="Share a brief sentence on how you'd like to collaborate..."
                      className="w-full bg-brand-light-bg border border-brand-gray-border rounded-2xl px-4 py-3 text-sm text-brand-black font-semibold focus:outline-none focus:border-brand-red focus:bg-white transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-brand-black text-white text-base font-bold shadow-premium hover:bg-brand-dark-gray hover:scale-101 transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Submit Volunteer Request</span>
                    <FiArrowRight className="w-5 h-5" />
                  </button>
                </form>
              )}

              {volunteerStep === 2 && (
                <div className="flex flex-col items-center justify-center py-16 space-y-4">
                  <div className="w-12 h-12 rounded-full border-4 border-brand-black/20 border-t-brand-black animate-spin"></div>
                  <h4 className="font-extrabold text-brand-black text-lg">Submitting Registration</h4>
                  <p className="text-xs text-gray-500 font-semibold">Adding you to our community registries...</p>
                </div>
              )}

              {volunteerStep === 3 && (
                <div className="flex flex-col items-center justify-center text-center py-8 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
                    <FiCheck className="w-8 h-8 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-brand-black">Welcome, {volunteerName}!</h3>
                    <p className="text-sm text-gray-500 font-semibold mt-2 px-4 max-w-sm mx-auto">
                      Your interest in <span className="text-brand-red font-bold">{volunteerArea}</span> has been logged. Our leadership team will review your application and schedule a 15-minute onboarding call via <span className="font-bold text-brand-black">{volunteerEmail}</span> within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsVolunteerOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-brand-black hover:bg-brand-dark-gray text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default App
