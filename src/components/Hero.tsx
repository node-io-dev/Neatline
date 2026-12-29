'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  MdArrowForward, 
  MdStar,
  MdPhone,
  MdEmail
} from 'react-icons/md';
import { FaCheckCircle } from 'react-icons/fa';
import { memo } from 'react';

// Optimized animation variants
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

const springTransition = { 
  type: "spring" as const, 
  stiffness: 100, 
  damping: 15 
};

// Memoized Trust Point Component
const TrustPoint = memo(({ text, delay }: { text: string; delay: number }) => (
  <motion.div 
    className="flex items-center gap-2 bg-yellow-200/20 backdrop-blur-md px-4 py-2.5 rounded-full border-2 border-yellow-200/50 shadow-xl w-full sm:w-auto"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay, ease: [0.25, 0.1, 0.25, 1] }}
    whileHover={{ 
      scale: 1.05, 
      backgroundColor: 'rgba(254, 240, 138, 0.3)',
      borderColor: 'rgba(254, 240, 138, 0.7)',
    }}
  >
    <FaCheckCircle className="text-yellow-200 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 drop-shadow-lg" />
    <span className="text-white font-semibold text-sm sm:text-base">{text}</span>
  </motion.div>
));

TrustPoint.displayName = 'TrustPoint';

// Memoized Star Component
const Star = memo(({ delay }: { delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ 
      duration: 0.3, 
      delay,
      ease: [0.25, 0.1, 0.25, 1]
    }}
    whileHover={{ scale: 1.3, rotate: 360 }}
  >
    <MdStar className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-200 fill-current drop-shadow-xl" />
  </motion.div>
));

Star.displayName = 'Star';

// Memoized Floating Card Component
const FloatingCard = memo(({ 
  value, 
  label, 
  sublabel, 
  delay, 
  position, 
  rotation 
}: { 
  value: string; 
  label: string; 
  sublabel: string; 
  delay: number; 
  position: string;
  rotation: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
    whileHover={{ scale: 1.1, y: -8, rotate: rotation }}
    className={`absolute ${position} bg-white/98 backdrop-blur-xl border-2 border-yellow-300 rounded-2xl p-5 shadow-2xl`}
  >
    <div className="text-4xl font-bold bg-gradient-to-br from-yellow-400 to-amber-500 bg-clip-text text-transparent">
      {value}
    </div>
    <div className="text-gray-900 font-semibold mt-1 text-sm">{label}</div>
    <div className="text-gray-600 text-xs">{sublabel}</div>
  </motion.div>
));

FloatingCard.displayName = 'FloatingCard';

// Memoized Mobile Stat Component
const MobileStat = memo(({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
    whileHover={{ scale: 1.05, y: -4 }}
    className="flex-1 bg-yellow-200/25 backdrop-blur-xl border-2 border-yellow-200/60 rounded-2xl p-3.5 shadow-2xl text-center"
  >
    <div className="text-3xl font-bold bg-gradient-to-r from-yellow-100 to-amber-200 bg-clip-text text-transparent drop-shadow-lg">
      {value}
    </div>
    <div className="text-white font-semibold text-xs mt-0.5">{label}</div>
  </motion.div>
));

MobileStat.displayName = 'MobileStat';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 sm:pt-20 sm:pb-8 lg:pt-20 lg:pb-0">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/professional-cleaning-service2.webp"
          alt="Professional cleaning background"
          fill
          priority
          quality={85}
          className="object-cover brightness-110 contrast-105"
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-blue-800/30 to-blue-900/40" />
      </div>
      
      {/* Simplified Background Orbs - Static for performance */}
      <div className="absolute top-0 -right-32 w-[700px] h-[700px] bg-gradient-to-br from-yellow-200 to-amber-300 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500 to-blue-600 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full blur-3xl opacity-20 pointer-events-none" />

      {/* Simplified Diagonal Beams */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 100px,
            rgba(255, 255, 255, 0.1) 100px,
            rgba(255, 255, 255, 0.1) 200px
          )`,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          
          {/* LEFT COLUMN - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-left space-y-4 sm:space-y-5 lg:space-y-6"
          >
            {/* Main Headline */}
            <div className="space-y-0 sm:space-y-1">
              <h1 className="font-bold text-white leading-[1.15] sm:leading-[1.1] tracking-tight">
                <motion.span 
                  className="block text-white drop-shadow-2xl text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springTransition, delay: 0.1 }}
                >
                  Sri Lanka&apos;s Most
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 bg-clip-text text-transparent mt-0 sm:mt-1 text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springTransition, delay: 0.2 }}
                  style={{
                    filter: 'drop-shadow(0 0 40px rgba(253, 224, 71, 0.5))',
                    paddingBottom: '0.1em',
                  }}
                >
                  Trusted Cleaning
                </motion.span>
                <motion.span 
                  className="block mt-0 sm:mt-1 text-white drop-shadow-2xl text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springTransition, delay: 0.3 }}
                >
                  Experts
                </motion.span>
              </h1>
            </div>

            {/* Subheadline */}
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-sm sm:text-base lg:text-lg xl:text-xl text-white leading-relaxed max-w-xl font-medium"
              style={{
                textShadow: '0 2px 20px rgba(0, 0, 0, 0.3)',
              }}
            >
              Transform your corporate office, commercial space or event venue with precise cleaning that sets the industry standard.
              <span className="text-yellow-200 font-bold"> Professional. Reliable. Exceptional.</span>
            </motion.p>

            {/* Trust Points */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3"
            >
              <TrustPoint text="24/7 Support Available" delay={0.6} />
              <TrustPoint text="Trained Professionals" delay={0.7} />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full sm:w-auto"
              >
                <Link 
                  href="/contact"
                  className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-blue-900 bg-gradient-to-r from-yellow-200 to-amber-300 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl hover:shadow-yellow-300/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Free Quote
                    <MdArrowForward className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full sm:w-auto"
              >
                <Link 
                  href="/services"
                  className="group inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white bg-white/15 backdrop-blur-md border-2 border-yellow-200/60 rounded-2xl transition-all duration-300 hover:bg-yellow-200/20 hover:border-yellow-200 shadow-xl"
                >
                  Our Services
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex items-center gap-3 sm:gap-4 pt-3 sm:pt-4 border-t-2 border-yellow-200/30"
            >
              <div className="flex items-center gap-0.5 sm:gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} delay={1.0 + (i * 0.05)} />
                ))}
              </div>
              <div className="text-white">
                <div className="font-bold text-sm sm:text-base">4.9/5 Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative order-first lg:order-last"
          >
            {/* Desktop Image */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative hidden lg:block max-w-md mx-auto"
            >
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-yellow-200/60 bg-white/10 backdrop-blur-sm">
                <div className="aspect-[3/4] bg-gradient-to-br from-slate-700 via-blue-800 to-blue-900 relative">
                  <Image 
                    src="/images/view-2.webp" 
                    alt="Professional cleaning team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                    priority
                    quality={90}
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
              </div>

              {/* Floating Cards */}
              <FloatingCard 
                value="10+" 
                label="Years" 
                sublabel="Experience" 
                delay={0.6} 
                position="-left-4 top-1/4"
                rotation={3}
              />
              
              <FloatingCard 
                value="100%" 
                label="Satisfied" 
                sublabel="Clients" 
                delay={0.7} 
                position="-right-4 bottom-1/4"
                rotation={-3}
              />

              {/* Decorative Rings - Simplified */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -right-6 w-28 h-28 border-4 border-yellow-300/50 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 w-32 h-32 border-4 border-amber-300/40 rounded-full"
              />
            </motion.div>

            {/* MOBILE IMAGE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative lg:hidden"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-yellow-200/60 bg-white/10 backdrop-blur-sm">
                  <div className="aspect-[3/4] bg-gradient-to-br from-slate-700 via-blue-800 to-blue-900 relative">
                    <Image 
                      src="/images/view-2.webp" 
                      alt="Professional cleaning team"
                      fill
                      sizes="100vw"
                      className="object-cover object-center"
                      priority
                      quality={85}
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
                </div>

                {/* Mobile Stats */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11/12 flex gap-3">
                  <MobileStat value="10+" label="Years Experience" delay={0.5} />
                  <MobileStat value="100%" label="Satisfied" delay={0.6} />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Contact Strip - Desktop Only */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden lg:flex items-center gap-6 bg-white/25 backdrop-blur-xl border-2 border-yellow-200/50 rounded-full px-8 py-3 shadow-2xl"
      >
        <motion.a 
          href="tel:+94112345678"
          className="flex items-center gap-2 text-white transition-all text-sm"
          whileHover={{ scale: 1.05, color: '#fef08a' }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-9 h-9 rounded-full bg-yellow-200/30 backdrop-blur-sm flex items-center justify-center">
            <MdPhone className="w-4 h-4" />
          </div>
          <span className="font-semibold">+94 11 234 5678</span>
        </motion.a>
        <div className="w-px h-5 bg-yellow-200/40" />
        <motion.a 
          href="mailto:info@example.com"
          className="flex items-center gap-2 text-white transition-all text-sm"
          whileHover={{ scale: 1.05, color: '#fef08a' }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-9 h-9 rounded-full bg-yellow-200/30 backdrop-blur-sm flex items-center justify-center">
            <MdEmail className="w-4 h-4" />
          </div>
          <span className="font-semibold">info@example.com</span>
        </motion.a>
      </motion.div>
    </section>
  );
}