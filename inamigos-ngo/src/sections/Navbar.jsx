import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiMenu, FiX } from 'react-icons/fi'
import iafLogo from '../assets/iaf_logo.jpeg'

export default function Navbar({ 
  mobileMenuOpen, 
  setMobileMenuOpen, 
  scrollToSection, 
  setIsDonateOpen, 
  setDonationStep,
  setIsVolunteerOpen
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav shadow-premium transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <img 
            src={iafLogo} 
            alt="InAmigos Foundation Logo" 
            className="w-10 h-10 rounded-full object-cover shadow-red-glow border border-brand-gray-border group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-black to-brand-dark-gray bg-clip-text text-transparent group-hover:text-brand-red transition-colors duration-300">
            InAmigos<span className="text-brand-red">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('about')} className="text-sm font-semibold text-brand-black hover:text-brand-red transition-colors cursor-pointer">About Us</button>
          <button onClick={() => scrollToSection('projects')} className="text-sm font-semibold text-brand-black hover:text-brand-red transition-colors cursor-pointer">Projects</button>
          <button onClick={() => scrollToSection('stats')} className="text-sm font-semibold text-brand-black hover:text-brand-red transition-colors cursor-pointer">Our Impact</button>
          <button onClick={() => scrollToSection('gallery')} className="text-sm font-semibold text-brand-black hover:text-brand-red transition-colors cursor-pointer">Gallery</button>
          <button onClick={() => setIsVolunteerOpen(true)} className="text-sm font-semibold text-brand-black hover:text-brand-red transition-colors cursor-pointer">Volunteer</button>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => {
              setDonationStep(1)
              setIsDonateOpen(true)
            }}
            className="px-6 py-2.5 rounded-full bg-brand-red text-white text-sm font-bold shadow-red-glow hover:bg-brand-red-hover transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <FiHeart className="w-4 h-4 fill-white" />
            <span>Donate Now</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-brand-black hover:text-brand-red transition-colors cursor-pointer focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-brand-gray-border"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              <button onClick={() => scrollToSection('about')} className="text-left py-2 font-medium text-brand-black hover:text-brand-red transition-colors">About Us</button>
              <button onClick={() => scrollToSection('projects')} className="text-left py-2 font-medium text-brand-black hover:text-brand-red transition-colors">Projects</button>
              <button onClick={() => scrollToSection('stats')} className="text-left py-2 font-medium text-brand-black hover:text-brand-red transition-colors">Our Impact</button>
              <button onClick={() => scrollToSection('gallery')} className="text-left py-2 font-medium text-brand-black hover:text-brand-red transition-colors">Gallery</button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false)
                  setIsVolunteerOpen(true)
                }} 
                className="text-left py-2 font-medium text-brand-black hover:text-brand-red transition-colors"
              >
                Volunteer
              </button>
              
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setMobileMenuOpen(false)
                  setDonationStep(1)
                  setIsDonateOpen(true)
                }}
                className="w-full py-3 rounded-xl bg-brand-red text-white text-center font-bold shadow-red-glow hover:bg-brand-red-hover transition-colors flex items-center justify-center space-x-2"
              >
                <FiHeart className="w-4 h-4 fill-white" />
                <span>Donate Now</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
