'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { 
  MdArrowForward,
  MdHome,
  MdCleaningServices,
  MdLocalLaundryService,
  MdYard,
  MdWindow,
  MdAutoAwesome,
  MdBusinessCenter,
  MdEmojiFoodBeverage
} from 'react-icons/md';
import { useState, memo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// --- DATA SOURCE (Top 8 Selections) ---
const SERVICES = [
  { 
    id: 1, 
    title: "House & Apartment Cleaning", 
    description: "Premium deep cleaning for homes, luxury residences, and apartments.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200",
    icon: MdHome,
    category: "Residential"
  },
  { 
    id: 2, 
    title: "Office & Commercial Cleaning", 
    description: "Daily janitorial services to keep your workspace spotless and professional.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200",
    icon: MdCleaningServices,
    category: "Commercial"
  },
  { 
    id: 3, 
    title: "Sofa & Mattress Deep Clean", 
    description: "Injection-extraction cleaning to remove dust mites, stains, and allergens.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600",
    icon: MdLocalLaundryService,
    category: "Specialized"
  },
  { 
    id: 4, 
    title: "Garden & Landscape Care", 
    description: "Complete landscape maintenance, lawn mowing, and plant health management.",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=1000",
    icon: MdYard,
    category: "Maintenance"
  },
  { 
    id: 5, 
    title: "High-Rise Glass Cleaning", 
    description: "Specialized exterior facade and window cleaning for tall structures.",
    image: '/images/img7.webp',
    icon: MdWindow,
    category: "Specialized"
  },
  { 
    id: 6, 
    title: "Floor Restoration", 
    description: "Restoring the shine to marble, granite, and tiled floors with industrial polishing.",
    image: "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?auto=format&fit=crop&q=80&w=1200",
    icon: MdAutoAwesome,
    category: "Restoration"
  },
  { 
    id: 7, 
    title: "Office Maintenance", 
    description: "One-stop handyman solutions for electrical, plumbing, and furniture repairs.",
    image: '/images/img27.webp',
    icon: MdBusinessCenter,
    category: "Maintenance"
  },
  { 
    id: 8, 
    title: "Pantry & Tea Service", 
    description: "Professional staff for tea service, kitchen management, and hospitality.",
    image: '/images/img8.webp',
    icon: MdEmojiFoodBeverage,
    category: "Hospitality"
  }
];

// Ultra-optimized Service Card
const ServiceCard = memo(({ service, index, isHovered, onHover }: { 
  service: typeof SERVICES[0], 
  index: number, 
  isHovered: boolean,
  onHover: (id: number | null) => void 
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px", amount: 0.2 }}
      transition={{ 
        duration: prefersReducedMotion ? 0 : 0.35, 
        delay: prefersReducedMotion ? 0 : index * 0.04,
        ease: [0.22, 0.61, 0.36, 1]
      }}
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
      className="group cursor-pointer h-full"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col will-change-transform hover:-translate-y-1">
        
        {/* Image Container */}
        <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none"></div>
          
          {/* Icon Badge */}
          <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg z-10 text-blue-900 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
             <Icon className="w-6 h-6" />
          </div>

          {/* Category Tag */}
          <div className="absolute top-4 right-4 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">
              {service.category}
            </span>
          </div>
          
          {/* Hover Overlay */}
          {!prefersReducedMotion && (
            <div 
              className="absolute inset-0 bg-blue-900/20 transition-opacity duration-300 pointer-events-none"
              style={{ opacity: isHovered ? 1 : 0 }}
            />
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300 leading-tight">
            {service.title}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed flex-1">
            {service.description}
          </p>
          
          {/* Learn More Link (Visual only) */}
          {/* <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
            <span>View Details</span>
            <MdArrowForward className="ml-2" />
          </div> */}
        </div>
      </div>
    </motion.div>
  );
});

ServiceCard.displayName = 'ServiceCard';

// Memoized Tag Component
const Tag = memo(({ text, variant }: { text: string; variant: 'blue' | 'yellow' }) => (
  <span 
    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide ${
      variant === 'blue' 
        ? 'bg-blue-500/20 border border-blue-400/30 text-blue-100' 
        : 'bg-yellow-500/20 border border-yellow-400/30 text-yellow-100'
    }`}
  >
    {text}
  </span>
));

Tag.displayName = 'Tag';

export default function ServicesShowcase() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const handleHover = useCallback((id: number | null) => {
    setHoveredId(id);
  }, []);

  return (
    <section className="relative py-20 sm:py-28 lg:py-36 bg-slate-50 overflow-hidden">
      
      {/* Static Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #1e40af 1px, transparent 1px),
                           linear-gradient(to bottom, #1e40af 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Static Gradient Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-200/40 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-gradient-to-tr from-yellow-200/30 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px", amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
            <span className="text-blue-600 font-bold text-xs sm:text-sm tracking-widest uppercase">
              Our Expertise
            </span>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 text-slate-900 leading-[1.1]">
            Professional services for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 mt-2">
              Homes & Businesses
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            From luxury residences to large-scale commercial facilities, we provide the highest standard of cleaning and maintenance in Sri Lanka.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index}
                isHovered={hoveredId === service.id}
                onHover={handleHover}
              />
            ))}
          </div>
        </div>

        {/* Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px", amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          className="bg-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 mb-16 relative overflow-hidden shadow-2xl"
        >
          {/* Static Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div style={{
              backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
              backgroundSize: '24px 24px'
            }} className="w-full h-full"></div>
          </div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            
            {/* Left Side */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-transparent"></div>
                <span className="text-blue-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Complete Facility Management
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                More than just cleaning.<br/>
                <span className="text-slate-400">We manage your environment.</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-8">
                Whether you need a daily janitorial team for your office, a one-time deep clean for your home, or technical maintenance for your building, we have the trained staff and equipment to handle it all.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <Tag text="Residential" variant="blue" />
                <Tag text="Commercial" variant="blue" />
                <Tag text="Industrial" variant="blue" />
              </div>
            </div>
            
            {/* Right Side */}
            <div className="bg-slate-800/50 rounded-2xl p-6 sm:p-8 border border-slate-700">
               <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-yellow-500 to-transparent"></div>
                <span className="text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Supply Chain Solutions
                </span>
              </div>
              <h4 className="text-xl text-white font-bold mb-4">
                Need Office Supplies?
              </h4>
              <p className="text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
                We also deliver essential pantry and hygiene supplies directly to your doorstep. From paper products to cleaning chemicals, we are your one-stop shop.
              </p>
               <div className="flex flex-wrap gap-3 mb-8">
                <Tag text="Hygiene Products" variant="yellow" />
                <Tag text="Pantry Supplies" variant="yellow" />
              </div>
              
              <Link
                href="/office-leads"
                className="inline-flex w-full items-center justify-center gap-2 px-6 py-4 bg-yellow-500 hover:bg-yellow-400 text-blue-900 font-bold rounded-xl transition-colors duration-200"
              >
                View Products
                <MdArrowForward className="text-xl" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Global CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px", amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-10 sm:px-12 py-4 sm:py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base sm:text-lg rounded-full shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-1 transition-all duration-300 group"
          >
            <span>View All Services</span>
            <MdArrowForward className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}