import React from 'react'
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiLinkedin, 
  FiInstagram, 
  FiFacebook, 
  FiTwitter, 
  FiYoutube, 
  FiChevronUp 
} from 'react-icons/fi'
import iafLogo from '../assets/iaf_logo.jpeg'

export default function Footer({ 
  scrollToSection, 
  setIsVolunteerOpen,
  newsletterEmail,
  setNewsletterEmail,
  newsletterSubscribed,
  handleNewsletterSubmit
}) {
  return (
    <footer id="footer" className="bg-brand-black text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Subtle grid light backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(229,57,53,0.03),transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-20 relative z-10">
        
        {/* Col 1: About & Visual Identity */}
        <div className="lg:col-span-4 flex flex-col space-y-6 text-left">
          <a href="#" className="flex items-center space-x-3 group">
            <img 
              src={iafLogo} 
              alt="InAmigos Foundation Logo" 
              className="w-10 h-10 rounded-full object-cover shadow-red-glow border border-white/10 group-hover:scale-105 transition-transform duration-300"
            />
            <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-brand-red transition-colors duration-300">
              InAmigos<span className="text-brand-red">.</span>
            </span>
          </a>
          
          <p className="text-sm text-gray-400 leading-relaxed font-semibold">
            Uniting minds, restoring landscapes, and educating youth to build a beautiful equitable tomorrow. Registered Section 8 NGO working for active social betterment.
          </p>

          {/* Premium Social Media Icons Row */}
          <div className="flex items-center space-x-3 pt-2">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-400 hover:text-white" 
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-400 hover:text-white" 
              aria-label="Instagram"
            >
              <FiInstagram className="w-4 h-4" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-400 hover:text-white" 
              aria-label="Facebook"
            >
              <FiFacebook className="w-4 h-4" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-400 hover:text-white" 
              aria-label="Twitter"
            >
              <FiTwitter className="w-4 h-4" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-gray-400 hover:text-white" 
              aria-label="YouTube"
            >
              <FiYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-3 flex flex-col space-y-5 text-left md:ml-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-brand-red">Quick Navigation</h4>
          <ul className="space-y-3 text-sm text-gray-400 font-bold">
            <li>
              <button 
                onClick={() => scrollToSection('about')} 
                className="hover:text-brand-red hover:translate-x-1 transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              >
                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                <span>About InAmigos</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="hover:text-brand-red hover:translate-x-1 transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              >
                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                <span>Our Campaigns</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('stats')} 
                className="hover:text-brand-red hover:translate-x-1 transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              >
                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                <span>Our Shared Impact</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('gallery')} 
                className="hover:text-brand-red hover:translate-x-1 transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              >
                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                <span>Photo Gallery</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => setIsVolunteerOpen(true)} 
                className="hover:text-brand-red hover:translate-x-1 transition-all duration-300 cursor-pointer flex items-center space-x-1.5"
              >
                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                <span>Become a Volunteer</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Contact & Address */}
        <div className="lg:col-span-2 flex flex-col space-y-5 text-left">
          <h4 className="text-xs font-black uppercase tracking-widest text-brand-red">Get in Touch</h4>
          <ul className="space-y-4 text-sm text-gray-400 font-semibold">
            <li className="flex items-center space-x-3 group">
              <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                <FiMail className="w-4 h-4" />
              </div>
              <span className="group-hover:text-white transition-colors">info@inamigos.org</span>
            </li>
            <li className="flex items-center space-x-3 group">
              <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                <FiPhone className="w-4 h-4" />
              </div>
              <span className="group-hover:text-white transition-colors">+91 77524 98765</span>
            </li>
            <li className="flex items-start space-x-3 group">
              <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300 mt-0.5">
                <FiMapPin className="w-4 h-4" />
              </div>
              <span className="group-hover:text-white transition-colors leading-snug">Bilaspur,<br />Chhattisgarh, India</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="lg:col-span-3 flex flex-col space-y-5 text-left">
          <h4 className="text-xs font-black uppercase tracking-widest text-brand-red">Stay Connected</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-semibold">Subscribe to receive stories of hope, local updates, and highlights of our shared impact in the field.</p>
          
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2.5">
            <div className="relative">
              <input 
                type="email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-red focus:bg-white/[0.08] transition-all font-semibold"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-xs font-extrabold py-3 rounded-xl shadow-red-glow transition-all cursor-pointer uppercase tracking-wider active:scale-98"
            >
              {newsletterSubscribed ? 'Subscribed!' : 'Subscribe'}
            </button>
          </form>
          
          {newsletterSubscribed && (
            <p className="text-[10px] text-emerald-400 font-semibold animate-bounce">
              Thank you for joining our circle of hope!
            </p>
          )}
        </div>

      </div>

      {/* Divider & Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        <p className="text-xs text-gray-500 font-semibold text-center sm:text-left leading-relaxed">
          &copy; {new Date().getFullYear()} InAmigos Foundation. All Rights Reserved. MCA Licensed Section 8 Registered NGO.
        </p>
        
        {/* Scroll to Top */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand-red hover:text-white hover:border-brand-red text-gray-400 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95"
          aria-label="Scroll to top"
        >
          <FiChevronUp className="w-5 h-5" />
        </button>
      </div>
    </footer>
  )
}
