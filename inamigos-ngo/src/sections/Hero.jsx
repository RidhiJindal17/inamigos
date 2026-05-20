import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiUsers, FiHeart } from 'react-icons/fi'
import iafSuccessDrive from '../assets/iaf_success_drive.jpg'

export default function Hero({ 
  setIsDonateOpen, 
  setDonationStep, 
  setIsVolunteerOpen, 
  setVolunteerStep,
  fadeInUp,
  fadeIn,
  staggerContainer
}) {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 bg-gradient-to-b from-brand-light-bg to-white overflow-hidden">
      {/* Abstract Background Overlays */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full filter blur-3xl -z-10 translate-x-12 -translate-y-12"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-black/5 rounded-full filter blur-3xl -z-10 -translate-x-12 translate-y-12"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Hero Left Column (Copy) */}
        <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 bg-brand-red-light text-brand-red rounded-full text-xs font-bold uppercase tracking-widest w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"></span>
            <span>Empowering Communities</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-brand-black"
          >
            Uniting Minds <br />
            <span className="bg-gradient-to-r from-brand-red to-brand-red-dark bg-clip-text text-transparent">
              For Lasting Change.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 max-w-xl font-medium leading-relaxed"
          >
            At InAmigos Foundation, we believe sustainable impact starts with collective empathy. Together, we foster education, protect the environment, and uplift grassroots communities to build an inspiring, compassionate tomorrow.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button 
              onClick={() => {
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="px-8 py-4 rounded-full bg-brand-red text-white text-base font-bold shadow-red-glow hover:bg-brand-red-hover hover:translate-y-[-1px] transition-all cursor-pointer flex items-center space-x-2"
            >
              <span>Join Us</span>
              <FiArrowRight className="w-5 h-5" />
            </button>
            
            <button 
              onClick={() => {
                setVolunteerStep(1)
                setIsVolunteerOpen(true)
              }}
              className="px-8 py-4 rounded-full bg-white text-brand-black border border-brand-gray-border text-base font-bold shadow-premium hover:bg-brand-light-bg hover:translate-y-[-1px] transition-all cursor-pointer flex items-center space-x-2"
            >
              <span>Volunteer</span>
            </button>
          </motion.div>
        </div>

        {/* Hero Right Column (Visual) */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-lg aspect-square sm:aspect-[4/3] lg:aspect-[4/3.8] rounded-[2rem] overflow-hidden shadow-premium-hover border-4 border-white bg-brand-gray-border"
          >
            <img 
              src={iafSuccessDrive} 
              alt="InAmigos Foundation Success Drive" 
              className="w-full h-full object-cover select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent"></div>
          </motion.div>

          {/* Overlapping Floating Widget 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute bottom-6 -left-4 sm:left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-premium border border-white/60 flex items-center space-x-4 max-w-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-red-light flex items-center justify-center text-brand-red">
              <FiUsers className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-xl font-extrabold text-brand-black leading-none">200+</p>
              <p className="text-xs font-semibold text-gray-500 mt-1">Dedicated Volunteers</p>
            </div>
          </motion.div>

          {/* Overlapping Floating Widget 2 */}
          <motion.div 
            initial={{ opacity: 0, x: 30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute top-10 -right-4 sm:right-6 bg-brand-black/95 backdrop-blur-md text-white rounded-2xl p-4 shadow-premium-hover border border-white/10 flex items-center space-x-4 max-w-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-red flex items-center justify-center text-white">
              <FiHeart className="w-6 h-6 fill-white" />
            </div>
            <div className="text-left">
              <p className="text-xl font-extrabold text-white leading-none">15K+</p>
              <p className="text-xs font-semibold text-gray-400 mt-1">Lives Empowered</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
