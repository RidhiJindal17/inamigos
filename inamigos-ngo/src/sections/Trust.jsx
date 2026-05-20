import React from 'react'
import { motion } from 'framer-motion'
import { FiShield, FiFileText, FiBookmark, FiActivity, FiCpu } from 'react-icons/fi'

export default function Trust({ fadeInUp, staggerContainer }) {
  return (
    <section id="trust" className="py-24 bg-brand-light-bg border-t border-brand-gray-border relative overflow-hidden">
      {/* Decorative subtle center glow backdrop overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_center,rgba(229,57,53,0.02)_0,transparent_60%)] -z-10 select-none pointer-events-none"></div>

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
            <span>Transparency & Accountability</span>
          </motion.div>
          
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-black"
          >
            Why Trust InAmigos?
          </motion.h2>
          
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed"
          >
            We are committed to absolute transparency and accountability, ensuring that every gift, donation, and resource goes directly to nurturing lives.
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
            
            {/* Card 1: Central Government Licensed */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-3xl border border-brand-gray-border flex flex-col text-left justify-between hover:border-brand-red/25 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(229,57,53,0.06)] group cursor-pointer"
            >
              <div>
                {/* Icon with glowing bg */}
                <div className="w-14 h-14 rounded-2xl bg-brand-red-soft text-brand-red flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <FiShield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-black mt-6 tracking-tight">
                  Central Govt. Licensed
                </h3>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed font-semibold">
                  Officially registered under Section 8 of the Companies Act and approved by the Ministry of Corporate Affairs to operate with high-level integrity and trust.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-gray-border flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>REGISTRATION NO.</span>
                <span className="text-brand-red tracking-wider">U85300CT2020NPL010729</span>
              </div>
            </motion.div>

            {/* Card 2: 80G & 12A Certified */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-3xl border border-brand-gray-border flex flex-col text-left justify-between hover:border-emerald-500/25 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(16,185,129,0.06)] group cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <FiFileText className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-black mt-6 tracking-tight">
                  80G & 12A Certified
                </h3>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed font-semibold">
                  Certified by the Income Tax Department, allowing our kind donors to claim tax exemptions on their contributions.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-gray-border flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>TAX BENEFITS</span>
                <span className="text-emerald-500 uppercase tracking-wider">100% Tax Exempt</span>
              </div>
            </motion.div>

            {/* Card 3: NGO Darpan Registered */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-3xl border border-brand-gray-border flex flex-col text-left justify-between hover:border-blue-500/25 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(59,130,246,0.06)] group cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <FiBookmark className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-black mt-6 tracking-tight">
                  NGO Darpan Registered
                </h3>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed font-semibold">
                  Registered with NITI Aayog, enabling direct collaboration with public institutions to bring positive changes to villages.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-gray-border flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>NITI AAYOG ID</span>
                <span className="text-blue-500 tracking-wider">CT/2021/0284561</span>
              </div>
            </motion.div>

          </div>

          {/* Second Row: 2 Centered Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:max-w-4xl lg:mx-auto w-full">
            
            {/* Card 4: CSR-1 Registered */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-3xl border border-brand-gray-border flex flex-col text-left justify-between hover:border-purple-500/25 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(139,92,246,0.06)] group cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <FiActivity className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-black mt-6 tracking-tight">
                  CSR-1 Registered
                </h3>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed font-semibold">
                  Approved for Corporate Social Responsibility (CSR) programs, allowing us to team up with corporate partners to support larger communities.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-gray-border flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>CSR REGISTRATION</span>
                <span className="text-purple-500 tracking-wider">CSR00018596</span>
              </div>
            </motion.div>

            {/* Card 5: IAF ISO 9001:2015 Certified */}
            <motion.div 
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-3xl border border-brand-gray-border flex flex-col text-left justify-between hover:border-amber-500/25 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(245,158,11,0.06)] group cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <FiCpu className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-black mt-6 tracking-tight">
                  IAF ISO 9001:2015 Certified
                </h3>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed font-semibold">
                  Internationally recognized for maintaining excellent quality standards and transparent practices in all our social welfare projects.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-gray-border flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>QUALITY AUDIT</span>
                <span className="text-amber-500 tracking-wider">IAF / ISO CERTIFIED</span>
              </div>
            </motion.div>

          </div>

        </motion.div>
      </div>
    </section>
  )
}
