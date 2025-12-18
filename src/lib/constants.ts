export const COMPANY_INFO = {
  name: 'NEATLINE CLEANING SERVICES',
  tagline: 'Serious, Absolute, 100% Cleaning',
  description: 'Neatline Cleaning Services is a professional cleaning company delivering high-quality catering, office, and event cleaning services across Sri Lanka. We serve corporate offices, business centres, restaurants, colleges, and large-scale events with precision, reliability, and care.',
  email: 'info@neatline.lk',
  phone: '+94 11 123 4567',
  address: 'Colombo, Sri Lanka',
  coverage: 'Sri Lanka-wide Service Coverage',
  socialMedia: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    instagram: '#',
  },
} as const;

export const SERVICES = [
  {
    id: 'office-cleaning',
    title: 'Office Cleaning',
    description: 'Comprehensive daily cleaning solutions for corporate offices and business centres, ensuring a pristine workspace for your team.',
    icon: 'MdBusinessCenter',
    features: ['Daily maintenance', 'Deep cleaning', 'Waste management', 'Sanitization'],
  },
  {
    id: 'catering-cleaning',
    title: 'Catering Cleaning',
    description: 'Professional kitchen and dining area cleaning for restaurants, cafeterias, and food service establishments.',
    icon: 'MdRestaurant',
    features: ['Kitchen sanitization', 'Equipment cleaning', 'Food safety compliance', 'Grease removal'],
  },
  {
    id: 'event-cleaning',
    title: 'Event Cleaning',
    description: 'Pre and post-event cleaning services for conferences, weddings, exhibitions, and large-scale gatherings.',
    icon: 'MdEvent',
    features: ['Setup preparation', 'Post-event cleanup', 'Waste disposal', 'Venue restoration'],
  },
  {
    id: 'corporate-cleaning',
    title: 'Corporate & Conference',
    description: 'Specialized cleaning for boardrooms, conference halls, and corporate facilities with attention to detail.',
    icon: 'MdGroups',
    features: ['Boardroom cleaning', 'Conference setup', 'Scheduled service', 'Professional staff'],
  },
  {
    id: 'janitorial-services',
    title: 'Janitorial Services',
    description: 'Complete facility maintenance including restroom sanitation, floor care, and building upkeep.',
    icon: 'MdCleaningServices',
    features: ['Floor maintenance', 'Restroom sanitation', 'Window cleaning', 'Waste management'],
  },
  {
    id: 'specialized-cleaning',
    title: 'Specialized Cleaning',
    description: 'High-end cleaning solutions including carpet, sofa, and high-roof glass cleaning services.',
    icon: 'MdHomeRepairService',
    features: ['Carpet cleaning', 'Sofa deep clean', 'High-roof glass', 'Upholstery care'],
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'Customer-Focused Organization',
    description: 'We prioritize your needs and deliver tailored cleaning solutions that exceed expectations.',
    icon: 'MdStar',
  },
  {
    title: 'Reliable & Trained Staff',
    description: 'Our professional team is thoroughly trained, vetted, and committed to excellence in every task.',
    icon: 'MdVerifiedUser',
  },
  {
    title: 'Cost-Effective Solutions',
    description: 'Premium cleaning services at competitive rates, ensuring the best value for your investment.',
    icon: 'MdAttachMoney',
  },
  {
    title: 'Healthy & Clean Environments',
    description: 'We use eco-friendly products and proven methods to create safe, hygienic spaces.',
    icon: 'MdHealthAndSafety',
  },
  {
    title: 'Trusted by Leading Businesses',
    description: 'Serving top companies across Sri Lanka including TATA, WNS, Pearson, and many more.',
    icon: 'MdThumbUp',
  },
  {
    title: 'Island-Wide Service',
    description: 'Comprehensive coverage across Sri Lanka, ready to serve your location with excellence.',
    icon: 'MdLocationOn',
  },
] as const;

export const CLIENTS = [
  'Geometry Global',
  'MAST Global',
  'TATA Communications',
  'George Steuart & Co.',
  'Hellocorp Outsourcing Services',
  'WNS',
  'Pearson',
  'Tech One',
  'Raffles Solutions',
  'Muslim Commercial Bank',
  'Anton',
  'Cinergix',
  'Compassion',
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;