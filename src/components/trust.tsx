// components/TrustStats.tsx - Animated counters with particle effects
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { MdStar, MdVerified, MdGroups, MdSchedule } from 'react-icons/md';

const stats = [
  { 
    id: 1, 
    value: 10, 
    suffix: '+', 
    label: 'Years Excellence', 
    icon: MdStar,
    color: 'from-yellow-400 to-amber-500'
  },
  { 
    id: 2, 
    value: 150, 
    suffix: '+', 
    label: 'Happy Clients', 
    icon: MdVerified,
    color: 'from-blue-400 to-cyan-500'
  },
  { 
    id: 3, 
    value: 50, 
    suffix: '+', 
    label: 'Professional Team', 
    icon: MdGroups,
    color: 'from-emerald-400 to-teal-500'
  },
  { 
    id: 4, 
    value: 24, 
    suffix: '/7', 
    label: 'Support Available', 
    icon: MdSchedule,
    color: 'from-violet-400 to-purple-500'
  },
];

const Counter = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <span ref={ref} className="font-bold">
      {count}{suffix}
    </span>
  );
};

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  duration: 2 + ((i * 17) % 20) / 10,
  delay: ((i * 29) % 20) / 10,
}));

export default function TrustStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {PARTICLES.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="relative group"
              >
                {/* Card background */}
                <div className="absolute inset-0 bg-white rounded-3xl border-2 border-gray-200/50 group-hover:border-gray-300 transition-all duration-500 shadow-lg group-hover:shadow-2xl" />
                
                {/* Animated gradient overlay */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                  }}
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />

                {/* Content */}
                <div className="relative p-8 text-center">
                  {/* Animated icon */}
                  <motion.div
                    className={`mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  {/* Animated counter */}
                  <div className="mb-3">
                    <span className="text-5xl font-bold bg-gradient-to-br from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      <Counter end={stat.value} suffix={stat.suffix} />
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-gray-700 font-semibold text-lg">
                    {stat.label}
                  </p>

                  {/* Decorative dots */}
                  <div className="flex justify-center gap-1 mt-6">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 h-1 rounded-full bg-gray-400"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center mt-16 max-w-3xl mx-auto"
          >
            <p className="text-xl text-gray-700 leading-relaxed">
              Trusted by Sri Lanka&apos;s leading corporations and institutions. 
              Our commitment to excellence has built lasting partnerships and 
              spotless reputations for over a decade.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}