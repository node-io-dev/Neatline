'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MdEmail, 
  MdPhone, 
  MdLocationOn,
  MdCheckCircle,
} from 'react-icons/md';
import { COMPANY_INFO } from '../../lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <>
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
                Get In Touch
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-neutral-900 dark:text-white mb-8 leading-[1.1] transition-colors duration-300">
                Let&apos;s Discuss Your<br />Cleaning Needs
              </h1>
              <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl transition-colors duration-300">
                Request a customized quote or schedule a consultation with our team.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white dark:bg-neutral-900 transition-colors duration-300">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5 space-y-12"
              >
                <div>
                  <h2 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-8">
                    Contact Information
                  </h2>

                  <div className="space-y-8">
                    <div className="group">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40">
                          <MdEmail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Email
                        </span>
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-xl sm:text-2xl font-display text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 inline-block group-hover:translate-x-1 transition-transform"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>

                    <div className="h-px bg-neutral-200 dark:bg-neutral-800"></div>

                    <div className="group">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40">
                          <MdPhone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Phone
                        </span>
                      </div>
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        className="text-xl sm:text-2xl font-display text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 inline-block group-hover:translate-x-1 transition-transform"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>

                    <div className="h-px bg-neutral-200 dark:bg-neutral-800"></div>

                    <div className="group">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-950/40 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-200 dark:group-hover:bg-primary-900/40">
                          <MdLocationOn className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Service Area
                        </span>
                      </div>
                      <p className="text-xl sm:text-2xl font-display text-neutral-900 dark:text-white">
                        {COMPANY_INFO.coverage}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800">
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-6">
                    Business Hours
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="text-neutral-600 dark:text-neutral-400">Monday – Friday</span>
                      <span className="text-neutral-900 dark:text-white font-medium">8:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-neutral-600 dark:text-neutral-400">Saturday</span>
                      <span className="text-neutral-900 dark:text-white font-medium">9:00 AM – 4:00 PM</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-neutral-600 dark:text-neutral-400">Sunday</span>
                      <span className="text-neutral-500 dark:text-neutral-500">Closed</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="py-24 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-100 dark:bg-primary-950/40 mb-8">
                      <MdCheckCircle className="w-12 h-12 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 dark:text-white mb-4">
                      Message Received
                    </h3>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="space-y-10">
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          required
                          placeholder="Full Name *"
                          className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                            required
                            placeholder="Email *"
                            className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                          />
                        </div>

                        <div className="relative">
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('phone')}
                            onBlur={() => setFocusedField(null)}
                            required
                            placeholder="Phone *"
                            className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                          />
                        </div>
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('company')}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Company Name"
                          className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                        />
                      </div>

                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('service')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-white dark:bg-neutral-800 text-neutral-400">Select a service *</option>
                          <option value="office-cleaning" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Office Cleaning</option>
                          <option value="catering-cleaning" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Catering Cleaning</option>
                          <option value="event-cleaning" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Event Cleaning</option>
                          <option value="corporate-cleaning" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Corporate & Conference</option>
                          <option value="janitorial-services" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Janitorial Services</option>
                          <option value="specialized-cleaning" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Specialized Cleaning</option>
                          <option value="custom" className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white">Custom Requirements</option>
                        </select>
                        <div className="pointer-events-none absolute right-0 top-4">
                          <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          required
                          rows={4}
                          placeholder="Tell us about your requirements *"
                          className="w-full bg-transparent border-b-2 border-neutral-300 dark:border-neutral-700 focus:border-primary-600 dark:focus:border-primary-400 outline-none py-4 text-lg text-neutral-900 dark:text-white transition-colors duration-300 resize-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                        />
                      </div>
                    </div>

                    <div className="pt-8">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium text-lg transition-all duration-300 hover:gap-4 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        <span className="relative z-10">
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </span>
                        <svg className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                        <div className="absolute inset-0 bg-primary-600 dark:bg-primary-500 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}