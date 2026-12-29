'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdFacebook,
  MdArrowForward,
} from 'react-icons/md';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-900 text-white overflow-hidden">
      
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-black opacity-90" />
      
      {/* Top Accent Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">

          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4">
              <Link href="/" className="inline-block mb-2">
                <Image
                  src="/images/logo-white.png"
                  alt="Logo"
                  width={480}
                  height={120}
                  className="h-9 sm:h-10 w-auto select-none"
                />
              </Link>
              <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
                {COMPANY_INFO.tagline}
              </div>
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Professional cleaning services across Sri Lanka, delivering excellence in every detail.
            </p>

            <motion.a
              href={COMPANY_INFO.socialMedia.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-9 h-9 rounded-full bg-white/10 border border-yellow-400/30 items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group"
              aria-label="Facebook"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <MdFacebook className="w-4 h-4 text-white group-hover:text-slate-900 transition-colors" />
            </motion.a>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 flex items-center gap-2">
              <div className="w-1 h-5 bg-yellow-400 rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-white/60 hover:text-yellow-400 transition-all duration-300 text-sm"
                  >
                    <MdArrowForward className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 flex items-center gap-2">
              <div className="w-1 h-5 bg-yellow-400 rounded-full" />
              Our Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group inline-flex items-center gap-2 text-white/60 hover:text-yellow-400 transition-all duration-300 text-sm"
                  >
                    <MdArrowForward className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-white font-bold text-base sm:text-lg mb-4 flex items-center gap-2">
              <div className="w-1 h-5 bg-yellow-400 rounded-full" />
              Get In Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-400/20 flex items-center justify-center flex-shrink-0">
                  <MdEmail className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-white/50 mb-0.5 uppercase tracking-wide">Email</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white/80 hover:text-yellow-400 transition-colors text-sm break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-400/20 flex items-center justify-center flex-shrink-0">
                  <MdPhone className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-white/50 mb-0.5 uppercase tracking-wide">Phone</div>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-white/80 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-400/20 flex items-center justify-center flex-shrink-0">
                  <MdLocationOn className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-white/50 mb-0.5 uppercase tracking-wide">Coverage</div>
                  <span className="text-white/70 text-sm">
                    {COMPANY_INFO.coverage}
                  </span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* Desktop Layout: 3 columns */}
          <div className="hidden md:grid md:grid-cols-3 md:items-center md:gap-4">
            {/* Left: Copyright */}
            <p className="text-white/50 text-xs sm:text-sm">
              © {currentYear} <span className="font-bold text-white">{COMPANY_INFO.name}</span>. All rights reserved.
            </p>

            {/* Center: Powered by */}
            <div className="text-center">
              <span className="text-white/40 text-xs sm:text-sm">
                Powered by{' '}
                <a
                  href="https://inversify.lk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors"
                >
                  Inversify
                </a>
              </span>
            </div>

            {/* Right: Legal Links */}
            <div className="flex items-center justify-end gap-3 sm:gap-4 text-xs sm:text-sm">
              <Link
                href="/privacy-policy"
                className="text-white/50 hover:text-yellow-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-white/20">|</span>
            </div>
          </div>

          {/* Mobile Layout: Stacked */}
          <div className="flex flex-col md:hidden items-center gap-3 text-center">
            {/* Copyright */}
            <p className="text-white/50 text-xs">
              © {currentYear} <span className="font-bold text-white">{COMPANY_INFO.name}</span>. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-3 text-xs">
              <Link
                href="/privacy-policy"
                className="text-white/50 hover:text-yellow-400 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>

            {/* Powered by */}
            <div>
              <span className="text-white/40 text-xs">
                Powered by{' '}
                <a
                  href="https://inversify.lk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors"
                >
                  Inversify
                </a>
              </span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}