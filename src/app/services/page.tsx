import type { Metadata } from 'next';
import CTASection from '../../components/CTASection';
import { SERVICES } from '../../lib/constants';
import { 
  MdBusinessCenter, 
  MdRestaurant, 
  MdEvent, 
  MdGroups, 
  MdCleaningServices, 
  MdHomeRepairService,
} from 'react-icons/md';

import { IconType } from 'react-icons';

// Icon mapping
const ICONS: Record<string, IconType> = {
  MdBusinessCenter,
  MdRestaurant,
  MdEvent,
  MdGroups,
  MdCleaningServices,
  MdHomeRepairService,
};


export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Comprehensive cleaning services including office cleaning, catering cleaning, event cleaning, and corporate facility management across Sri Lanka.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Enhanced Hero */}
      <section className="pt-32 pb-24 bg-gradient-to-br from-primary-50 via-white to-neutral-50 dark:from-primary-950/20 dark:via-neutral-900 dark:to-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-100 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 animate-pulse"></span>
              What We Offer
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-neutral-900 dark:text-white mb-8 leading-[1.1] transition-colors duration-300">
              Professional Cleaning<br />Services
            </h1>
            <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl transition-colors duration-300">
              Tailored cleaning solutions for every business need. From daily office maintenance to large-scale event cleaning, we deliver excellence with precision and care.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Services Section */}
      <section className="section-spacing bg-white dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Section Label */}
            <div className="flex items-center gap-4 mb-16">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent"></div>
              <span className="text-sm font-medium text-primary-600 dark:text-primary-400 tracking-wider uppercase">Core Services</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent"></div>
            </div>

            {/* Services List - Editorial Style */}
            <div className="space-y-0">
              {SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="group relative border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300 hover:border-primary-300 dark:hover:border-primary-600"
                >
                  {/* Service Row */}
                  <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Index Number */}
                    <div className="lg:col-span-2 flex items-start">
                      <span className="text-6xl sm:text-7xl font-display font-bold text-neutral-200 dark:text-neutral-800 group-hover:text-primary-200 dark:group-hover:text-primary-800 transition-colors duration-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Service Content */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="text-4xl text-primary-600 dark:text-primary-400 mt-1 group-hover:scale-110 transition-transform duration-500">
                          {(() => {
                            const Icon = ICONS[service.icon];
                            return Icon ? <Icon /> : null;
                          })()}
                        </div>

                        <div className="flex-1">
                          <h3 className="text-3xl sm:text-4xl font-display font-semibold text-neutral-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                            {service.title}
                          </h3>
                          <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Service Features */}
                    <div className="lg:col-span-4 space-y-4">
                      <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4">
                        Key Features
                      </p>
                      <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-neutral-700 dark:text-neutral-300 transition-colors duration-300"
                          >
                            <svg
                              className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            <span className="text-base">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Hover Accent Line */}
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 transition-all duration-700 ease-out group-hover:w-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services - Clean List Style */}
      <section className="section-spacing bg-white dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-neutral-900 dark:text-white mb-6 transition-colors duration-300">
                Additional Services
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto transition-colors duration-300">
                Complementary solutions to enhance your facilities
              </p>
            </div>

            {/* Services Split Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
              {/* Tea Services */}
              <div className="group">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40 transition-all duration-500">
                    ☕
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-neutral-900 dark:text-white mb-3 transition-colors duration-300">
                      Tea Services
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      Professional tea and beverage service for offices and events, ensuring your guests are well taken care of with quality service.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Toiletry Supply */}
              <div className="group">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40 transition-all duration-500">
                    🧴
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-neutral-900 dark:text-white mb-3 transition-colors duration-300">
                      Toiletry Supply
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      Complete restroom supplies and management, ensuring your facilities are always stocked with quality products.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* High-Roof Glass Cleaning */}
              <div className="group">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40 transition-all duration-500">
                    🏢
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-neutral-900 dark:text-white mb-3 transition-colors duration-300">
                      High-Roof Glass Cleaning
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      Specialized cleaning for high-rise buildings and difficult-to-reach windows with safety-certified equipment and trained staff.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom Solutions */}
              <div className="group">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40 transition-all duration-500">
                    ⚡
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-neutral-900 dark:text-white mb-3 transition-colors duration-300">
                      Custom Solutions
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors duration-300">
                      Don&apos;t see what you need? We create customized cleaning packages tailored to your specific requirements and schedule.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}