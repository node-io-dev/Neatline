'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MdPhone, 
  MdEmail, 
  MdLocationOn, 
  MdArrowOutward,
  MdWhatsapp,
  MdAccessTime
} from 'react-icons/md';

// --- DATA ---
const CONTACT_DETAILS = {
  hotline: "+94 11 234 5678",
  landline: "+94 11 234 5679",
  email: "info@example.com",
  address: "Colombo, Sri Lanka",
  hours: "Mon-Sat: 08:00 - 18:00"
};

export default function ContactPage() {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");

    const form = e.currentTarget;

    try {
      // Simulate submission network call
      await new Promise((resolve) => setTimeout(resolve, 600));

      // Success UI
      setFormState("success");
      form.reset();

    } catch (err) {
      setFormState("idle");
      console.error("Unexpected error:", err);
    }
  };



  return (
    <div className="bg-slate-50 min-h-screen font-sans selection:bg-yellow-400 selection:text-slate-900">
      
      {/* --- HERO: THE MONOLITH --- */}
      <section className="relative pt-32 pb-32 bg-slate-900 text-white overflow-hidden">
        {/* Architectural Grid Lines Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              Contact Us
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] text-white mb-6">
              GET IN TOUCH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">
                WITH OUR TEAM.
              </span>
            </h1>
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center border-l-4 border-yellow-400 pl-6">
              <p className="text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed">
                Ready to upgrade your cleaning services? Direct access to our team across Sri Lanka — fast response, professional care, and guaranteed quality.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- THE INTERFACE (Grid Layout) --- */}
      <section className="relative -mt-20 pb-24 z-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-6">

            {/* --- LEFT COLUMN: INFO GRID (4 cols) --- */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Card 1: Urgent Comms */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-blue-900 text-white p-8 rounded-3xl relative overflow-hidden group shadow-xl"
              >
                <div className="absolute top-0 right-0 p-6 opacity-40 transition-opacity">
                  <MdPhone className="text-9xl -mr-8 -mt-8 rotate-12" />
                </div>
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-6">Rapid Response</h3>
                
                <div className="space-y-6 relative z-10">
                  <div>
                    <p className="text-xs text-blue-200 mb-1">24/7 HOTLINE</p>
                    <a href={`tel:${CONTACT_DETAILS.hotline}`} className="text-3xl font-black text-white hover:text-yellow-400 transition-colors block">
                      {CONTACT_DETAILS.hotline}
                    </a>
                  </div>
                  <div className="w-full h-px bg-blue-800" />
                  <div>
                    <p className="text-xs text-blue-200 mb-1">HEAD OFFICE</p>
                    <a href={`tel:${CONTACT_DETAILS.landline}`} className="text-xl font-bold text-white hover:text-yellow-400 transition-colors block">
                      {CONTACT_DETAILS.landline}
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Digital Comms */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Digital Channels</h3>
                  <a href={`mailto:${CONTACT_DETAILS.email}`} className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2 mb-4">
                    <MdEmail className="text-slate-400" />
                    {CONTACT_DETAILS.email}
                  </a>
                  <a href="https://wa.me/94112345678" className="text-xl font-bold text-slate-900 hover:text-green-600 transition-colors flex items-center gap-2">
                    <MdWhatsapp className="text-slate-400" />
                    WhatsApp Chat
                  </a>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <MdLocationOn className="text-base text-yellow-500" />
                    <span>Operations HQ</span>
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed pl-5">
                    {CONTACT_DETAILS.address}
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Hours */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-yellow-400 p-8 rounded-3xl shadow-xl flex items-center justify-between text-blue-900"
              >
                <div>
                  <p className="text-sm font-black uppercase tracking-widest opacity-70">Open Hours</p>
                  <p className="text-xl font-bold">{CONTACT_DETAILS.hours}</p>
                </div>
                <MdAccessTime className="text-4xl opacity-80" />
              </motion.div>

            </div>

            {/* --- RIGHT COLUMN: THE WORK ORDER FORM (8 cols) --- */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="h-full flex flex-col">
                {/* Header Strip */}
                <div className="bg-slate-50 px-10 py-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 uppercase">Service Request</h2>
                  </div>
                </div>

                {/* Form Body */}
                <div className="p-10 flex-grow">
                  {formState === 'success' ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                      <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center text-5xl mb-6 shadow-xl">
                        <MdArrowOutward className="rotate-45" />
                      </div>
                      <h3 className="text-4xl font-black text-slate-900 mb-2">Request Logged.</h3>
                      <p className="text-lg text-slate-600 max-w-md">
                        Reference #99281. Our facility manager has been notified and will contact you shortly.
                      </p>
                      <button 
                        onClick={() => setFormState('idle')}
                        className="mt-8 font-bold text-blue-600 hover:underline"
                      >
                        Start New Request
                      </button>
                    </div>
                  ) : (
                <form onSubmit={handleSubmit} method="post" className="space-y-8">
                      
                      {/* Section 1: Contact Details */}
                      <div>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-6">01. Identification</p>
                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="relative group">
                            <input 
                              type="text" 
                              name="name"
                              required 
                              className="peer w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-4 text-slate-900 font-bold outline-none transition-colors rounded-t-lg"
                              placeholder=" "
                            />
                            <label className="absolute left-4 top-4 text-slate-400 text-sm font-bold uppercase tracking-wider transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 peer-valid:-top-2 peer-valid:text-xs peer-valid:text-blue-600 pointer-events-none">
                              Company / Name
                            </label>
                          </div>
                          
                          <div className="relative group">
                            <input 
                              type="email" 
                              name="email"
                              required 
                              className="peer w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-4 text-slate-900 font-bold outline-none transition-colors rounded-t-lg"
                              placeholder=" "
                            />
                            <label className="absolute left-4 top-4 text-slate-400 text-sm font-bold uppercase tracking-wider transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 peer-valid:-top-2 peer-valid:text-xs peer-valid:text-blue-600 pointer-events-none">
                              Email Address
                            </label>
                          </div>

                          <div className="relative group">
                            <input 
                              type="tel" 
                              name="phone"
                              required 
                              className="peer w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-4 text-slate-900 font-bold outline-none transition-colors rounded-t-lg"
                              placeholder=" "
                            />
                            <label className="absolute left-4 top-4 text-slate-400 text-sm font-bold uppercase tracking-wider transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 peer-valid:-top-2 peer-valid:text-xs peer-valid:text-blue-600 pointer-events-none">
                              Phone Direct
                            </label>
                          </div>

                          <div className="relative group">
                            <select 
                              name="service"
                              className="w-full bg-slate-50 border-b-2 border-slate-200 px-4 py-4 text-slate-900 font-bold outline-none transition-colors rounded-t-lg text-sm"
                              defaultValue="Commercial Cleaning"
                            >
                              <option value="Commercial Cleaning">Office & Commercial Cleaning</option>
                              <option value="Residential Cleaning">House & Apartment Cleaning</option>
                              <option value="Garden Maintenance">Garden & Landscape Care</option>
                              <option value="Floor Care">Floor Restoration & Polishing</option>
                              <option value="Specialized Solutions">Specialized Solutions</option>
                            </select>
                            <label className="absolute left-4 -top-2 text-xs text-blue-600 font-bold uppercase tracking-wider pointer-events-none">
                              Service Required
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Specifications */}
                      <div>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-6">02. Specifications</p>
                        <div className="relative">
                          <textarea 
                            rows={4}
                            name="message"
                            className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-6 text-slate-900 font-medium outline-none transition-all placeholder:text-slate-400"
                            placeholder="Describe your facility size, location, and specific requirements..."
                          ></textarea>
                        </div>
                      </div>
<div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-slate-100">
  <p className="text-xs text-slate-400 font-medium hidden sm:block">
    * By submitting you agree to our privacy policy.
  </p>
  <div className="flex flex-col gap-2 w-full sm:w-auto">
    <button 
      type="submit"
      disabled={formState === 'submitting'}
      className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold text-lg uppercase tracking-wide hover:bg-blue-900 transition-colors flex items-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
    >
      {formState === 'submitting' ? (
        <span className="animate-pulse">Processing...</span>
      ) : (
        <>
          Initialize Request <MdArrowOutward />
        </>
      )}
    </button>
  </div>
</div>

                    </form>
                  )}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- MAP STRIP (Full Width) --- */}
      <section className="h-96 w-full bg-slate-200 relative transition-all duration-700">
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.5858601243!2d79.786164!3d6.921837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 pointer-events-none border-t-4 border-yellow-400 shadow-inner" />
      </section>

    </div>
  );
}


