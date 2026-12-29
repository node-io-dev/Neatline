'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MdPhone,
  MdEmail,
  MdArrowForward,
  MdCheckCircle,
  MdShield,
  MdAccessTime
} from 'react-icons/md';
import { COMPANY_INFO } from '../lib/constants';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-16 sm:py-20 lg:py-24">

      {/* Background Gradient Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-500 to-blue-600 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full blur-3xl opacity-10 pointer-events-none" />

      {/* Diagonal Beams Pattern */}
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px", amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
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

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4"
          >
            Let&apos;s transform your
            <span className="block mt-2 bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 bg-clip-text text-transparent">
              workspace together
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 px-4"
          >
            Join 50+ leading organizations who trust us for professional cleaning excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 px-4"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-auto"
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
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-auto"
            >
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold text-white bg-white/15 backdrop-blur-md border-2 border-yellow-200/60 rounded-xl transition-all duration-300 hover:bg-yellow-200/20 hover:border-yellow-200 shadow-xl"
              >
                <MdPhone className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                Call Now
              </a>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.35 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6 sm:pt-8 border-t-2 border-yellow-200/30 px-4"
          >
            {[
              { icon: MdCheckCircle, text: '24/7 Support' },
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

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-8 text-white/80"
          >
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: '#fef08a' }}
              transition={{ duration: 0.2 }}
            >
              <MdPhone className="w-5 h-5" />
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="hover:text-yellow-200 transition-colors text-sm sm:text-base font-medium"
              >
                {COMPANY_INFO.phone}
              </a>
            </motion.div>

            <div className="hidden sm:block w-px h-6 bg-white/30" />

            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: '#fef08a' }}
              transition={{ duration: 0.2 }}
            >
              <MdEmail className="w-5 h-5" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-yellow-200 transition-colors text-sm sm:text-base font-medium"
              >
                {COMPANY_INFO.email}
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Floating Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 -left-20 w-80 h-80 bg-yellow-400 rounded-full blur-3xl pointer-events-none opacity-20"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl pointer-events-none opacity-20"
      />
    </section>
  );
}