'use client';

import { 
  MdBusinessCenter, 
  MdCleaningServices, 
  MdYard, 
  MdAutoAwesome, 
  MdHomeRepairService, 
  MdApartment, 
  MdCheckCircle, 
  MdArrowForward,
  MdLocalFlorist,
  MdEmojiFoodBeverage,
  MdAir,
  MdWaterDrop,
  MdShoppingCart,
  MdLocalLaundryService,
  MdWindow,
  MdHome
} from 'react-icons/md';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { memo } from 'react';

// Smooth Animation Variants - Optimized
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.3, 
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05
    }
  }
};

// --- CORE SERVICES DATA ---
const CORE_SERVICES = [
  {
    id: 'house-cleaning',
    title: 'House & Apartment Cleaning',
    subtitle: 'Premium Residential Cleaning Services',
    image: '/images/img5.webp',
    icon: MdHome,
    featured: true,
    description: 'Professional deep cleaning for homes, apartments, and luxury residences. Whether you need a weekly cleaning schedule or a one-time deep clean, our trained staff treats your home with the care it deserves. Perfect for busy families, working professionals, and expatriates.',
    details: 'We understand your home is your sanctuary. Our staff is background-verified, trustworthy, and trained to handle expensive fittings, furniture, and delicate surfaces with expert care.',
    scope: [
      'Complete deep cleaning of all rooms',
      'Kitchen: counters, cabinets, ovens, fridges',
      'Bathrooms: tiles, fixtures, descaling, sanitization',
      'Bedroom and living area dusting and vacuuming',
      'Balcony, windows, and glass door cleaning',
      'Floor mopping and polishing',
      'Furniture and upholstery vacuuming',
      'Organizing and tidying up spaces',
      'Move-in and move-out cleaning available',
      'Weekly, bi-weekly, or monthly schedules'
    ]
  },
  {
    id: 'luxury-residence',
    title: 'Luxury Residence Cleaning',
    subtitle: 'White-Glove Housekeeping Service',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=1200',
    icon: MdApartment,
    featured: true,
    description: 'Hotel-standard cleaning for high-end homes and luxury apartments in Colombo. Our premium service is designed for discerning homeowners who expect perfection. We handle marble floors, expensive art, designer furniture, and delicate fixtures with white-glove care.',
    details: 'Ideal for luxury penthouses, villas, and exclusive residences. Our staff undergoes specialized training for handling high-value items and maintaining the highest standards of cleanliness.',
    scope: [
      'Premium deep cleaning with attention to detail',
      'Marble and granite floor care',
      'Designer furniture and upholstery care',
      'Crystal and glass fixture cleaning',
      'Imported appliance cleaning (safe methods)',
      'Walk-in closet and wardrobe organization',
      'Balcony and terrace complete cleaning',
      'Pool deck and outdoor area maintenance',
      'Pre-party and post-party cleaning services',
      'Discreet, professional service'
    ]
  },
  {
    id: 'janitorial',
    title: 'Office & Commercial Cleaning',
    subtitle: 'Daily Janitorial Services',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200',
    icon: MdCleaningServices,
    description: 'Comprehensive daily cleaning for offices, banks, showrooms, and commercial buildings. Our trained teams ensure your workplace stays spotless, hygienic, and professional every single day. We work around your business hours to minimize disruption.',
    details: 'Early morning cleaning before staff arrives, evening shifts after hours, or dedicated day-time cleaning staff—we adapt to your schedule and requirements.',
    scope: [
      'Daily sweeping, mopping, and vacuuming',
      'Workstation and desk sanitization',
      'Washroom deep cleaning and maintenance',
      'Reception and lobby area upkeep',
      'Conference room cleaning',
      'Pantry and tea room hygiene',
      'Glass partitions and window cleaning',
      'Garbage collection and disposal',
      'Staircase and corridor maintenance'
    ]
  },
  {
    id: 'office-cleaning-maintenance',
    title: 'Office Cleaning Maintenance',
    subtitle: 'Routine Upkeep & Deep Cleaning',
    image: '/images/img27.webp',
    icon: MdBusinessCenter,
    description: 'One-stop solution for keeping your office consistently clean and presentable. From daily upkeep to scheduled deep cleans—we handle it all so your workspace stays fresh, hygienic, and client-ready.',
    details: 'Flexible schedules available (daily/weekly/monthly) plus deep-cleaning plans. We keep cleaning checklists, ensure consistent quality, and restock essentials on request.',
    scope: [
      'Daily/weekly office cleaning routines',
      'Workstations, desks, and common area cleaning',
      'Washroom cleaning and sanitization',
      'Floor care: sweeping, mopping, vacuuming',
      'Glass, windows, and partition cleaning',
      'Pantry/kitchen area cleaning',
      'Trash collection and disposal',
      'High-touch point disinfection (handles, switches, etc.)',
      'Carpet/chair shampooing (scheduled)',
      'Post-event / after-hours cleaning'
    ]
  },
  {
    id: 'garden-maintenance',
    title: 'Garden & Landscape Care',
    subtitle: 'Professional Outdoor Maintenance',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=1000',
    icon: MdYard,
    description: 'Keep your outdoor spaces beautiful and well-maintained. From corporate lawns to residential gardens and rooftop terraces, we provide complete landscaping services suited to Sri Lanka\'s tropical climate. Our horticulture experts understand local plants and weather patterns.',
    details: 'Regular scheduled visits ensure your gardens stay neat year-round. We handle everything from basic lawn care to advanced plant health management.',
    scope: [
      'Lawn mowing, edging, and grass care',
      'Hedge trimming and tree pruning',
      'Weeding and pest control',
      'Fertilizer and soil treatment',
      'Seasonal flower planting',
      'Potted plant maintenance',
      'Irrigation system checks',
      'Green waste removal and site clearing'
    ]
  },
  {
    id: 'floor-care',
    title: 'Floor Restoration & Polishing',
    subtitle: 'Professional Floor Care',
    image: 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?auto=format&fit=crop&q=80&w=1200',
    icon: MdAutoAwesome,
    description: 'Bring back the shine to your floors with professional deep cleaning and polishing. Using industrial equipment and specialized products, we restore marble, granite, tiles, and carpets to their original beauty. Our floor care removes years of wear, stains, and dullness.',
    details: 'We use heavy-duty single disc machines and professional-grade chemicals that are safe for your floors but tough on dirt and stains.',
    scope: [
      'Marble crystallization and polishing',
      'Granite restoration and sealing',
      'Tile deep scrubbing and grout cleaning',
      'Carpet shampooing and extraction',
      'Wooden floor waxing and buffing',
      'Concrete floor treatment',
      'Floor stripping and re-waxing',
      'Anti-slip treatment application'
    ]
  },
  {
    id: 'property-management',
    title: 'Property & Building Management',
    subtitle: 'Complete Facility Operations',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
    icon: MdHomeRepairService,
    description: 'Full facility management for apartment complexes, condominiums, and commercial buildings. We handle daily operations, staff supervision, maintenance coordination, and tenant management—making life easier for property managers and owners.',
    details: 'Transparent monthly reporting, 24/7 emergency response, and professional vendor management ensure your property runs smoothly.',
    scope: [
      'Common area cleaning and upkeep',
      'Security and cleaning staff management',
      'Maintenance coordination and scheduling',
      'Garbage collection management',
      'Swimming pool and gym maintenance',
      'Monthly inspections',
      'Lift and generator servicing coordination'
    ]
  }
];

// --- SPECIALIZED SERVICES ---
const SPECIALIZED_SERVICES = [
  {
    title: 'Sofa & Mattress Deep Cleaning',
    icon: <MdLocalLaundryService className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600',
    desc: 'Professional deep cleaning using injection-extraction technology. We remove dust mites, allergens, stains, and odors from your sofas, mattresses, and cushions—making them fresh, hygienic, and extending their life.',
    tags: ['Deep Cleaning', 'Stain Removal', 'Allergen Treatment']
  },
  {
    title: 'Carpet Cleaning & Shampooing',
    icon: '🧼',
    image: '/images/img6.webp',
    desc: 'Industrial carpet cleaning services for homes and offices. Our extraction method deep cleans carpets, removes embedded dirt, and restores original colors—leaving them fresh and fully dry within hours.',
    tags: ['Shampooing', 'Deep Extraction', 'Fast Drying']
  },
  {
    title: 'High-Rise Glass & Window Cleaning',
    icon: <MdWindow className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: '/images/img7.webp',
    desc: 'Specialized cleaning for exterior glass facades, curtain walls, and hard-to-reach windows. Our safety-certified team uses proper equipment and techniques to clean high-rise buildings safely and effectively.',
    tags: ['Exterior Glass', 'Safety Certified', 'Facade Cleaning']
  },
  {
    title: 'Pantry & Tea Service',
    icon: <MdEmojiFoodBeverage className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: '/images/img8.webp',
    desc: 'Professional pantry staff to manage your office kitchen—preparing and serving tea/coffee to staff and guests, washing dishes, maintaining inventory, and keeping the pantry spotless throughout the day.',
    tags: ['Hospitality Service', 'Kitchen Management', 'Guest Service']
  },
  {
    title: 'Fresh Flower Arrangements',
    icon: <MdLocalFlorist className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=600',
    desc: 'Weekly fresh flower delivery and arrangement service for office receptions, meeting rooms, and home spaces. Beautiful arrangements that brighten your space, with vases included and regular replacement.',
    tags: ['Fresh Flowers', 'Weekly Delivery', 'Professional Arrangement']
  },
  {
    title: 'Automatic Air Freshener Systems',
    icon: <MdAir className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: '/images/img9.webp',
    desc: 'Installation and maintenance of programmable automatic air freshening systems. We supply refills, replace batteries, and ensure your spaces smell fresh 24/7 with minimal effort.',
    tags: ['Installation', 'Refill Service', 'Maintenance']
  },
  {
    title: 'Washroom Soap Dispenser Systems',
    icon: <MdWaterDrop className="w-7 h-7 sm:w-8 sm:h-8" />,
    image: '/images/img10.webp',
    desc: 'Complete washroom hygiene solution—professional installation of wall-mounted soap dispensers with regular refilling service. Premium quality hand wash keeps your washrooms stocked and hygienic.',
    tags: ['Installation', 'Regular Refills', 'Premium Products']
  },
  {
    title: 'Industrial & Factory Cleaning',
    icon: '🏭',
    image: '/images/img11.webp',
    desc: 'Heavy-duty cleaning for factories, warehouses, and industrial facilities. Includes degreasing, high-area dust removal, machinery cleaning, and safety-compliant protocols for production environments.',
    tags: ['Factory Cleaning', 'Warehouse', 'Safety Standards']
  }
];

// Memoized Service Card Component
const ServiceCard = memo(({ service, index }: { service: typeof CORE_SERVICES[0], index: number }) => {
  const isEven = index % 2 === 0;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div 
      id={service.id}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "-50px" }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.3, delay: 0.05 }}
      className={`flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-16 xl:gap-20 items-stretch ${!isEven ? 'lg:flex-row-reverse' : ''}`}
    >
      {/* Image Block */}
      <div className="w-full lg:w-1/2 relative group">
        {service.featured && (
          <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 bg-yellow-400 text-blue-900 px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
            Popular
          </div>
        )}
        <div className={`absolute top-3 sm:top-4 ${isEven ? 'left-3 sm:left-4' : 'right-3 sm:right-4'} bottom-[-12px] sm:bottom-[-16px] ${isEven ? 'right-[-12px] sm:right-[-16px]' : 'left-[-12px] sm:left-[-16px]'} border-2 border-yellow-400/50 rounded-2xl sm:rounded-3xl z-0 hidden lg:block transition-all group-hover:translate-x-2 group-hover:translate-y-2`} />
        
        <div className="relative w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-full lg:min-h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl bg-slate-200">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={index < 2}
            className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-0 left-0 bg-blue-900 text-white p-3 sm:p-4 rounded-br-xl sm:rounded-br-2xl z-10">
            <service.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
          </div>
        </div>
      </div>

      {/* Content Block */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <span className="text-blue-600 font-bold text-xs sm:text-sm uppercase mb-2 tracking-widest">
          {service.subtitle}
        </span>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-4 sm:mb-6">
          {service.title}
        </h3>
        
        <p className="text-base sm:text-lg text-slate-700 mb-4 sm:mb-6 leading-relaxed">
          {service.description}
        </p>
        
        <p className="text-sm sm:text-base text-slate-600 mb-6 sm:mb-8 italic border-l-4 border-yellow-400 pl-4 bg-yellow-50/50 py-3 rounded-r-lg">
          <span className="font-bold text-slate-900">Why Choose Us:</span> {service.details}
        </p>

        <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 border border-slate-200 shadow-sm">
          <h4 className="text-xs sm:text-sm font-bold text-slate-400 uppercase mb-3 sm:mb-4 tracking-wider">What We Cover</h4>
          <ul className="grid grid-cols-1 gap-2 sm:gap-3">
            {service.scope.map((item, i) => (
              <li key={i} className="flex items-start gap-2 sm:gap-3 text-slate-700 font-medium">
                <MdCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-xs sm:text-sm lg:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
});

ServiceCard.displayName = 'ServiceCard';

// Memoized Specialized Service Card
const SpecializedCard = memo(({ item }: { item: typeof SPECIALIZED_SERVICES[0] }) => {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-slate-800/50 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-700 hover:border-yellow-400/50 transition-all group"
    >
      <div className="relative w-full h-48 sm:h-52 lg:h-56 overflow-hidden bg-slate-800">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent pointer-events-none" />
        <div className="absolute top-4 left-4 bg-slate-700/80 backdrop-blur-sm w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-yellow-400 group-hover:bg-blue-900 transition-colors duration-300 z-10">
          {item.icon}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-yellow-400 transition-colors duration-300">
          {item.title}
        </h3>
        
        <p className="text-slate-400 mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed border-b border-slate-700 pb-4 sm:pb-6">
          {item.desc}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag, i) => (
            <span key={i} className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wide bg-slate-700 text-slate-300 px-2 sm:px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

SpecializedCard.displayName = 'SpecializedCard';

export default function ServicesPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-yellow-200 selection:text-blue-900 overflow-x-hidden">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        * {
          -webkit-overflow-scrolling: touch;
        }
      `}</style>
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-28 sm:pt-24 pb-12 sm:pb-16 lg:pt-36 lg:pb-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-blue-600 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-yellow-500 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block py-2 px-4 sm:px-5 rounded-full bg-slate-800 border border-slate-700 text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-6 sm:mb-8">
              Professional Services Across Sri Lanka
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-4 sm:mb-6 leading-[1.15] px-2">
              Your Home & Office <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
                Cleaning Experts
              </span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed px-4">
              From luxury apartments to corporate offices—we provide professional cleaning and maintenance services that you can trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- CORE SERVICES SECTION --- */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "-50px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              Our Services
            </h2>
            <div className="w-16 sm:w-20 h-1 sm:h-1.5 bg-yellow-400 mx-auto rounded-full" />
            <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-4">
              Comprehensive cleaning and maintenance for homes and businesses
            </p>
          </motion.div>

          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {CORE_SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* --- SPECIALIZED SERVICES SECTION --- */}
      <section id="specialized-solutions" className="py-12 sm:py-16 lg:py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "-50px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4 sm:gap-6"
          >
            <div>
              <span className="text-yellow-400 font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">Additional Services</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
                Specialized Solutions
              </h2>
            </div>
            <Link 
              href="/office-leads" 
              className="flex items-center gap-2 text-blue-300 hover:text-white transition-colors font-bold text-sm sm:text-base"
            >
              Need Office Supplies? <MdArrowForward />
            </Link>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          >
            {SPECIALIZED_SERVICES.map((item, idx) => (
              <SpecializedCard key={idx} item={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- CTA TO OFFICE SUPPLIES --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "-50px" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-yellow-50 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 sm:mb-8 border border-yellow-100">
               <MdShoppingCart className="w-7 h-7 sm:w-8 sm:h-8 text-yellow-500" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 tracking-tight px-4">
              Need Office Supplies?
            </h2>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-4">
              We supply toilet tissue, paper towels, hand wash, sanitizers, mops, brooms, and pantry essentials. Everything delivered to your door.
            </p>
            
            <Link 
              href="/office-leads" 
              className="group inline-flex items-center gap-2 sm:gap-3 bg-blue-900 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 active:scale-95"
            >
              View Products 
              <MdArrowForward className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}