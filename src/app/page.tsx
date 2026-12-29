'use client';

import { useRef, useState, useEffect, memo, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, Variants, useReducedMotion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { 
  MdArrowForward, 
  MdCheck, 
  MdSpeed, 
  MdVerified,
  MdShield,
  MdThumbUp,
  MdAccessTime
} from 'react-icons/md';
import Hero from '../components/Hero';
import ServicesShowcase from '../components/ServicesShowcase';

// ULTRA-OPTIMIZED Animation Variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.35, 
      ease: [0.22, 0.61, 0.36, 1]
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

function MinimalCounter({ end, suffix }: { end: number, suffix: string }) {
  const { count, setIsVisible } = useCountUp(end);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  useEffect(() => {
    if (isInView) setIsVisible(true);
  }, [isInView, setIsVisible]);

  return (
    <span ref={ref} className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-slate-600">
      {count}{suffix}
    </span>
  );
}

// --- Custom Hooks ---
function useCountUp(end: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return { count, setIsVisible };
}

// Client Logos Data
const CLIENT_LOGOS = [
  { name: 'Brand 1', logo: '/logo/brand.png' },
  { name: 'Brand 2', logo: '/logo/brand.png' },
  { name: 'Brand 3', logo: '/logo/brand.png' },
  { name: 'Brand 4', logo: '/logo/brand.png' },
  { name: 'Brand 5', logo: '/logo/brand.png' },
  { name: 'Brand 6', logo: '/logo/brand.png' },
  { name: 'Brand 7', logo: '/logo/brand.png' },
  { name: 'Brand 8', logo: '/logo/brand.png' },
  { name: 'Brand 9', logo: '/logo/brand.png' },
  { name: 'Brand 10', logo: '/logo/brand.png' },
  { name: 'Brand 11', logo: '/logo/brand.png' },
  { name: 'Brand 12', logo: '/logo/brand.png' },
];

// Memoized Logo Card
const LogoCard = memo(({ client }: { client: typeof CLIENT_LOGOS[0] }) => (
  <div className="flex-shrink-0 w-40 sm:w-48 h-20 sm:h-24 bg-white/95 backdrop-blur-md rounded-xl flex items-center justify-center p-4 sm:p-5 hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg">
    <div className="relative w-full h-full">
      <Image
        src={client.logo}
        alt={client.name}
        fill
        className="object-contain"
        sizes="(max-width: 640px) 160px, 192px"
        quality={75}
        loading="lazy"
      />
    </div>
  </div>
));

LogoCard.displayName = 'LogoCard';

// Memoized Feature Card
const FeatureCard = memo(({ 
  number, 
  icon: Icon, 
  title, 
  description, 
  colorClass, 
  bgClass,
  index 
}: {
  number: string;
  icon: IconType;
  title: string;
  description: string;
  colorClass: string;
  bgClass: string;
  index: number;
}) => {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px", amount: 0.2 }}
      transition={{ 
        duration: prefersReducedMotion ? 0 : 0.4, 
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 0.61, 0.36, 1]
      }}
      className={`${bgClass} group relative overflow-hidden rounded-3xl p-10 sm:p-12 min-h-[400px] flex flex-col justify-between shadow-2xl`}
    >
      <div className="absolute top-8 right-8 text-[8rem] sm:text-[10rem] font-black opacity-5 leading-none pointer-events-none">
        {number}
      </div>

      <div className="relative">
        <div className={`w-20 h-20 rounded-2xl ${colorClass} flex items-center justify-center mb-8 shadow-xl`}>
          <Icon className="w-10 h-10" />
        </div>
        
        <h3 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">
          {title}
        </h3>
        
        <p className="text-xl leading-relaxed max-w-lg font-light">
          {description}
        </p>
      </div>
    </motion.div>
  );
});

FeatureCard.displayName = 'FeatureCard';

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  
  // Memoize duplicated arrays
  const logosRow1 = useMemo(() => [...CLIENT_LOGOS, ...CLIENT_LOGOS], []);
  const logosRow2 = useMemo(() => [...CLIENT_LOGOS, ...CLIENT_LOGOS].reverse(), []);

  return (
    <>
      {/* Optimized CSS */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll-right {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          @keyframes scroll-left {
            0% { transform: translate3d(-50%, 0, 0); }
            100% { transform: translate3d(0, 0, 0); }
          }
          .animate-scroll-right {
            animation: scroll-right 40s linear infinite;
            will-change: transform;
          }
          .animate-scroll-left {
            animation: scroll-left 40s linear infinite;
            will-change: transform;
          }
          
          @media (max-width: 768px) {
            .animate-scroll-right { animation-duration: 25s; }
            .animate-scroll-left { animation-duration: 25s; }
          }
          
          @media (prefers-reduced-motion: reduce) {
            .animate-scroll-right,
            .animate-scroll-left {
              animation-duration: 100s;
            }
          }
        `
      }} />

      <Hero />

      {/* TRUST TRANSITION - OPTIMIZED */}
      <section className="relative py-12 sm:py-16 lg:py-24 bg-white overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-gradient-to-b from-sky-50 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
              
              {/* LEFT COLUMN */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px", amount: 0.3 }}
                variants={staggerContainer}
                className="text-center lg:text-left space-y-4 sm:space-y-6"
              >
                <motion.div 
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 text-sky-600 font-bold tracking-wide uppercase text-xs justify-center lg:justify-start"
                >
                  <span className="w-8 h-[2px] bg-sky-500 rounded-full" />
                  The Standard
                </motion.div>

                <motion.h2 
                  variants={fadeUp}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight"
                >
                  More than just <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
                    surface level.
                  </span>
                </motion.h2>

                <motion.p 
                  variants={fadeUp}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
                >
                  We create environments where teams feel <span className="text-slate-900 font-semibold underline decoration-sky-300 decoration-2 underline-offset-4">safe</span> and <span className="text-slate-900 font-semibold underline decoration-sky-300 decoration-2 underline-offset-4">valued</span>. 
                  Where operational excellence meets invisible service.
                </motion.p>
              </motion.div>

              {/* RIGHT COLUMN */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
                className="relative w-full"
              >
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-24 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 lg:pl-12">
                  
                  <div className="group relative flex flex-col items-center justify-center text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <div className="flex items-baseline gap-1 h-12"> 
                        <MinimalCounter end={10} suffix="+" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-blue-600 uppercase tracking-widest mt-2">
                        Years Mastery
                      </h3>
                      <p className="text-xs sm:text-sm text-yellow-500 font-bold">
                        Proven Legacy
                      </p>
                    </div>
                    <div className="block sm:hidden absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-px bg-slate-200" />
                  </div>

                  <div className="group relative flex flex-col items-center justify-center text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <div className="flex items-baseline gap-1 h-12"> 
                        <MinimalCounter end={50} suffix="+" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-blue-600 uppercase tracking-widest mt-2">
                        Active Partners
                      </h3>
                      <p className="text-xs sm:text-sm text-yellow-500 font-bold">
                        Corporate Elite
                      </p>
                    </div>
                    <div className="block sm:hidden absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-px bg-slate-200" />
                  </div>

                  <div className="group relative flex flex-col items-center justify-center text-center">
                    <div className="flex flex-col gap-1 items-center">
                      <div className="flex items-baseline gap-1 h-12"> 
                        <MinimalCounter end={100} suffix="%" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-blue-600 uppercase tracking-widest mt-2">
                        Quality Promise
                      </h3>
                      <p className="text-xs sm:text-sm text-yellow-500 font-bold">
                        Guaranteed
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>
      
      <ServicesShowcase />

      {/* CLIENTS SECTION */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px", amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-200/20 backdrop-blur-sm border border-yellow-200/30 text-yellow-200 text-sm font-bold mb-4">
              <MdShield className="w-4 h-4" />
              Trusted Nationwide
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              Partners in Excellence
            </h2>
            <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto">
              Trusted by Sri Lanka&apos;s leading organizations
            </p>
          </motion.div>
        </div>

        <div className="relative mb-6 sm:mb-8 overflow-hidden">
          <div className="flex gap-8 sm:gap-12 animate-scroll-right py-3 sm:py-4">
            {logosRow1.map((client, i) => (
              <LogoCard key={`row1-${i}`} client={client} />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex gap-8 sm:gap-12 animate-scroll-left py-3 sm:py-4">
            {logosRow2.map((client, i) => (
              <LogoCard key={`row2-${i}`} client={client} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - FIXED SMOOTH ANIMATIONS */}
      <section className="relative py-20 sm:py-32 bg-white overflow-hidden">
        
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] select-none pointer-events-none">
          <div className="text-[20rem] sm:text-[30rem] lg:text-[40rem] font-black text-slate-900 tracking-tighter">
            WHY
          </div>
        </div>

        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-50 to-yellow-50 opacity-40 blur-3xl -translate-y-1/3 translate-x-1/3 rotate-12 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-yellow-50 to-blue-50 opacity-30 blur-3xl translate-y-1/3 -translate-x-1/3 -rotate-12 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* HEADER - SMOOTH FADE IN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px", amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 0.61, 0.36, 1] }}
            className="max-w-7xl mx-auto mb-20 sm:mb-28"
          >
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end">
              
              <div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="inline-block mb-6"
                >
                  <div className="flex items-center gap-3 px-5 py-2 rounded-full border-2 border-blue-900 bg-blue-900 text-white">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                    <span className="text-sm font-bold tracking-wider uppercase">The Difference</span>
                  </div>
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 leading-[0.9] tracking-tight mb-6"
                >
                  Excellence
                  <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900">
                    isn&apos;t optional.
                  </span>
                  <span className="block mt-2 text-yellow-500">
                    It&apos;s standard.
                  </span>
                </motion.h2>
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="lg:pb-4"
              >
                <p className="text-xl sm:text-2xl text-slate-600 leading-relaxed font-light">
                  We don&apos;t just clean spaces. We create environments where{' '}
                  <span className="font-bold text-slate-900 relative inline-block">
                    people thrive
                    <span className="absolute bottom-0 left-0 w-full h-3 bg-yellow-400/30 -z-10" />
                  </span>
                  , businesses flourish, and excellence becomes the norm.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* FEATURES GRID - STAGGERED SMOOTH */}
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
              
              <div className="lg:col-span-7">
                <FeatureCard
                  number="01"
                  icon={MdVerified}
                  title="Certified Excellence"
                  description="Certified processes meet military-grade precision. Every surface, every corner, every detail—handled by professionals who've mastered their craft."
                  colorClass="bg-yellow-400 text-blue-900"
                  bgClass="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white"
                  index={0}
                />
              </div>

              <div className="lg:col-span-5">
                <FeatureCard
                  number="02"
                  icon={MdSpeed}
                  title="Reliable & Fast"
                  description="On-time. Every time. Same quality, same precision, zero compromise. That's not a promise—it's our operating system."
                  colorClass="bg-blue-900 text-yellow-400"
                  bgClass="bg-gradient-to-br from-yellow-400 to-amber-500 text-blue-900"
                  index={1}
                />
              </div>

              <div className="lg:col-span-5">
                <FeatureCard
                  number="03"
                  icon={MdShield}
                  title="Full Transparency"
                  description="Clear pricing. Honest communication. Complete accountability. No hidden fees, no surprises."
                  colorClass="bg-gradient-to-br from-yellow-400 to-amber-500 text-slate-900"
                  bgClass="bg-slate-900 text-white"
                  index={2}
                />
              </div>

              <div className="lg:col-span-7">
                <FeatureCard
                  number="04"
                  icon={MdThumbUp}
                  title="Customer Obsessed"
                  description="Your needs aren't a checkbox. They're our blueprint. We don't adapt—we anticipate. Tailored solutions that exceed expectations before you even set them."
                  colorClass="bg-slate-900 text-yellow-400"
                  bgClass="bg-white border-4 border-slate-900 text-slate-900"
                  index={3}
                />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px", amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 0.61, 0.36, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-yellow-200/20 backdrop-blur-md border-2 border-yellow-200/50 text-yellow-200 text-xs sm:text-sm font-bold mb-6 sm:mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-yellow-200 animate-pulse" />
              Ready to elevate your space?
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4"
            >
              Let&apos;s transform your
              <span className="block mt-2 bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 bg-clip-text text-transparent">
                workspace together
              </span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 px-4"
            >
              Join 50+ leading organizations who trust us for professional cleaning excellence.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 px-4"
            >
              <Link 
                href="/contact" 
                className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold text-blue-900 bg-gradient-to-r from-yellow-200 to-amber-300 rounded-xl overflow-hidden transition-all duration-300 shadow-2xl hover:shadow-yellow-300/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Free Quote
                  <MdArrowForward className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </Link>
              
              <Link 
                href="/services"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold text-white bg-white/15 backdrop-blur-md border-2 border-yellow-200/60 rounded-xl transition-all duration-300 hover:bg-yellow-200/20 hover:border-yellow-200 shadow-xl"
              >
                Our Services
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6 sm:pt-8 border-t-2 border-yellow-200/30 px-4"
            >
              {[
                { icon: MdCheck, text: '24/7 Support' },
                { icon: MdShield, text: 'Quality Guaranteed' },
                { icon: MdAccessTime, text: 'Quick Response' }
              ].map((item) => (
                <div 
                  key={item.text}
                  className="flex items-center gap-2 text-white/90"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-yellow-200/30 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-yellow-200" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}