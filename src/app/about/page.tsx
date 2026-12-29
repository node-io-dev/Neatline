'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { memo } from 'react';
import type { IconType } from 'react-icons';
import { 
  MdArrowForward, 
  MdVerified, 
  MdWaterDrop,
  MdSecurity,
  MdTrendingUp
} from 'react-icons/md';

// --- SMOOTH ANIMATION VARIANTS ---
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
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// --- IMAGES ---
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
  origin: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200", 
  commitment: "/images/about-commitment.jpg", 
  team: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1200", 
};

// Memoized Timeline Dot Component
const TimelineDot = memo(({ color }: { color: string }) => (
  <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${color} rounded-full border-4 border-white shadow-lg hidden lg:block z-10`} />
));

TimelineDot.displayName = 'TimelineDot';

// Memoized List Item Component
const CommitmentListItem = memo(({ item, index }: { item: string; index: number }) => (
  <motion.li 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="flex items-start gap-3"
  >
    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
      <MdVerified className="w-3 h-3 sm:w-4 sm:h-4" />
    </div>
    <span className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">{item}</span>
  </motion.li>
));

CommitmentListItem.displayName = 'CommitmentListItem';

// Memoized Trust Card Component
const TrustCard = memo(({ icon: Icon, iconBg, title, description, hasPattern }: {
  icon: IconType;
  iconBg: string;
  title: string;
  description: string;
  hasPattern?: boolean;
}) => (
  <motion.div 
    variants={fadeUp}
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[2.5rem] shadow-lg hover:shadow-2xl border border-slate-100 relative overflow-hidden transition-shadow duration-300 will-change-transform"
  >
    {hasPattern && (
      <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-yellow-400/10 rounded-bl-[100px] -z-0" />
    )}
    <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 ${iconBg} rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-6 sm:mb-8 shadow-lg relative z-10`}>
      <Icon />
    </div>
    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 sm:mb-4 relative z-10">{title}</h3>
    <p className="text-sm sm:text-base text-slate-600 leading-relaxed relative z-10">
      {description}
    </p>
  </motion.div>
));

TrustCard.displayName = 'TrustCard';

const COMMITMENT_ITEMS = [
  "Trained staff who understand proper cleaning protocols",
  "Quality equipment and effective cleaning solutions",
  "Consistent schedules and reliable service delivery",
  "Clear communication and responsive support"
];

const TRUST_CARDS = [
  {
    icon: MdSecurity,
    iconBg: 'bg-blue-900 text-yellow-400 shadow-blue-900/20',
    title: 'Trustworthy',
    description: 'All our staff undergo thorough background verification. We understand you\'re welcoming us into your workspace, and we take that responsibility seriously.',
    hasPattern: false
  },
  {
    icon: MdVerified,
    iconBg: 'bg-yellow-400 text-blue-900 shadow-yellow-400/20',
    title: 'Consistent',
    description: 'No surprises, no excuses. We show up on time, follow our processes, and maintain the same high standards every single visit.',
    hasPattern: true
  },
  {
    icon: MdWaterDrop,
    iconBg: 'bg-green-600 text-white shadow-green-600/20',
    title: 'Quality-Focused',
    description: 'We use effective cleaning products and proper techniques that deliver real results, keeping your space hygienic and welcoming.',
    hasPattern: false
  }
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-yellow-200 selection:text-blue-900 overflow-x-hidden">
      
      {/* --- 1. HERO SECTION --- */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30 sm:opacity-40">
          <Image 
            src={IMAGES.hero} 
            alt="Excellence" 
            fill 
            sizes="100vw"
            className="object-cover"
            priority
            quality={85}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900" />
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-6 sm:mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              Our Story
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 sm:mb-8 leading-[1.15] tracking-tight px-2">
              We Don&apos;t Just Clean. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">
                We Build Trust.
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto px-4">
              In Sri Lanka&apos;s growing business landscape, professionalism matters. 
              We bring <strong className="text-white font-semibold">reliability</strong>, <strong className="text-white font-semibold">quality</strong>, and <strong className="text-white font-semibold">consistency</strong> to every space we serve.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden sm:flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
          <div className="w-px h-12 sm:h-16 bg-gradient-to-b from-yellow-400 to-transparent" />
        </motion.div>
      </section>

      {/* --- 2. THE ORIGIN STORY --- */}
      <section className="relative py-16 sm:py-24 lg:py-32 bg-white">
        {/* Timeline Thread - Desktop Only */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 -translate-x-1/2 hidden lg:block" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Chapter 1: The Beginning */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-24 lg:mb-32 relative">
            {/* Timeline Dot - Desktop Only */}
            <TimelineDot color="bg-yellow-400" />

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7 }}
              className="lg:text-right lg:pr-8 xl:pr-16"
            >
              <span className="text-blue-600 font-bold tracking-widest text-xs sm:text-sm uppercase mb-2 sm:mb-3 block">Where It Started</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight">
                Born From a <br />
                <span className="text-slate-400">Real Need.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 sm:mb-6">
                Finding reliable, professional cleaning services in Colombo was a challenge. Businesses had to choose between inconsistent freelancers or expensive, impersonal corporate options.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We saw an opportunity to fill this gap—to bring <span className="font-bold text-slate-900 underline decoration-yellow-400 decoration-2 underline-offset-2">professionalism, consistency, and care</span> to an industry that desperately needed it.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative lg:pl-8 xl:pl-16"
            >
              <div className="relative aspect-[4/3] rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-slate-50">
                <Image 
                  src={IMAGES.origin} 
                  alt="Our Beginning" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                  loading="lazy"
                  quality={80}
                />
                <div className="absolute inset-0 bg-blue-900/10" />
              </div>
              <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl border border-slate-100 max-w-[250px] sm:max-w-xs hidden md:block">
                <p className="text-sm sm:text-base text-slate-800 font-bold italic">&ldquo;Quality cleaning shouldn&apos;t be a luxury—it should be the standard.&rdquo;</p>
              </div>
            </motion.div>
          </div>

          {/* Chapter 2: Our Commitment */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-24 lg:mb-32 relative">
            {/* Timeline Dot - Desktop Only */}
            <TimelineDot color="bg-blue-600" />

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7 }}
              className="order-2 lg:order-1 relative lg:pr-8 xl:pr-16"
            >
              <div className="relative aspect-[4/3] rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-slate-50">
                <Image 
                  src={IMAGES.commitment} 
                  alt="Our Commitment" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                  loading="lazy"
                  quality={80}
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute top-4 sm:top-8 right-4 sm:right-8 bg-yellow-400 text-blue-900 px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm shadow-lg">
                Professional Standards
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="order-1 lg:order-2 lg:pl-8 xl:pl-16"
            >
              <span className="text-blue-600 font-bold tracking-widest text-xs sm:text-sm uppercase mb-2 sm:mb-3 block">What Sets Us Apart</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight">
                Built on <br />
                <span className="text-blue-600">Excellence.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 sm:mb-8">
                Cleaning is more than just mopping floors—it requires proper methods, attention to detail, and genuine care. We approach every project with professionalism and commitment.
              </p>
              <ul className="space-y-3 sm:space-y-4">
                {COMMITMENT_ITEMS.map((item, i) => (
                  <CommitmentListItem key={i} item={item} index={i} />
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Chapter 3: Our People */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center relative">
            {/* Timeline Dot - Desktop Only */}
            <TimelineDot color="bg-green-500" />

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7 }}
              className="lg:text-right lg:pr-8 xl:pr-16"
            >
              <span className="text-green-600 font-bold tracking-widest text-xs sm:text-sm uppercase mb-2 sm:mb-3 block">People First</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6 leading-tight">
                Respect & <br />
                <span className="text-slate-400">Responsibility.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 sm:mb-6">
                We believe that good service starts with taking care of our team. Every member of our staff is treated with dignity, provided with proper training, and given the tools they need to succeed.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                When our team feels valued and supported, they deliver exceptional service to your business. It&apos;s that simple.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative lg:pl-8 xl:pl-16"
            >
              <div className="relative aspect-[4/3] rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-slate-50">
                <Image 
                  src={IMAGES.team} 
                  alt="Our Team" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                  loading="lazy"
                  quality={80}
                />
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* --- 3. WHY CHOOSE US --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-4 sm:mb-6 px-4">
              Why <span className="text-blue-900 underline decoration-yellow-400 decoration-2 sm:decoration-4 underline-offset-4 sm:underline-offset-8">Businesses Trust Us</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
              We&apos;ve built our reputation on delivering what matters most to businesses in Sri Lanka.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {TRUST_CARDS.map((card, index) => (
              <TrustCard key={index} {...card} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- 4. OUR VISION --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto text-center"
          >
            <MdTrendingUp className="text-yellow-400 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-auto mb-6 sm:mb-8 opacity-80" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 sm:mb-8 leading-tight px-4">
              Growing Together <br />
              <span className="text-blue-300">with Sri Lankan Businesses</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 font-light leading-relaxed mb-8 sm:mb-12 max-w-3xl mx-auto px-4">
              As Sri Lanka&apos;s business sector grows, we&apos;re committed to growing with it—bringing international standards of professionalism to our local market. When you choose us, you&apos;re choosing reliability, quality, and a partner who understands the value of your business.
            </p>
            
            <div className="w-20 sm:w-24 h-1 bg-yellow-400 mx-auto rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block p-3 sm:p-4 rounded-full bg-slate-50 border border-slate-100 mb-6 sm:mb-8">
              <span className="text-slate-500 font-bold tracking-widest uppercase text-xs sm:text-sm">Ready to Experience the Difference?</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight px-4">
              Let&apos;s Talk.
            </h2>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
              See how professional cleaning services can transform your workspace. We&apos;d love to discuss your needs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4">
              <Link 
                href="/contact" 
                className="group w-full sm:w-auto relative inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold text-white bg-blue-900 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-blue-900/50 transition-all duration-300 hover:-translate-y-1 active:scale-95 will-change-transform"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Get in Touch
                  <MdArrowForward className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <Link 
                href="/services" 
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-xl sm:rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 active:scale-95 will-change-transform"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}