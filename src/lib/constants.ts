export const COMPANY_INFO = {
  name: 'Cleaning Services',
  tagline: 'Serious, Absolute, 100% Cleaning',
  description: 'Cleaning Services is a professional cleaning company delivering high-quality catering, office, and event cleaning services across Sri Lanka. We serve corporate offices, business centres, restaurants, colleges, and large-scale events with precision, reliability, and care.',
  email: 'info@example.com',
  phone: '+94 11 234 5678',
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
  { id: 'house-cleaning', title: 'House & Apartment Cleaning' },
  { id: 'luxury-residence', title: 'Luxury Residence Cleaning' },
  { id: 'janitorial', title: 'Office & Commercial Cleaning' },
  { id: 'office-cleaning-maintenance', title: 'Office Cleaning Maintenance' },
  { id: 'garden-maintenance', title: 'Garden & Landscape Care' },
  { id: 'floor-care', title: 'Floor Restoration & Polishing' },
  { id: 'property-management', title: 'Property & Building Management' },
  { id: 'specialized-solutions', title: 'Specialized Solutions' },
] as const;


export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Office Supplies', href: '/office-leads' },
  { label: 'Contact', href: '/contact' }
] as const;