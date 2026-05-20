import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiGlobe, FiHeart, FiAward, FiShield } from 'react-icons/fi'

// Animated Count Up Component using IntersectionObserver and Eased Counters
function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Deceleration curve (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * value);
      
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, value, duration]);

  // Format count dynamically for cleaner visual rendering
  const formattedCount = count >= 1000 
    ? count.toLocaleString('en-US') 
    : count;

  return <span ref={elementRef}>{formattedCount}</span>;
}

export default function ImpactStats({ fadeInUp, staggerContainer }) {
  return (
    <section id="stats" className="py-24 bg-white relative overflow-hidden border-t border-brand-gray-border">
      {/* Soft floating background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(229,57,53,0.015)_0,transparent_70%)] select-none pointer-events-none -z-10"></div>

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
            <span>Our Collective Impact</span>
          </motion.div>
          
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-black"
          >
            Every Number is a Life Touched.
          </motion.h2>
          
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed"
          >
            Behind every number lies a real human story—a green sapling growing tall, a warm plate of food shared with love, or a child holding a textbook for the first time.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          
          {/* Stat 1: Trees Planted */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="relative p-8 rounded-[2rem] bg-brand-black border border-white/5 shadow-premium overflow-hidden group hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between items-start text-left"
          >
            {/* Backglow element */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-500/5 filter blur-2xl group-hover:bg-emerald-500/10 transition-all duration-500"></div>

            <div>
              {/* Glowing Icon Block */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform duration-500">
                <FiGlobe className="w-5 h-5" />
              </div>
              
              {/* Huge Counter */}
              <div className="text-4xl sm:text-5xl font-black text-white leading-none tracking-tight flex items-baseline mt-6 font-sans">
                <AnimatedCounter value={20000} />
                <span className="text-emerald-500 font-bold ml-1 animate-pulse">+</span>
              </div>

              <h4 className="text-base font-extrabold text-white mt-4 tracking-wide">
                Trees Planted
              </h4>
            </div>

            <p className="text-xs text-gray-400 mt-3 font-semibold leading-relaxed">
              Nurturing local ecosystems and cooling our cities through tree-planting runs and community nature care.
            </p>
          </motion.div>

          {/* Stat 2: Meals Distributed */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="relative p-8 rounded-[2rem] bg-brand-black border border-white/5 shadow-premium overflow-hidden group hover:border-brand-red/30 transition-all duration-300 flex flex-col justify-between items-start text-left"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-red/5 filter blur-2xl group-hover:bg-brand-red/10 transition-all duration-500"></div>

            <div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-brand-red/10 text-brand-red border border-brand-red/20 group-hover:scale-110 transition-transform duration-500">
                <FiHeart className="w-5 h-5" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-black text-white leading-none tracking-tight flex items-baseline mt-6 font-sans">
                <AnimatedCounter value={50000} />
                <span className="text-brand-red font-bold ml-1 animate-pulse">+</span>
              </div>

              <h4 className="text-base font-extrabold text-white mt-4 tracking-wide">
                Meals Distributed
              </h4>
            </div>

            <p className="text-xs text-gray-400 mt-3 font-semibold leading-relaxed">
              Serving freshly cooked, nourishing meals to hungry children and families on the streets and in local community shelters.
            </p>
          </motion.div>

          {/* Stat 3: Girls Empowered */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="relative p-8 rounded-[2rem] bg-brand-black border border-white/5 shadow-premium overflow-hidden group hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between items-start text-left"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-purple-500/5 filter blur-2xl group-hover:bg-purple-500/10 transition-all duration-500"></div>

            <div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform duration-500">
                <FiAward className="w-5 h-5" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-black text-white leading-none tracking-tight flex items-baseline mt-6 font-sans">
                <AnimatedCounter value={900} />
                <span className="text-purple-500 font-bold ml-1 animate-pulse">+</span>
              </div>

              <h4 className="text-base font-extrabold text-white mt-4 tracking-wide">
                Girls Empowered
              </h4>
            </div>

            <p className="text-xs text-gray-400 mt-3 font-semibold leading-relaxed">
              Opening doors to digital skills, tablets, and mentorship for young girls to find their voice and build bright careers.
            </p>
          </motion.div>

          {/* Stat 4: Covid Relief Beneficiaries */}
          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="relative p-8 rounded-[2rem] bg-brand-black border border-white/5 shadow-premium overflow-hidden group hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between items-start text-left"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blue-500/5 filter blur-2xl group-hover:bg-blue-500/10 transition-all duration-500"></div>

            <div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform duration-500">
                <FiShield className="w-5 h-5" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-black text-white leading-none tracking-tight flex items-baseline mt-6 font-sans">
                <AnimatedCounter value={1500} />
                <span className="text-blue-500 font-bold ml-1 animate-pulse">+</span>
              </div>

              <h4 className="text-base font-extrabold text-white mt-4 tracking-wide">
                Covid Relief
              </h4>
            </div>

            <p className="text-xs text-gray-400 mt-3 font-semibold leading-relaxed">
              Standing by families in times of crisis with life-saving oxygen support, safety items, food supplies, and medical resources.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
