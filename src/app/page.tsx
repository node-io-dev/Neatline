'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, Variants } from 'framer-motion';
import { MdArrowForward, MdCheck, MdAutoAwesome, MdWaterDrop } from 'react-icons/md';
import { COMPANY_INFO, SERVICES, CLIENTS } from '../lib/constants';

// Ultra-Dynamic Animation Variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.7, 
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

export default function HomePage() {
  return (
    <>
      {/* HERO - Ultra Dynamic with Sparkle Effects */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-900 transition-colors duration-300">
        {/* Animated Plus Mesh */}
        <motion.div 
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08]"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
        >
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230051db' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        </motion.div>

        {/* Floating Sparkles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400 dark:bg-primary-500 rounded-full"
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="container-custom relative z-10 py-32">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            {/* Animated Trust Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-950/40 dark:to-primary-950/60 border border-primary-200 dark:border-primary-800 shadow-lg transition-colors duration-300">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <MdAutoAwesome className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm">
                  Trusted by Sri Lanka&apos;s leading organizations
                </span>
              </div>
            </motion.div>

            {/* Main Headline with Shimmer Effect */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-balance relative">
                <motion.span
                  className="inline-block"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Serious. Absolute.
                </motion.span>
                <br />
                <span className="gradient-text relative inline-block leading-[1.15] pb-1">
                  100% Cleaning.
                  <motion.div
                    className="absolute -top-2 -right-2 w-6 h-6"
                    animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <MdAutoAwesome className="w-full h-full text-primary-400 dark:text-primary-300" />
                  </motion.div>
                </span>
              </h1>
            </motion.div>

            {/* Subheadline with Wave Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto leading-relaxed transition-colors duration-300">
                We handle the cleaning with{' '}
                <motion.span 
                  className="text-primary-600 dark:text-primary-400 font-semibold inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  precision
                </motion.span>
                {' '}and{' '}
                <motion.span 
                  className="text-primary-600 dark:text-primary-400 font-semibold inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  care
                </motion.span>
                ,
                <br />
                so you can focus on what truly matters.
              </p>
            </motion.div>

            {/* Animated CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/contact" className="btn-primary group relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    Request a Quote
                    <MdArrowForward className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/services" className="btn-secondary">
                  Explore Services
                </Link>
              </motion.div>
            </motion.div>

            {/* Animated Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-8 text-sm text-neutral-500 dark:text-neutral-400 pt-12 transition-colors duration-300"
            >
              {[
                { icon: MdAutoAwesome, text: 'Island-wide coverage' },
                { icon: MdWaterDrop, text: 'Professional teams' },
                { icon: MdCheck, text: 'Proven excellence' }
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + (i * 0.1) }}
                  whileHover={{ scale: 1.1 }}
                >
                  <item.icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Floating Blue Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary-200 dark:bg-primary-800/40 rounded-full blur-3xl transition-colors duration-300"
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-primary-300 dark:bg-primary-700/40 rounded-full blur-3xl transition-colors duration-300"
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </section>

      {/* TRUST TRANSITION - With Blue Accent Cards */}
      <section className="section-spacing bg-white dark:bg-neutral-900 relative transition-colors duration-300">
        {/* Decorative Blue Wave */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent opacity-50 transition-colors duration-300" />
        
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="space-y-16"
            >
              <motion.div variants={fadeUp} className="space-y-6 text-center">
                <h2 className="text-balance relative inline-block">
                  A clean space isn&apos;t just about appearance.
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                  It&apos;s about creating environments where people feel{' '}
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">safe</span>,{' '}
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">focused</span>, and{' '}
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">valued</span>.
                  <br />
                  Where businesses operate at their best. Where first impressions become lasting relationships.
                </p>
              </motion.div>

              {/* Stats with Blue Glow */}
              <motion.div variants={fadeUp} className="grid md:grid-cols-3 gap-8 pt-8">
                {[
                  { metric: '10+', label: 'Years of trusted service across Sri Lanka', color: 'from-primary-400 to-primary-600' },
                  { metric: '50+', label: 'Organizations choose us for their spaces', color: 'from-primary-500 to-primary-700' },
                  { metric: '100%', label: 'Commitment to excellence, every time', color: 'from-primary-600 to-primary-800' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    variants={scaleIn}
                    whileHover={{ 
                      scale: 1.05,
                      y: -10,
                    }}
                    className="relative group"
                  >
                    <div className="relative p-8 rounded-2xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-950/20 dark:to-neutral-800 border border-primary-200 dark:border-primary-800 shadow-lg hover:shadow-2xl transition-all duration-500">
                      {/* Glow Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `linear-gradient(135deg, rgba(0, 81, 219, 0.1), rgba(26, 109, 255, 0.1))`,
                          filter: 'blur(20px)',
                        }}
                      />
                      
                      <div className="relative text-center space-y-3">
                        <motion.div 
                          className={`text-6xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {stat.metric}
                        </motion.div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed transition-colors duration-300">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES - Ultra Dynamic with Cleaning Animations */}
      <section className="section-spacing bg-white dark:bg-neutral-900 relative overflow-hidden transition-colors duration-300">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl opacity-30 animate-pulse transition-colors duration-300" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-200 dark:bg-primary-800/20 rounded-full blur-3xl opacity-20 animate-pulse transition-colors duration-300" style={{ animationDelay: '1s' }} />

        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-3xl mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-block"
            >
              <span className="trust-badge mb-6 inline-flex items-center gap-2">
                <MdWaterDrop className="w-4 h-4" />
                What we do
              </span>
            </motion.div>
            <h2 className="mb-6 relative inline-block">
              Tailored cleaning solutions for every need.
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 transition-colors duration-300">
              From daily office maintenance to large-scale event preparation, 
              we bring the same level of care and precision to every project.
            </p>
          </motion.div>

          {/* Service Cards with Advanced Animations */}
          <div className="space-y-24">
            {SERVICES.slice(0, 4).map((service, index) => (
              <ServiceRowUltra 
                key={service.id} 
                service={service} 
                index={index}
                reverse={index % 2 !== 0}
              />
            ))}
          </div>

          {/* Additional Services with Hover Effects */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mt-32 grid md:grid-cols-2 gap-8"
          >
            {SERVICES.slice(4).map((service, i) => (
              <motion.div
                key={service.id}
                variants={scaleIn}
                whileHover={{ 
                  y: -12,
                  boxShadow: "0 20px 60px rgba(0, 81, 219, 0.15)"
                }}
                className="service-card p-8 bg-white dark:bg-neutral-800 rounded-2xl border-2 border-primary-100 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 relative group overflow-hidden transition-all duration-500"
              >
                {/* Animated Background Gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent dark:from-primary-950/30 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ scale: 0, originX: 0, originY: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl">{service.title}</h3>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="flex-shrink-0"
                    >
                      <MdAutoAwesome className="w-6 h-6 text-primary-400 dark:text-primary-300" />
                    </motion.div>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-6 transition-colors duration-300">{service.description}</p>
                  <Link 
                    href="/services" 
                    className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:gap-3 transition-all group/link"
                  >
                    Learn more
                    <MdArrowForward className="w-5 h-5 ml-1 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CLIENTS RIBBON - Enhanced with Blue Glow */}
      <section className="section-spacing bg-white dark:bg-neutral-900 overflow-hidden relative transition-colors duration-300">
        
        <div className="container-custom mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="trust-badge mb-6 inline-flex items-center gap-2">
              <MdCheck className="w-4 h-4" />
              Proven trust
            </span>
            <h2 className="mb-4">
              Chosen by Sri Lanka&apos;s leading organizations.
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 transition-colors duration-300">
              From corporate offices to business centers, we&apos;re the trusted partner 
              for companies that demand excellence.
            </p>
          </motion.div>
        </div>

        {/* Enhanced Scrolling Ribbon */}
        <div className="relative">
          <div className="flex gap-12 py-8">
            <div className="flex gap-12 scroll-ribbon">
              {CLIENTS.map((client, i) => (
                <motion.div
                  key={client}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 px-10 py-6 bg-gradient-to-br from-white to-primary-50 dark:from-neutral-800 dark:to-primary-950/20 rounded-xl border-2 border-primary-200 dark:border-neutral-700 
                  flex items-center justify-center min-w-[220px] hover:border-primary-400 dark:hover:border-primary-600 hover:shadow-xl transition-all duration-300 relative group"
                >
                  {/* Glow on Hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-200 to-primary-300 dark:from-primary-800/40 dark:to-primary-700/40 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
                  <span className="text-neutral-700 dark:text-neutral-200 font-semibold whitespace-nowrap relative z-10 transition-colors duration-300">
                    {client}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-12 scroll-ribbon" aria-hidden="true">
              {CLIENTS.map((client) => (
                <motion.div
                  key={`${client}-dup`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 px-10 py-6 bg-gradient-to-br from-white to-primary-50 dark:from-neutral-800 dark:to-primary-950/20 rounded-xl border-2 border-primary-200 dark:border-neutral-700 
                  flex items-center justify-center min-w-[220px] hover:border-primary-400 dark:hover:border-primary-600 hover:shadow-xl transition-all duration-300"
                >
                  <span className="text-neutral-700 dark:text-neutral-200 font-semibold whitespace-nowrap transition-colors duration-300">
                    {client}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY NEATLINE - Dynamic Card Grid */}
      <section className="section-spacing bg-white dark:bg-neutral-900 relative transition-colors duration-300">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={fadeUp} className="text-center mb-20">
              <span className="trust-badge mb-6 inline-flex items-center gap-2">
                <MdAutoAwesome className="w-4 h-4" />
                Why Neatline
              </span>
              <h2 className="mb-6">
                Excellence isn&apos;t accidental.
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto transition-colors duration-300">
                It&apos;s the result of trained teams, proven processes, and an unwavering 
                commitment to doing things right.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-8"
            >
              {[
                {
                  title: 'Customer-first approach',
                  description: 'Every service is tailored to your specific needs. We listen, adapt, and deliver exactly what your space requires.',
                  icon: MdAutoAwesome,
                  color: 'from-primary-400 to-primary-600'
                },
                {
                  title: 'Trained professionals',
                  description: 'Our teams are thoroughly vetted, trained, and committed to upholding the highest standards of service.',
                  icon: MdCheck,
                  color: 'from-primary-500 to-primary-700'
                },
                {
                  title: 'Reliable execution',
                  description: 'Consistency matters. We show up on time, deliver as promised, and maintain the same level of excellence every single time.',
                  icon: MdWaterDrop,
                  color: 'from-primary-400 to-primary-600'
                },
                {
                  title: 'Transparent pricing',
                  description: 'No hidden fees. No surprises. Just honest, competitive rates for premium cleaning services.',
                  icon: MdCheck,
                  color: 'from-primary-500 to-primary-700'
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ 
                    scale: 1.03,
                    boxShadow: "0 20px 60px rgba(0, 81, 219, 0.2)"
                  }}
                  className="relative group p-8 rounded-2xl bg-gradient-to-br from-white to-primary-50 dark:from-neutral-800 dark:to-primary-950/20 border-2 border-primary-200 dark:border-neutral-700 hover:border-primary-400 dark:hover:border-primary-600 transition-all duration-500"
                >
                  
                  <div className="relative flex items-start gap-4">
                    <motion.div 
                      className={`mt-1 flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl mb-3 bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent transition-all duration-300">
                        {item.title}
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed transition-colors duration-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA - Ultra Stunning */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900 transition-colors duration-300" style={{ paddingTop: 'clamp(8rem, 18vw, 14rem)', paddingBottom: 'clamp(8rem, 18vw, 14rem)' }}>
        {/* Dynamic Plus Mesh */}
        <motion.div 
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.10]"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
        >
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        </motion.div>

        {/* Luminous Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-800/40 dark:from-neutral-900/60 via-transparent to-transparent transition-colors duration-300" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-400/30 dark:from-primary-800/20 via-transparent to-primary-700/30 dark:to-neutral-900/30 transition-colors duration-300" />

        {/* Multiple Floating Orbs */}
        {[
          { size: 600, pos: { top: '10%', left: '10%' }, delay: 0, duration: 12 },
          { size: 700, pos: { bottom: '15%', right: '10%' }, delay: 2, duration: 15 },
          { size: 500, pos: { top: '50%', right: '30%' }, delay: 4, duration: 18 },
          { size: 550, pos: { bottom: '40%', left: '25%' }, delay: 1, duration: 14 },
        ].map((orb, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, 40, -30, 0],
              y: [0, -50, 30, 0],
              scale: [1, 1.2, 1.1, 1],
              opacity: [0.15, 0.3, 0.2, 0.15],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: orb.delay,
            }}
            className="absolute rounded-full blur-3xl pointer-events-none bg-white/40 dark:bg-primary-400/20 transition-colors duration-300"
            style={{
              width: orb.size,
              height: orb.size,
              ...orb.pos
            }}
          />
        ))}

        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Glowing Badge with Pulse */}
            <motion.div
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/25 dark:bg-white/10 backdrop-blur-md border border-white/40 dark:border-white/20 text-white text-sm font-semibold mb-10 shadow-2xl transition-all duration-300"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.5, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-3 h-3 rounded-full bg-white"
              />
              <span>Ready to transform your space?</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2 
              variants={fadeUp}
              className="text-white text-balance mb-8 drop-shadow-2xl"
            >
              Let us handle the details.
            </motion.h2>
            
            {/* Subheadline */}
            <motion.p 
              variants={fadeUp}
              className="text-xl md:text-2xl text-white/95 leading-relaxed max-w-2xl mx-auto mb-14 drop-shadow-lg"
            >
              Focus on growing your business while we maintain the clean, 
              professional environment you deserve.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14"
            >
              <motion.div
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/contact" 
                  className="group inline-flex items-center gap-3 px-12 py-6 rounded-full font-bold text-primary-600 dark:text-primary-700 bg-white hover:bg-primary-50 dark:hover:bg-neutral-100 transition-all duration-500 shadow-[0_20px_60px_rgba(255,255,255,0.3)] hover:shadow-[0_30px_80px_rgba(255,255,255,0.5)] relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary-50 to-white dark:from-neutral-50 dark:to-white"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    Get Started Today
                    <MdArrowForward className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-300" />
                  </span>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/about"
                  className="inline-flex items-center gap-3 px-12 py-6 rounded-full font-bold text-white border-3 border-white/50 dark:border-white/30 hover:border-white hover:bg-white/15 dark:hover:bg-white/10 backdrop-blur-md transition-all duration-500 hover:shadow-xl"
                >
                  Learn About Us
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-10 text-white/90"
            >
              {[
                { icon: MdCheck, text: 'No commitment required' },
                { icon: MdAutoAwesome, text: 'Quick response time' },
                { icon: MdWaterDrop, text: 'Transparent pricing' }
              ].map((item, i) => (
                <motion.div 
                  key={item.text}
                  className="flex items-center gap-3 group"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + (i * 0.1) }}
                >
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-white/25 dark:bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/40 dark:group-hover:bg-white/25 transition-all duration-300 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <span className="text-sm font-semibold">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Wave Accent */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-900/60 dark:from-neutral-950/80 to-transparent transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </section>
    </>
  );
}

// Ultra-Enhanced Service Row Component
interface ServiceRowProps {
  service: {
    id: string;
    title: string;
    description: string;
    features: readonly string[];
  };
  index: number;
  reverse: boolean;
}

function ServiceRowUltra({ service, index, reverse }: ServiceRowProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}
    >
      {/* Visual Side with Advanced Animations */}
      <motion.div 
        className="flex-1 w-full"
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="aspect-[4/3] bg-gradient-to-br from-primary-50 via-primary-100 to-primary-200 dark:from-primary-950/30 dark:via-primary-900/40 dark:to-primary-800/50 rounded-3xl 
        flex items-center justify-center border-2 border-primary-300 dark:border-primary-700 overflow-hidden relative group shadow-xl hover:shadow-2xl transition-all duration-500">
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-400 dark:from-primary-800/60 dark:to-primary-600/60 opacity-0 group-hover:opacity-50 transition-opacity duration-500"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1.5 }}
            transition={{ duration: 0.8 }}
          />
          
          {/* Number with Glow */}
          <motion.div
            className="relative text-9xl font-bold text-primary-600/20 dark:text-primary-400/20 group-hover:text-primary-600/30 dark:group-hover:text-primary-400/30 transition-colors duration-500"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.8 }}
          >
            {index + 1}
          </motion.div>

          {/* Floating Sparkles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${20 + (i * 15)}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Content Side */}
      <motion.div 
        className="flex-1 space-y-6"
        variants={reverse ? slideInRight : slideInLeft}
      >
        <div>
          <motion.h3 
            className="text-4xl mb-4 bg-gradient-to-r from-neutral-900 to-primary-600 dark:from-white dark:to-primary-400 bg-clip-text text-transparent transition-all duration-300"
            whileHover={{ scale: 1.02 }}
          >
            {service.title}
          </motion.h3>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
            {service.description}
          </p>
        </div>

        <ul className="space-y-4">
          {service.features.slice(0, 3).map((feature, i) => (
            <motion.li 
              key={feature}
              initial={{ opacity: 0, x: reverse ? 20 : -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: reverse ? 20 : -20 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 transition-colors duration-300"
              whileHover={{ x: 8 }}
            >
              <motion.div 
                className="w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400 flex-shrink-0 transition-colors duration-300"
                whileHover={{ scale: 2 }}
              />
              {feature}
            </motion.li>
          ))}
        </ul>

        <motion.div
          whileHover={{ x: 8 }}
        >
          <Link 
            href="/services" 
            className="inline-flex items-center text-primary-600 dark:text-primary-400 font-bold hover:gap-3 transition-all group/link text-lg"
          >
            Explore {service.title}
            <MdArrowForward className="w-5 h-5 ml-2 group-hover/link:translate-x-3 transition-transform duration-300" />
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}