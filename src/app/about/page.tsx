'use client';

import { motion } from 'framer-motion';
import CTASection from '../../components/CTASection';
import { COMPANY_INFO, WHY_CHOOSE_US } from '../../lib/constants';
import { 
  MdStar, 
  MdVerifiedUser, 
  MdAttachMoney, 
  MdHealthAndSafety, 
  MdThumbUp, 
  MdLocationOn,
  MdGroups,
  MdTrendingUp,
  MdEco,
} from 'react-icons/md';

const iconMap = {
  MdStar,
  MdVerifiedUser,
  MdAttachMoney,
  MdHealthAndSafety,
  MdThumbUp,
  MdLocationOn,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-gradient-to-br from-primary-50 via-white to-neutral-50 dark:from-primary-950/20 dark:via-neutral-900 dark:to-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-100 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 transition-colors duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 animate-pulse"></span>
                About Us
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-neutral-900 dark:text-white mb-8 leading-[1.1] transition-colors duration-300">
                Elevating Standards in<br />Professional Cleaning
              </h1>
              <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl transition-colors duration-300">
                Your trusted partner for comprehensive cleaning solutions across Sri Lanka.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Story - Editorial Flow */}
      <section className="section-spacing bg-white dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            {/* Story Spine */}
            <div className="relative">
              {/* Vertical accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary-300 via-primary-500 to-primary-300 dark:from-primary-700 dark:via-primary-500 dark:to-primary-700"></div>
              
              <div className="pl-12 space-y-16">
                {/* Paragraph 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="absolute -left-12 top-0 w-3 h-3 rounded-full bg-primary-600 dark:bg-primary-400 ring-4 ring-white dark:ring-neutral-900"></div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 dark:text-white mb-6 transition-colors duration-300">
                    Who We Are
                  </h2>
                  <p className="text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                    {COMPANY_INFO.description}
                  </p>
                </motion.div>

                {/* Paragraph 2 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-12 top-0 w-3 h-3 rounded-full bg-primary-600 dark:bg-primary-400 ring-4 ring-white dark:ring-neutral-900"></div>
                  <p className="text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                    Operating as Hygiene Services Ltd, we have established ourselves as a premier cleaning service provider in Sri Lanka, known for our unwavering commitment to quality, reliability, and customer satisfaction.
                  </p>
                </motion.div>

                {/* Paragraph 3 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-12 top-0 w-3 h-3 rounded-full bg-primary-600 dark:bg-primary-400 ring-4 ring-white dark:ring-neutral-900"></div>
                  <p className="text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                    Our team of trained professionals brings years of experience to every project, ensuring that each space we clean meets the highest standards of hygiene and presentation. We understand that a clean environment is essential for productivity, health, and making lasting impressions.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values - Inline List */}
      <section className="section-spacing bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300">
                Our Mission & Values
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl transition-colors duration-300">
                The principles that guide every decision and action we take.
              </p>
            </motion.div>

            {/* Values List */}
            <div className="space-y-0">
              {/* Customer First */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group relative py-12 border-b border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-300"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <MdGroups className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      Customer First
                    </h3>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      We put our clients at the heart of everything we do, tailoring our services to meet their unique needs.
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 transition-all duration-700 ease-out group-hover:w-full"></div>
              </motion.div>

              {/* Excellence */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group relative py-12 border-b border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-300"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <MdTrendingUp className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      Excellence
                    </h3>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      We strive for perfection in every task, delivering results that exceed expectations consistently.
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 transition-all duration-700 ease-out group-hover:w-full"></div>
              </motion.div>

              {/* Responsibility */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group relative py-12 border-b border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-300"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <MdEco className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      Responsibility
                    </h3>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      We use eco-friendly products and practices to protect both health and the environment.
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 transition-all duration-700 ease-out group-hover:w-full"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Numbered List */}
      <section className="section-spacing bg-white dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent"></div>
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400 tracking-wider uppercase">The Neatline Advantage</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent"></div>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-neutral-900 dark:text-white mb-6 text-center transition-colors duration-300">
                Why Businesses Choose Us
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-300 text-center max-w-3xl mx-auto transition-colors duration-300">
                Six reasons why leading organizations across Sri Lanka trust us with their facilities.
              </p>
            </motion.div>

            {/* Advantages List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {WHY_CHOOSE_US.map((item, index) => {
                const IconComponent = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="group relative border-b border-neutral-200 dark:border-neutral-800 lg:border-r lg:even:border-r-0 transition-colors duration-300"
                  >
                    <div className="p-8 sm:p-12">
                      <div className="flex items-start gap-6">
                        {/* Index Number */}
                        <div className="flex-shrink-0">
                          <span className="text-5xl font-display font-bold text-neutral-200 dark:text-neutral-800 group-hover:text-primary-200 dark:group-hover:text-primary-800 transition-colors duration-500">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                              <IconComponent className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-display font-semibold text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                            {item.title}
                          </h3>
                          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Hover accent */}
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 transition-all duration-700 ease-out group-hover:w-full"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage - Full Width Statement */}
      <section className="section-spacing bg-gradient-to-br from-primary-50 via-white to-neutral-50 dark:from-primary-950/20 dark:via-neutral-900 dark:to-neutral-900 transition-colors duration-300 relative overflow-hidden">
        {/* Background Icon Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] dark:opacity-[0.02]">
          <MdLocationOn className="w-[40rem] h-[40rem] text-primary-600" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 mb-8 shadow-lg">
                <MdLocationOn className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-neutral-900 dark:text-white mb-6 transition-colors duration-300">
                Island-Wide Service Coverage
              </h2>
              
              <p className="text-xl sm:text-2xl text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed transition-colors duration-300">
                From Colombo to Jaffna, our professional teams are ready to serve your location with the same level of excellence and care.
              </p>
              
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto transition-colors duration-300">
                No matter where your business is located in Sri Lanka, Neatline Cleaning Services brings professional, reliable cleaning solutions to your doorstep.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}