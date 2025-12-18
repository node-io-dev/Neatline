'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MdPhone, MdEmail, MdArrowForward } from 'react-icons/md';
import { COMPANY_INFO } from '../lib/constants';

export default function CTASection() {
  return (
    <section className="section-spacing bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900 text-white relative overflow-hidden transition-colors duration-300">
      {/* Plus Mesh Background Pattern */}
      <div className="absolute inset-0 opacity-[0.08] dark:opacity-[0.05]">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 dark:from-neutral-900/60 via-transparent to-transparent" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 text-white text-sm font-medium mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Ready to get started?
            </motion.div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6 drop-shadow-lg">
              Let us take care of the cleaning,
              <span className="block mt-2">so you can focus on what matters.</span>
            </h2>

            {/* Subheading */}
            <div className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow">
              Get a customized quote for your business. Our team is ready to deliver spotless results.
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/contact" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-primary-700 dark:text-primary-800 bg-white hover:bg-neutral-50 dark:hover:bg-neutral-100 transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  Request a Quote
                  <MdArrowForward className="w-5 h-5" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white border-2 border-white/50 dark:border-white/40 hover:border-white hover:bg-white/15 dark:hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                >
                  <MdPhone className="w-5 h-5" />
                  Call Now
                </a>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
              <motion.div 
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <MdPhone className="w-5 h-5" />
                <a 
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </motion.div>

              <div className="hidden sm:block w-px h-6 bg-white/30" />

              <motion.div 
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <MdEmail className="w-5 h-5" />
                <a 
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-400 dark:bg-primary-600/40 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-500 dark:bg-primary-700/40 rounded-full blur-3xl pointer-events-none"
      />
    </section>
  );
}