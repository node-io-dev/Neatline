'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  MdBusinessCenter, 
  MdRestaurant, 
  MdEvent, 
  MdGroups, 
  MdCleaningServices, 
  MdHomeRepairService,
  MdArrowForward,
} from 'react-icons/md';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: readonly string[];
  index: number;
}

const iconMap = {
  MdBusinessCenter,
  MdRestaurant,
  MdEvent,
  MdGroups,
  MdCleaningServices,
  MdHomeRepairService,
};

export default function ServiceCard({ 
  id, 
  title, 
  description, 
  icon, 
  features,
  index 
}: ServiceCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || MdCleaningServices;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group h-full"
    >
      <div className="h-full bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-neutral-100 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 card-hover">
        {/* Icon */}
        <div className="mb-6">
          <motion.div 
            className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 flex items-center justify-center shadow-lg transition-colors duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <IconComponent className="w-8 h-8 text-white" />
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-display font-semibold text-neutral-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed transition-colors duration-300">
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, idx) => (
            <motion.li 
              key={idx} 
              className="flex items-center text-sm text-neutral-700 dark:text-neutral-400 transition-colors duration-300"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
            >
              <div className="w-1.5 h-1.5 bg-primary-500 dark:bg-primary-400 rounded-full mr-3 flex-shrink-0 transition-colors duration-300" />
              {feature}
            </motion.li>
          ))}
        </ul>

        {/* Learn More Link */}
        <Link
          href={`/services#${id}`}
          className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-all duration-300 group/link"
        >
          Learn More
          <MdArrowForward className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  );
}