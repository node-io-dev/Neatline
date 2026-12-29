'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { memo } from 'react';
import type { IconType } from 'react-icons';
import {
  MdVerified,
  MdSecurity,
  MdShield,
  MdLock,
  MdPolicy,
  MdCheckCircle,
  MdArrowForward
} from 'react-icons/md';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Memoized Compliance Card
const ComplianceCard = memo(({
  title,
  description,
  icon: Icon
}: {
  title: string;
  description: string;
  icon: IconType;
}) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl border-2 border-blue-100 hover:border-yellow-300 transition-all duration-300 will-change-transform"
  >
    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center text-yellow-400 text-2xl sm:text-3xl mb-4 sm:mb-6 shadow-lg">
      <Icon />
    </div>
    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 sm:mb-4">{title}</h3>
    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
));

ComplianceCard.displayName = 'ComplianceCard';

// Memoized Policy Point
const PolicyPoint = memo(({ text, index }: { text: string; index: number }) => (
  <motion.li
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="flex items-start gap-3 sm:gap-4"
  >
    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-yellow-200 to-amber-300 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
      <MdCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-900" />
    </div>
    <span className="text-sm sm:text-base lg:text-lg text-slate-700 leading-relaxed">{text}</span>
  </motion.li>
));

PolicyPoint.displayName = 'PolicyPoint';

const COMPLIANCE_CERTIFICATIONS = [
  {
    icon: MdVerified,
    title: 'EHS Compliance',
    description: 'Environmental Health & Safety standards ensuring workplace safety and environmental responsibility in all our operations.'
  },
  {
    icon: MdShield,
    title: 'WRAP Certified',
    description: 'Worldwide Responsible Accredited Production certification demonstrating our commitment to ethical manufacturing practices.'
  },
  {
    icon: MdSecurity,
    title: 'CTPAT',
    description: 'Customs Trade Partnership Against Terrorism compliance ensuring secure supply chain operations.'
  },
  {
    icon: MdVerified,
    title: 'ISO 9001',
    description: 'International Organization for Standardization certification for quality management systems.'
  },
  {
    icon: MdShield,
    title: 'OHAS',
    description: 'Occupational Health & Safety Assessment standards protecting employee wellbeing and workplace safety.'
  },
  {
    icon: MdPolicy,
    title: 'GOTS & GRS',
    description: 'Global Organic Textile Standard and Global Recycling Strategy certifications for sustainable practices.'
  }
];

const DATA_MANAGEMENT_POINTS = [
  'Maintaining comprehensive databases for all janitors and supervisors',
  'Secure storage of all personal files for supervisors and janitors',
  'Execution and documentation of EPF (Employees Provident Fund) payments',
  'Proof of EPF payment documentation (C Forms) provided to clients and workers',
  'All personal files of supervisors and janitors maintained at client site',
  'Grievance handling procedures managed by dedicated HR Manager',
  'Welfare assistance provided through our employee welfare society',
  'Regular updates and maintenance of employee records'
];

const INSURANCE_POINTS = [
  'All employees covered with Workmanship Compensation Insurance',
  'Public Liability Insurance to protect client interests',
  'Comprehensive coverage for workplace incidents',
  'Regular insurance policy reviews and updates',
  'Full compliance with Sri Lankan labor insurance requirements'
];

const PRIVACY_COMMITMENTS = [
  'Client information is treated with strict confidentiality',
  'Employee personal data is securely stored and managed',
  'Access to sensitive information is restricted to authorized personnel only',
  'Regular security audits to ensure data protection',
  'Compliance with all applicable data protection regulations',
  'Transparent communication regarding data usage and storage',
  'Right to access and update personal information upon request',
  'Secure disposal of outdated records following retention policies'
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-yellow-200 selection:text-blue-900 overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-16 sm:pb-20 lg:pb-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-yellow-400/20 border-2 border-yellow-400/40 text-yellow-200 text-xs sm:text-sm font-bold uppercase tracking-widest mb-6 sm:mb-8 backdrop-blur-md">
              <MdLock className="w-4 h-4" />
              Your Privacy Matters
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
              Privacy Policy &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300">
                Data Protection
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              We are committed to protecting your privacy and maintaining the highest standards of data security and compliance.
            </p>

            <p className="text-xs sm:text-sm text-slate-400 mt-6 sm:mt-8">
              Last Updated: January 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Compliance & Certifications */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6">
              Industry <span className="text-blue-900">Compliance</span> &
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500"> Certifications</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
              We meet and exceed international standards for quality, safety, and environmental responsibility.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {COMPLIANCE_CERTIFICATIONS.map((cert, index) => (
              <ComplianceCard key={index} {...cert} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Data Management & HR Policies */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 sm:mb-6">
                <MdPolicy className="w-4 h-4" />
                HR Policies & Practices
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6">
                Employee Data <span className="text-blue-900">Management</span>
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Our comprehensive HR policies ensure proper management and protection of all employee information.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-3xl sm:rounded-[3rem] p-8 sm:p-10 lg:p-12 shadow-xl border-2 border-blue-100"
            >
              <ul className="space-y-4 sm:space-y-5">
                {DATA_MANAGEMENT_POINTS.map((point, index) => (
                  <PolicyPoint key={index} text={point} index={index} />
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Insurance Coverage */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-900 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 sm:mb-6">
                <MdShield className="w-4 h-4" />
                Protection & Coverage
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6">
                Insurance <span className="text-blue-900">Coverage</span>
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Comprehensive insurance protection for employees and clients.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl sm:rounded-[3rem] p-8 sm:p-10 lg:p-12 shadow-xl border-2 border-green-100"
            >
              <ul className="space-y-4 sm:space-y-5">
                {INSURANCE_POINTS.map((point, index) => (
                  <PolicyPoint key={index} text={point} index={index} />
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Privacy Commitments */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-900 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 sm:mb-6">
                <MdLock className="w-4 h-4" />
                Our Commitment
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 sm:mb-6">
                Privacy <span className="text-blue-900">Commitments</span>
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Our pledge to protect your information and maintain transparency.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-3xl sm:rounded-[3rem] p-8 sm:p-10 lg:p-12 shadow-xl border-2 border-yellow-100"
            >
              <ul className="space-y-4 sm:space-y-5">
                {PRIVACY_COMMITMENTS.map((point, index) => (
                  <PolicyPoint key={index} text={point} index={index} />
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6">
              Questions About Our
              <span className="block mt-2 bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 bg-clip-text text-transparent">
                Privacy Policy?
              </span>
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 mb-8 sm:mb-12 leading-relaxed">
              We&apos;re here to help. Contact us for any questions or concerns regarding our privacy practices.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 bg-gradient-to-r from-yellow-200 to-amber-300 text-blue-900 rounded-2xl font-bold text-base sm:text-lg hover:shadow-2xl hover:shadow-yellow-400/30 hover:-translate-y-1 transition-all duration-300 active:scale-95"
              >
                Contact Us
                <MdArrowForward className="w-5 h-5" />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 bg-white/15 backdrop-blur-md border-2 border-yellow-200/60 text-white rounded-2xl font-bold text-base sm:text-lg hover:bg-yellow-200/20 transition-all duration-300 active:scale-95"
              >
                Back to Home
              </Link>
            </div>

            <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/20">
              <p className="text-xs sm:text-sm text-slate-400">
                <span className="font-bold text-white">Cleaning Services</span> • Colombo, Sri Lanka
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Email: <span className="text-yellow-400">info@example.com</span> • Phone: <span className="text-yellow-400">+94 11 234 5678</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}