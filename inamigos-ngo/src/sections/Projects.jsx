import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import iafPrakriti from '../assets/iaf_prakriti.jpeg'
import iafSeva from '../assets/iaf_seva.jpeg'
import iafUdaan from '../assets/iaf_udaan.jpg'
import iafProjectJeev from '../assets/iaf_project_jeev.jpeg'
import iafBachpanshala from '../assets/iaf_bachpanshala.jpeg'

export default function Projects({ 
  setIsDonateOpen, 
  setDonationCause, 
  setDonationAmount, 
  setDonationStep,
  fadeInUp,
  staggerContainer
}) {
  return (
    <section id="projects" className="py-24 bg-brand-light-bg border-t border-brand-gray-border relative overflow-hidden">
      {/* Soft floating background blobs for premium aesthetic */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-red/5 filter blur-[100px] -z-10 select-none pointer-events-none animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center space-y-4 mb-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-red-soft text-brand-red rounded-full text-xs font-bold uppercase tracking-widest"
          >
            <span>Our Active Initiatives</span>
          </motion.div>
          
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-black"
          >
            Uplifting Communities Step by Step.
          </motion.h2>
          
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed"
          >
            We dedicate our hearts and hands to five vital callings, focusing our love and resources where we can create the most nurturing, life-changing support for our communities.
          </motion.p>
        </div>

        {/* Cards Grid: Symmetrical 3 + 2 layout */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col space-y-8"
        >
          {/* First Row: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Project 1: Project Prakriti */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => {
                setDonationCause('Environment')
                setDonationAmount('25')
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="relative rounded-[2rem] overflow-hidden aspect-[3/4.2] flex flex-col justify-end p-8 md:p-10 border border-white/10 group cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-300 bg-brand-black"
            >
              {/* Background Image with Zoom on Hover */}
              <div className="absolute inset-0 overflow-hidden bg-brand-black">
                <img 
                  src={iafPrakriti} 
                  alt="Project Prakriti" 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 select-none pointer-events-none opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-col text-left space-y-4">
                <span className="inline-flex items-center px-3 py-1 bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest w-fit">
                  Ecology
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Project Prakriti
                </h3>
                
                {/* Metric Box */}
                <div className="py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 w-fit flex items-center space-x-2">
                  <span className="text-emerald-400 font-extrabold text-base">🌱</span>
                  <span className="text-white font-extrabold text-sm tracking-wide">20,000+ Trees Planted</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Restoring our planet's green lungs through local tree-planting drives, community nature care, and eco-friendly workshops.
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-white group-hover:text-brand-red transition-colors">
                  <span>Support Initiative</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Project 2: Project Seva */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => {
                setDonationCause('Healthcare')
                setDonationAmount('50')
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="relative rounded-[2rem] overflow-hidden aspect-[3/4.2] flex flex-col justify-end p-8 md:p-10 border border-white/10 group cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-300 bg-brand-black"
            >
              <div className="absolute inset-0 overflow-hidden bg-brand-black">
                <img 
                  src={iafSeva} 
                  alt="Project Seva" 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 select-none pointer-events-none opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-col text-left space-y-4">
                <span className="inline-flex items-center px-3 py-1 bg-brand-red/20 backdrop-blur-md text-brand-red-light border border-brand-red/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest w-fit">
                  Nutrition & Health
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Project Seva
                </h3>
                
                <div className="py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 w-fit flex items-center space-x-2">
                  <span className="text-brand-red font-extrabold text-base">🍽️</span>
                  <span className="text-white font-extrabold text-sm tracking-wide">50,000+ Meals Distributed</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Providing nourishing warm meals and food packages to street residents, bringing comfort and fuel to kids in classrooms.
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-white group-hover:text-brand-red transition-colors">
                  <span>Support Initiative</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Project 3: Project Udaan */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => {
                setDonationCause('Education')
                setDonationAmount('50')
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="relative rounded-[2rem] overflow-hidden aspect-[3/4.2] flex flex-col justify-end p-8 md:p-10 border border-white/10 group cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-300 bg-brand-black"
            >
              <div className="absolute inset-0 overflow-hidden bg-brand-black">
                <img 
                  src={iafUdaan} 
                  alt="Project Udaan" 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 select-none pointer-events-none opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-col text-left space-y-4">
                <span className="inline-flex items-center px-3 py-1 bg-purple-500/20 backdrop-blur-md text-purple-300 border border-purple-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest w-fit">
                  Empowerment
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Project Udaan
                </h3>
                
                <div className="py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 w-fit flex items-center space-x-2">
                  <span className="text-purple-400 font-extrabold text-base">💻</span>
                  <span className="text-white font-extrabold text-sm tracking-wide">900+ Girls Empowered</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Opening digital worlds for young girls by sharing computational skills, internet access, and leadership support to shape their future.
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-white group-hover:text-brand-red transition-colors">
                  <span>Support Initiative</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

          </div>

          {/* Second Row: 2 Centered Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:max-w-4xl lg:mx-auto w-full">
            
            {/* Project 4: Project Jeev */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => {
                setDonationCause('Healthcare')
                setDonationAmount('15')
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="relative rounded-[2rem] overflow-hidden aspect-[3/3.8] md:aspect-square lg:aspect-[4/3.2] flex flex-col justify-end p-8 md:p-10 border border-white/10 group cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-300 bg-brand-black"
            >
              <div className="absolute inset-0 overflow-hidden bg-brand-black">
                <img 
                  src={iafProjectJeev} 
                  alt="Project Jeev" 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 select-none pointer-events-none opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-col text-left space-y-4">
                <span className="inline-flex items-center px-3 py-1 bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest w-fit">
                  Animal Welfare
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Project Jeev
                </h3>
                
                <div className="py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 w-fit flex items-center space-x-2">
                  <span className="text-amber-400 font-extrabold text-base">🐾</span>
                  <span className="text-white font-extrabold text-sm tracking-wide">Feeding 50+ Animals Daily</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Spreading kindness to our voiceless street companions through daily animal feeding runs, medical aid, and emergency stray rescues.
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-white group-hover:text-brand-red transition-colors">
                  <span>Support Initiative</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Project 5: Bachpan Shala */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => {
                setDonationCause('Education')
                setDonationAmount('50')
                setDonationStep(1)
                setIsDonateOpen(true)
              }}
              className="relative rounded-[2rem] overflow-hidden aspect-[3/3.8] md:aspect-square lg:aspect-[4/3.2] flex flex-col justify-end p-8 md:p-10 border border-white/10 group cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-300 bg-brand-black"
            >
              <div className="absolute inset-0 overflow-hidden bg-brand-black">
                <img 
                  src={iafBachpanshala} 
                  alt="Bachpan Shala" 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 select-none pointer-events-none opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent"></div>
              </div>

              <div className="relative z-10 flex flex-col text-left space-y-4">
                <span className="inline-flex items-center px-3 py-1 bg-blue-500/20 backdrop-blur-md text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest w-fit">
                  Rural Education
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Bachpan Shala
                </h3>
                
                <div className="py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 w-fit flex items-center space-x-2">
                  <span className="text-blue-400 font-extrabold text-base">🏫</span>
                  <span className="text-white font-extrabold text-sm tracking-wide">Educating Children in Rural Areas</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Nurturing primary learning in remote villages with free home tutoring, school supplies, and guidance so no child is left behind.
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-white group-hover:text-brand-red transition-colors">
                  <span>Support Initiative</span>
                  <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

          </div>

        </motion.div>
      </div>
    </section>
  )
}
