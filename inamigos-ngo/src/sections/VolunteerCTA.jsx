import React from 'react'
import { motion } from 'framer-motion'
import { FiInstagram, FiTwitter, FiLinkedin, FiFacebook } from 'react-icons/fi'
import iafEducationalDrive from '../assets/iaf_educational_drive.jpeg'

export default function VolunteerCTA({ 
  setIsVolunteerOpen, 
  setVolunteerStep, 
  setIsDonateOpen, 
  setDonationStep,
  fadeInUp 
}) {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-brand-gray-border">
      {/* Soft layout background */}
      <div className="absolute inset-0 bg-brand-light-bg -z-20"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-black text-white rounded-[2.5rem] p-8 md:p-20 relative overflow-hidden shadow-premium border border-white/5 flex flex-col items-center justify-center min-h-[500px]">
          
          {/* Low Opacity Background Graphic showing real NGO volunteer activity */}
          <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
            <img 
              src={iafEducationalDrive} 
              alt="InAmigos Volunteer Activity" 
              loading="lazy"
              className="w-full h-full object-cover opacity-[0.08] mix-blend-overlay filter grayscale scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
          </div>
          
          {/* Animated backdrop blurs using Framer Motion */}
          <motion.div 
            animate={{ 
              x: [0, 50, -50, 0], 
              y: [0, -35, 35, 0],
              scale: [1, 1.15, 0.9, 1]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-[-20%] left-[-10%] w-[350px] h-[350px] bg-brand-red/10 rounded-full filter blur-[80px] pointer-events-none -z-10"
          />
          <motion.div 
            animate={{ 
              x: [0, -40, 40, 0], 
              y: [0, 40, -40, 0],
              scale: [1, 0.9, 1.2, 1]
            }}
            transition={{ 
              duration: 18, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-brand-red/15 rounded-full filter blur-[100px] pointer-events-none -z-10"
          />
          
          {/* Frosted Glassmorphism Panel */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="w-full max-w-4xl p-8 md:p-16 rounded-[2rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-premium relative z-10 flex flex-col items-center justify-center space-y-8 text-center animate-pulse-subtle"
          >
            <span className="px-3 py-1 bg-brand-red-soft text-brand-red border border-brand-red/20 rounded-full text-xs font-bold uppercase tracking-widest relative z-10">
              Partner With Us
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5.5xl font-extrabold tracking-tight max-w-2xl leading-[1.1] relative z-10 font-sans">
              Become The <span className="bg-gradient-to-r from-brand-red to-rose-400 bg-clip-text text-transparent animate-pulse-glow">Change.</span>
            </h2>
            
            <p className="text-base sm:text-lg text-gray-300 max-w-xl font-medium relative z-10 leading-relaxed">
              Join InAmigos Foundation and help us bring smiles, education, and hope to those who need it most. Your kindness, time, and compassion can truly rewrite the story of a child or a family.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto">
              <button 
                onClick={() => {
                  setVolunteerStep(1)
                  setIsVolunteerOpen(true)
                }}
                className="px-8 py-4 rounded-full bg-brand-red text-white text-base font-bold shadow-red-glow hover:bg-brand-red-hover hover:scale-103 active:scale-98 transition-all duration-300 cursor-pointer text-center"
              >
                Become a Volunteer
              </button>
              
              <button 
                onClick={() => {
                  setDonationStep(1)
                  setIsDonateOpen(true)
                }}
                className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white text-base font-bold border border-white/10 backdrop-blur-md hover:scale-103 active:scale-98 transition-all duration-300 cursor-pointer text-center"
              >
                Join Us (Donate)
              </button>
            </div>

            {/* Social Media Row inside Glass card */}
            <div className="pt-8 border-t border-white/5 w-full flex flex-col items-center space-y-4">
              <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest">Connect with our active chapters</span>
              <div className="flex items-center space-x-4">
                <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-300 hover:text-white" aria-label="Instagram">
                  <FiInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-300 hover:text-white" aria-label="Twitter">
                  <FiTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-300 hover:text-white" aria-label="Linkedin">
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-300 hover:text-white" aria-label="Facebook">
                  <FiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
