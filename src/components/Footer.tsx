'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdFacebook,
} from 'react-icons/md';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <footer className="bg-neutral-900 dark:bg-black text-white transition-colors duration-300">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info */}
          <motion.div {...fadeInUp}>
            <div className="mb-6">
              <div className="text-2xl font-display font-bold text-white mb-2">
                NEATLINE
              </div>
              <div className="text-sm text-primary-400 dark:text-primary-300 font-medium">
                {COMPANY_INFO.tagline}
              </div>
            </div>

            <div className="text-white/70 dark:text-neutral-400 text-sm leading-relaxed mb-6">
              Professional cleaning services across Sri Lanka, delivering excellence in every detail.
            </div>

            <div className="flex space-x-4">
              <a
                href={COMPANY_INFO.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 dark:bg-neutral-800/50 flex items-center justify-center hover:bg-primary-600 dark:hover:bg-primary-500 transition-colors"
                aria-label="Facebook"
              >
                <MdFacebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
            <div className="text-white font-semibold text-lg mb-6">
              Quick Links
            </div>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 dark:text-neutral-400 hover:text-white dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <div className="text-white font-semibold text-lg mb-6">
              Our Services
            </div>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-white/80 dark:text-neutral-400 hover:text-white dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div {...fadeInUp} transition={{ delay: 0.3 }}>
            <div className="text-white font-semibold text-lg mb-6">
              Get In Touch
            </div>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MdEmail className="w-5 h-5 text-primary-400 dark:text-primary-300 flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-white/80 dark:text-neutral-400 hover:text-white dark:hover:text-primary-400 transition-colors text-sm"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>

              <li className="flex items-start space-x-3">
                <MdPhone className="w-5 h-5 text-primary-400 dark:text-primary-300 flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-white/80 dark:text-neutral-400 hover:text-white dark:hover:text-primary-400 transition-colors text-sm"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>

              <li className="flex items-start space-x-3">
                <MdLocationOn className="w-5 h-5 text-primary-400 dark:text-primary-300 flex-shrink-0 mt-0.5" />
                <span className="text-white/70 dark:text-neutral-400 text-sm">
                  {COMPANY_INFO.coverage}
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800 dark:border-neutral-800/50">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/50 dark:text-neutral-500 text-sm text-center md:text-left">
              © {currentYear} {COMPANY_INFO.name}. All rights reserved.
            </p>

            <div className="flex space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-white/60 dark:text-neutral-500 hover:text-white dark:hover:text-primary-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/60 dark:text-neutral-500 hover:text-white dark:hover:text-primary-400 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}