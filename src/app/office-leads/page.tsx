'use client';

import { 
  MdShoppingCart,
  MdLocalShipping,
  MdVerified,
  MdAttachMoney,
  MdAutorenew,
  MdInventory
} from 'react-icons/md';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, memo } from 'react';

// Animation Variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.22, 0.61, 0.36, 1]
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

// Product Categories
const PRODUCT_CATEGORIES = [
  {
    id: 'toiletries',
    title: 'Toiletries & Washroom Supplies',
    description: 'Keep your office washrooms clean and hygienic with our premium quality supplies',
    products: [
      {
        name: 'Toilet Tissue',
        image: '/images/img12.webp',
        description: 'Premium quality toilet rolls that are soft on skin yet strong enough for busy office washrooms. Available in both 2-ply for everyday use and 3-ply for extra comfort.',
        benefits: 'Perfect for high-traffic office washrooms. Each jumbo roll lasts longer, meaning fewer refills and less maintenance time for your staff.',
        popular: true
      },
      {
        name: 'Paper Towels',
        image: '/images/img13.webp',
        description: 'High-quality paper hand towels that absorb water quickly and dry hands effectively. Available in multi-fold, C-fold, and roll formats to fit any dispenser.',
        benefits: 'Quick-drying means happier staff and less water on your washroom floors. Compatible with all standard dispensers.'
      },
      {
        name: 'Hand Wash Liquid',
        image: '/images/img14.webp',
        description: 'Gentle antibacterial hand wash with a pH-balanced formula that cleans hands thoroughly without causing dryness or irritation.',
        benefits: 'Kills 99.9% of germs while being gentle on skin. Perfect for offices where staff wash hands multiple times daily.',
        popular: true
      },
      {
        name: 'Hand Sanitizer',
        image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=800&h=600&fit=crop&q=80',
        description: 'WHO-approved 70% alcohol-based hand sanitizer for instant germ protection. Quick-drying formula with added moisturizers to prevent hands from drying out.',
        benefits: 'Instant germ protection without needing water. Perfect for office entrances, meeting rooms, and workstations.'
      },
      {
        name: 'Soap Dispensers',
        image: '/images/img15.webp',
        description: 'Professional wall-mounted soap dispensers with lockable design for security. Available in durable plastic or stainless steel finishes.',
        benefits: 'We install them free of charge and provide regular refill service. Lockable design prevents theft and wastage.'
      }
    ]
  },
  {
    id: 'cleaning-tools',
    title: 'Cleaning Tools & Equipment',
    description: 'Professional-grade cleaning tools that make maintenance easy and efficient',
    products: [
      {
        name: 'Mops',
        image: '/images/img16.webp',
        description: 'Commercial-grade mops built to withstand daily use. Choose traditional cotton string mops for heavy-duty cleaning or modern microfiber flat mops.',
        benefits: 'Replaceable mop heads mean you buy the handle once and just replace the head when worn out.'
      },
      {
        name: 'Brooms',
        image: '/images/img17.webp',
        description: 'Heavy-duty brooms with strong wooden handles and long-lasting bristles. Soft bristles for indoor areas and stiff bristles for outdoor spaces.',
        benefits: 'Built for commercial use, these brooms handle daily sweeping without losing bristles or breaking handles.'
      },
      {
        name: 'Cleaning Cloths',
        image: '/images/img18.webp',
        description: 'Super absorbent microfiber and cotton cleaning cloths that pick up dirt without scratching surfaces. Washable and reusable for years.',
        benefits: 'One microfiber cloth replaces dozens of paper towels. Color-coded system prevents cross-contamination.',
        popular: true
      },
      {
        name: 'Garbage Bins',
        image: '/images/img19.webp',
        description: 'Durable waste bins from 10L for small spaces to 120L for high-traffic areas. Available in multiple colors for easy waste segregation.',
        benefits: 'Pedal bins keep hands clean and prevent odor spread. Color-coded bins make recycling easy for staff.'
      },
      {
        name: 'Buckets & Wringers',
        image: '/images/img20.webp',
        description: 'Professional cleaning buckets with built-in wringer systems for efficient mopping. Heavy-duty plastic construction that withstands commercial use.',
        benefits: 'Built-in wringer means no need to bend and squeeze mops by hand. Easy-pour spout prevents spills.'
      }
    ]
  },
  {
    id: 'pantry-supplies',
    title: 'Pantry & Office Essentials',
    description: 'Stock your office pantry with essentials that keep your team happy and productive',
    products: [
      {
        name: 'Tea & Coffee',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=80',
        description: 'Quality tea bags and instant coffee to keep your team energized throughout the day. Premium brands that taste great and dissolve easily.',
        benefits: 'Regular scheduled deliveries mean you never run out. Bulk packaging reduces costs significantly.',
        popular: true
      },
      {
        name: 'Sugar',
        image: '/images/img21.webp',
        description: 'Food-grade white and brown sugar in bulk quantities. Properly sealed packaging ensures freshness and prevents contamination.',
        benefits: 'Available in 1kg, 5kg, and 25kg packs to match your office size. Competitive wholesale pricing available.'
      },
      {
        name: 'Disposable Cups & Plates',
        image: '/images/img22.webp',
        description: 'Convenient disposable cups, plates, bowls, and cutlery for office pantries and events. Paper and plastic options with eco-friendly alternatives.',
        benefits: 'Perfect for busy offices with no time for dishwashing. Various sizes for coffee, tea, and cold drinks.'
      }
    ]
  },
  {
    id: 'chemicals',
    title: 'Cleaning Chemicals & Solutions',
    description: 'Professional cleaning chemicals with safety certifications for effective and safe cleaning',
    products: [
      {
        name: 'Disinfectants',
        image: '/images/img23.webp',
        description: 'Hospital-grade broad-spectrum disinfectant that kills 99.9% of bacteria, viruses, and fungi. Safe formula approved for use around food areas.',
        benefits: 'Fast-acting formula works in minutes. No harsh chemical smell that bothers staff or customers.'
      },
      {
        name: 'Floor Cleaners',
        image: '/images/img24.webp',
        description: 'Specialized floor cleaning solutions for tiles, marble, granite, and wooden floors. Each formula is designed for specific floor types.',
        benefits: 'Leaves floors sparkling clean without streaks or residue. Non-slip formula keeps floors safe to walk on.'
      },
      {
        name: 'Glass Cleaners',
        image: '/images/img25.webp',
        description: 'Professional glass and mirror cleaner that dries crystal-clear without streaks or smudges. Ammonia-free formula is safe for tinted glass.',
        benefits: 'Quick-drying formula saves time. Anti-static properties repel dust so glass stays cleaner longer.'
      },
      {
        name: 'Toilet Cleaners',
        image: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=800&h=600&fit=crop&q=80',
        description: 'Powerful toilet bowl cleaner that removes stubborn stains, lime scale, and mineral deposits. Thick gel formula clings to surfaces.',
        benefits: 'Industrial-strength formula tackles the toughest stains. Fresh fragrance leaves washrooms smelling clean.'
      }
    ]
  },
  {
    id: 'air-fresheners',
    title: 'Air Care Products',
    description: 'Keep your office smelling fresh all day with automatic or manual air freshener systems',
    products: [
      {
        name: 'Digital Air Freshener',
        image: '/images/img9.webp',
        description: 'Automatic programmable air freshener dispenser that releases fragrance at set intervals. Battery-powered or plug-in options available.',
        benefits: 'Set it and forget it. The unit automatically sprays at intervals you choose. Covers up to 6000 square feet.',
        popular: true
      },
      {
        name: 'Air Freshener Refills',
        image: '/images/img26.webp',
        description: 'Replacement aerosol refill cans for automatic air freshener dispensers. Each can lasts 30-60 days depending on spray frequency settings.',
        benefits: 'Universal fit works with most dispenser brands. Long-lasting formula means fewer changes needed.'
      }
    ]
  }
];

const BENEFITS = [
  {
    icon: MdVerified,
    title: 'Quality Products',
    description: 'Professional-grade items that deliver results'
  },
  {
    icon: MdAttachMoney,
    title: 'Best Prices',
    description: 'Competitive rates with bulk discounts'
  },
  {
    icon: MdLocalShipping,
    title: 'Quick Delivery',
    description: 'Fast delivery within 24-48 hours'
  },
  {
    icon: MdAutorenew,
    title: 'Regular Supply',
    description: 'Scheduled deliveries so you never run out'
  }
];

type Product = {
  name: string;
  image: string;
  description: string;
  benefits: string;
  popular?: boolean;
};

type Benefit = (typeof BENEFITS)[number];

// Memoized Product Card Component
const ProductCard = memo(({ product }: { product: Product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border-2 border-slate-100 hover:border-blue-300 transition-all duration-500 flex flex-col h-full will-change-transform"
    >
      {/* Product Image */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100 flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
          loading="lazy"
          quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Floating Badge */}
        {product.popular && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-blue-900 text-yellow-400 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold shadow-lg">
            Popular Choice
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-xs sm:text-sm md:text-base text-slate-600 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Blue Benefits Box - Always at bottom */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded-r-lg mt-auto">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <span className="font-bold text-blue-900">Why choose this: </span>
            {product.benefits}
          </p>
        </div>

        {/* Animated bottom border */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className={`h-1 bg-gradient-to-r from-blue-600 to-yellow-400 rounded-full transition-all duration-500 ${isHovered ? 'w-full' : 'w-0'}`} />
        </div>
      </div>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';

// Memoized Benefit Item
const BenefitItem = memo(({ benefit }: { benefit: Benefit }) => (
  <div className="flex items-center gap-1.5 sm:gap-2 text-slate-400 text-[10px] sm:text-xs md:text-sm font-medium">
    <benefit.icon className="text-yellow-400 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
    <span className="hidden sm:inline">{benefit.title}</span>
    <span className="sm:hidden">{benefit.title.split(' ')[0]}</span>
  </div>
));

BenefitItem.displayName = 'BenefitItem';

export default function OfficeSuppliesPage() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-yellow-200 selection:text-blue-900 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-10 sm:pt-36 sm:pb-12 md:pt-28 md:pb-16 lg:pt-36 lg:pb-20 bg-slate-900 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-blue-600 rounded-full blur-[80px] sm:blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[250px] sm:w-[300px] md:w-[400px] h-[250px] sm:h-[300px] md:h-[400px] bg-yellow-500 rounded-full blur-[80px] sm:blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block py-1.5 px-3 sm:py-2 sm:px-4 md:px-5 rounded-full bg-slate-800 border border-slate-700 text-yellow-400 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider mb-4 sm:mb-6 md:mb-8">
              Your Trusted Supply Partner in Sri Lanka
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-black text-white mb-3 sm:mb-4 md:mb-6 leading-tight px-2">
              Office Essentials & <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
                Cleaning Supplies
              </span>
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto font-light leading-relaxed px-4">
              Everything your office needs delivered to your door—from toilet tissue and hand wash to pantry essentials and cleaning chemicals. One reliable supplier, zero hassle.
            </p>

            {/* Quick Benefits in Hero */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 pt-3 sm:pt-4 border-t border-slate-800/50">
               {BENEFITS.map((benefit, i) => (
                 <BenefitItem key={i} benefit={benefit} />
               ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      {/* <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
          >
            {BENEFITS.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                variants={fadeUp}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 text-center cursor-pointer"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 mx-auto mb-2 sm:mb-3 md:mb-4 rounded-full bg-blue-900 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-yellow-400" />
                </div>
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-black text-slate-900 mb-1 sm:mb-2">{benefit.title}</h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* PRODUCT CATEGORIES */}
      {PRODUCT_CATEGORIES.map((category, categoryIndex) => (
        <section 
          key={category.id}
          id={category.id}
          className={`py-10 sm:py-12 md:py-16 lg:py-20 ${
            categoryIndex % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-slate-50 to-blue-50'
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center mb-8 sm:mb-10 md:mb-12"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-slate-900 mb-2 sm:mb-3 md:mb-4">
                {category.title}
              </h2>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-slate-600 px-4">{category.description}</p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8"
            >
              {category.products.map((product, productIndex) => (
                <ProductCard key={productIndex} product={product} />
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      {/* CONTACT CTA */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-full bg-yellow-200/20 backdrop-blur-md border-2 border-yellow-200/50 text-yellow-200 text-[10px] sm:text-xs md:text-sm font-bold mb-4 sm:mb-5 md:mb-6">
              <MdInventory className="w-3 h-3 sm:w-4 sm:h-4" />
              Ready to Order?
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-2 sm:mb-3 md:mb-4 px-2">
              Get Your Supplies
              <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 bg-clip-text text-transparent">
                Delivered This Week
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/90 mb-5 sm:mb-6 md:mb-8 max-w-2xl mx-auto px-4 leading-relaxed">
              Contact us for bulk pricing, custom orders, and scheduled delivery. We make office supply management simple and hassle-free.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-yellow-200 to-amber-300 text-blue-900 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base md:text-lg hover:shadow-2xl hover:shadow-yellow-400/20 hover:-translate-y-1 transition-all duration-300 active:scale-95"
              >
                Request Quote
                <MdShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-white/15 backdrop-blur-md border-2 border-yellow-200/60 text-white rounded-lg sm:rounded-xl font-bold text-sm sm:text-base md:text-lg hover:bg-yellow-200/20 transition-all duration-300 active:scale-95"
              >
                View Our Services
              </Link>
            </div>

            {/* Contact Information */}
            <div className="mt-6 sm:mt-8 md:mt-10 pt-5 sm:pt-6 md:pt-8 border-t border-white/20">
              <p className="text-xs sm:text-sm md:text-base text-slate-300">
                Call us: <span className="font-bold text-yellow-400">+94 11 234 5678</span>
                <span className="mx-2 sm:mx-3 md:mx-4 text-slate-600">|</span>
                Email: <span className="font-bold text-yellow-400">info@example.com</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}