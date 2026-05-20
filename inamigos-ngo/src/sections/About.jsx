import React from 'react'
import { motion } from 'framer-motion'
import { FiHeart, FiGlobe, FiBookOpen, FiAward } from 'react-icons/fi'
import iafBachpanshala from '../assets/iaf_bachpanshala.jpeg'

export default function About({ fadeInUp, staggerContainer }) {
  return (
    <section id="about" className="py-24 bg-white border-t border-brand-gray-border relative overflow-hidden">
      {/* Floating Background Shapes */}
      <motion.div 
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-brand-red/5 filter blur-3xl -z-10 select-none pointer-events-none"
      ></motion.div>
      
      <motion.div 
        animate={{
          y: [0, 25, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-black/5 filter blur-3xl -z-10 select-none pointer-events-none"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Part 1: Official Credentials & Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          
          {/* Image Column (Left on desktop) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="lg:col-span-6 relative"
          >
            {/* Decorative Frame border */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-red to-transparent rounded-[2.5rem] transform translate-x-4 translate-y-4 -z-10 opacity-15"></div>
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-premium-hover border-4 border-white bg-brand-gray-border aspect-square sm:aspect-[4/3] lg:aspect-square">
              <img 
                src={iafBachpanshala} 
                alt="InAmigos Foundation teaching children" 
                loading="lazy"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent"></div>
              
              {/* Overlay card for foundation date */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-premium border border-white/60 text-left">
                <p className="text-[10px] font-extrabold text-brand-red uppercase tracking-widest">ESTABLISHED</p>
                <p className="text-base font-extrabold text-brand-black mt-1">23 September 2020</p>
              </div>
            </div>
          </motion.div>

          {/* Text Column (Right on desktop) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-6 flex flex-col space-y-6 text-left"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-red-soft text-brand-red rounded-full text-xs font-bold uppercase tracking-widest w-fit">
              <span>About InAmigos Foundation</span>
            </motion.div>
            
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-black leading-[1.15]">
              Licensed to uplift, <br />
              <span className="bg-gradient-to-r from-brand-red to-brand-red-dark bg-clip-text text-transparent">
                Driven by Betterment.
              </span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-base text-gray-600 font-medium leading-relaxed">
              InAmigos Foundation is a government-registered Section 8 NGO born from a shared dream to serve and uplift. Based in Bilaspur, Chhattisgarh, we bring together compassionate volunteers and resource networks to support families, nurture children's dreams, restore our green forests, and extend a helping hand wherever it is needed most.
            </motion.p>

            {/* Styled Mission Statement quote card */}
            <motion.div 
              variants={fadeInUp}
              className="p-5 rounded-2xl bg-brand-red-soft border-l-4 border-brand-red text-left relative overflow-hidden"
            >
              <span className="absolute -top-3 -right-3 text-brand-red/5 text-7xl font-serif select-none pointer-events-none">“</span>
              <p className="relative z-10 font-bold italic text-brand-red-dark text-base leading-relaxed pr-4">
                “We believe in creating positive social impact through compassion, action, and community involvement.”
              </p>
            </motion.div>

            {/* Credential highlights list chips */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center space-x-3 bg-brand-light-bg p-3.5 rounded-xl border border-brand-gray-border shadow-premium">
                <span className="w-8.5 h-8.5 rounded-lg bg-brand-red-soft text-brand-red flex items-center justify-center font-bold text-sm">🏛️</span>
                <div className="text-left">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase">LICENSE TYPE</p>
                  <p className="text-sm font-extrabold text-brand-black">Section 8 Companies Act</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-brand-light-bg p-3.5 rounded-xl border border-brand-gray-border shadow-premium">
                <span className="w-8.5 h-8.5 rounded-lg bg-brand-red-soft text-brand-red flex items-center justify-center font-bold text-sm">🇮🇳</span>
                <div className="text-left">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase">AUTHORITY</p>
                  <p className="text-sm font-extrabold text-brand-black">Central Govt Approved</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-brand-light-bg p-3.5 rounded-xl border border-brand-gray-border shadow-premium">
                <span className="w-8.5 h-8.5 rounded-lg bg-brand-red-soft text-brand-red flex items-center justify-center font-bold text-sm">📍</span>
                <div className="text-left">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase">HQ LOCATION</p>
                  <p className="text-sm font-extrabold text-brand-black">Bilaspur, Chhattisgarh</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-brand-light-bg p-3.5 rounded-xl border border-brand-gray-border shadow-premium">
                <span className="w-8.5 h-8.5 rounded-lg bg-brand-red-soft text-brand-red flex items-center justify-center font-bold text-sm">🎯</span>
                <div className="text-left">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase">OPERATING AIM</p>
                  <p className="text-sm font-extrabold text-brand-black">Social Betterment</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Section Part 2: Core Values Grid */}
        <div className="border-t border-brand-gray-border pt-20">
          <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col items-center">
            <span className="text-xs font-bold text-brand-red uppercase tracking-widest mb-2">Our Core Pillars</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-black">Nurturing hope and opportunity every single day</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 rounded-3xl bg-brand-light-bg border border-brand-gray-border shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between aspect-[1/1] text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red">
                <FiHeart className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-brand-black">Empathy</h4>
                <p className="text-xs text-gray-500 mt-2 font-semibold">To listen deeply to the struggles of communities and respond with active support and kindness.</p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-brand-light-bg border border-brand-gray-border shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between aspect-[1/1] text-left">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <FiGlobe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-brand-black">Ecology</h4>
                <p className="text-xs text-gray-500 mt-2 font-semibold">Restoring natural harmony through afforestation, clean energy, and environmental awareness.</p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-brand-light-bg border border-brand-gray-border shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between aspect-[1/1] text-left">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <FiBookOpen className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-brand-black">Education</h4>
                <p className="text-xs text-gray-500 mt-2 font-semibold">Opening pathways to self-reliance through structured classes, schooling kits, and mentorship.</p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-brand-black text-white hover:bg-brand-dark-gray transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between aspect-[1/1] text-left shadow-premium-hover">
              <div className="w-12 h-12 rounded-2xl bg-brand-red flex items-center justify-center text-white">
                <FiAward className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white">Impact</h4>
                <p className="text-xs text-gray-400 mt-2 font-semibold">Dedicated to creating real, lasting change in every life we touch, guided by love, action, and shared responsibility.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
