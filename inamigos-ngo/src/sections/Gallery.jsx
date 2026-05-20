import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import iafBachpanshala from '../assets/iaf_bachpanshala.jpeg'
import iafPrakriti from '../assets/iaf_prakriti.jpeg'
import iafSeva from '../assets/iaf_seva.jpeg'
import iafUdaan from '../assets/iaf_udaan.jpg'
import iafProjectJeev from '../assets/iaf_project_jeev.jpeg'
import iafFirst from '../assets/iaf_first picture.jpeg'
import iafSecond from '../assets/iaf_second.jpeg'
import iafEducationalDrive from '../assets/iaf_educational_drive.jpeg'
import iafStudy from '../assets/iaf_study.webp'

// Stateful Gallery Card for robust loading, error resilience, and high-fidelity rendering
function GalleryCard({ item }) {
  const [imageState, setImageState] = React.useState('loading') // 'loading' | 'loaded' | 'error'

  // If the image fails to load, gracefully hide the card entirely to prevent broken slots in the masonry
  if (imageState === 'error') {
    return null
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`break-inside-avoid mb-8 group bg-white rounded-[2rem] overflow-hidden shadow-premium border border-brand-gray-border hover:shadow-premium-hover hover:border-brand-red/15 transition-all duration-500 flex flex-col text-left relative cursor-pointer ${
        item.quality === 'sd' 
          ? 'max-w-sm mx-auto' 
          : 'w-full'
      }`}
    >
      {/* Loading Shimmer State */}
      {imageState === 'loading' && (
        <div className="absolute inset-0 bg-brand-light-bg animate-pulse flex items-center justify-center rounded-[2rem]">
          <div className="w-8 h-8 rounded-full border-2 border-brand-red border-t-transparent animate-spin"></div>
        </div>
      )}

      {/* Styled Image Block */}
      <img 
        src={item.src} 
        alt={item.title} 
        loading="lazy"
        onLoad={() => setImageState('loaded')}
        onError={() => setImageState('error')}
        className={`w-full object-cover select-none group-hover:scale-[1.03] transition-transform duration-[800ms] ease-out ${item.aspectClass} ${
          item.quality === 'sd' ? 'filter contrast-[1.02]' : ''
        }`}
      />

      {/* Premium Bottom Gradual Overlays for perfect legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-brand-black/50 via-brand-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8 z-10">
        <span className="inline-flex px-2.5 py-1 bg-white/10 backdrop-blur-md text-brand-red-light rounded-full text-[10px] font-extrabold uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 w-fit border border-white/10">
          {item.category === 'health' ? 'Healthcare' : item.category}
        </span>
        
        <h4 className="text-white font-extrabold text-lg md:text-xl mt-3 leading-tight translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 flex items-center">
          {item.title}
          {item.quality === 'sd' && (
            <span className="ml-2 text-[9px] bg-brand-red-soft text-brand-red border border-brand-red/20 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-widest">
              Campaign
            </span>
          )}
        </h4>
        
        <p className="text-gray-300 text-xs md:text-sm mt-2 font-medium leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
          {item.desc}
        </p>
        
        <div className="flex items-center space-x-2 text-xs font-bold text-brand-red mt-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-200">
          <span>View Gallery Milestone</span>
          <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery({ 
  galleryFilter, 
  setGalleryFilter,
  fadeInUp,
  fadeIn,
  staggerContainer
}) {
  const galleryItems = [
    { 
      id: 1, 
      category: 'education', 
      src: iafBachpanshala, 
      title: 'Bachpan Shala Classrooms', 
      desc: 'Formally establishing grassroots tutoring and learning spaces inside remote villages.', 
      aspectClass: 'aspect-[3/4]',
      quality: 'hd'
    },
    { 
      id: 2, 
      category: 'health', 
      src: iafSeva, 
      title: 'Community Nutrition Relief', 
      desc: 'Combating classroom hunger and child malnutrition by supplying highly nutritious food packages.', 
      aspectClass: 'aspect-[16/10.5]',
      quality: 'hd'
    },
    { 
      id: 3, 
      category: 'environment', 
      src: iafPrakriti, 
      title: 'Mass Plantation Drives', 
      desc: 'Planting native trees with local volunteers and youth to cultivate green community habits.', 
      aspectClass: 'aspect-square',
      quality: 'hd'
    },
    { 
      id: 4, 
      category: 'education', 
      src: iafUdaan, 
      title: 'Udaan Computer Libraries', 
      desc: 'Providing rural girls with direct access to tablets, coding courses, and digital literacy tools.', 
      aspectClass: 'aspect-[4/3.2]',
      quality: 'sd' // Standard Res (14KB) styled compact to prevent blurriness
    },
    { 
      id: 5, 
      category: 'environment', 
      src: iafProjectJeev, 
      title: 'Project Jeev Animal Care', 
      desc: 'Daily stray feeding runs, animal rescue setups, and veterinary assistance programs.', 
      aspectClass: 'aspect-[3/4.2]',
      quality: 'hd'
    },
    { 
      id: 6, 
      category: 'education', 
      src: iafFirst, 
      title: 'Interactive Learning Camps', 
      desc: 'Unlocking creative potential in children through color canvas drawing and basic crafts.', 
      aspectClass: 'aspect-[4/3.2]',
      quality: 'sd' // Standard Res (12KB) styled compact
    },
    { 
      id: 7, 
      category: 'health', 
      src: iafSecond, 
      title: 'Project Seva Food Runs', 
      desc: 'Ensuring street residents receive highly nutritious meals during seasonal peaks.', 
      aspectClass: 'aspect-[4/3.2]',
      quality: 'sd' // Standard Res (10KB) styled compact
    },
    { 
      id: 8, 
      category: 'education', 
      src: iafEducationalDrive, 
      title: 'Educational Resource Kits', 
      desc: 'Equipping rural students with textbook packages, stationary bags, and physical tutoring aids.', 
      aspectClass: 'aspect-[4/3.2]',
      quality: 'sd' // Standard Res (14KB) styled compact
    },
    { 
      id: 9, 
      category: 'education', 
      src: iafStudy, 
      title: 'Bachpan Shala Reading Desk', 
      desc: 'Tutoring rural children in primary science, reading comprehension, and arithmetic.', 
      aspectClass: 'aspect-square',
      quality: 'hd'
    },
    { 
      id: 10, 
      category: 'education', 
      src: 'https://inamigosfoundation.org.in/public/storage/post/1738237659.jpeg', 
      title: 'Cheering Growth Milestones', 
      desc: 'Bilaspur child scholars celebrating new academic supplies and supportive guidance.', 
      aspectClass: 'aspect-square',
      quality: 'hd'
    }
  ]

  const filteredGallery = galleryFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === galleryFilter)

  return (
    <section id="gallery" className="py-24 bg-brand-light-bg border-t border-brand-gray-border">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left max-w-2xl flex flex-col space-y-4">
            <span className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-red-soft text-brand-red rounded-full text-xs font-bold uppercase tracking-widest w-fit">
              <span>Impact Gallery</span>
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-black leading-tight">
              Glimpse Of Our Work<span className="text-brand-red">.</span>
            </h2>
            
            <p className="text-base text-gray-500 font-medium leading-relaxed">
              Captured moments of shared hope, pure laughter, and nature's rebirth in the communities we walk beside. Click the tags to see where your support brings light.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2.5 bg-white p-2 rounded-[1.5rem] border border-brand-gray-border w-fit shadow-premium relative z-10">
            {['all', 'education', 'health', 'environment'].map((filter) => (
              <button
                key={filter}
                onClick={() => setGalleryFilter(filter)}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold capitalize cursor-pointer transition-all duration-300 ${
                  galleryFilter === filter
                    ? 'bg-brand-red text-white shadow-red-glow'
                    : 'text-gray-500 hover:text-brand-black hover:bg-gray-100'
                }`}
              >
                {filter === 'health' ? 'Healthcare' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest-style Native Columns Masonry Grid (Gap-Free, Mobile-Responsive) */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 [column-fill:_balance] w-full"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <GalleryCard 
                key={item.id} 
                item={item} 
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
