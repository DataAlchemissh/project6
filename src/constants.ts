import { PageContent, Service, BlogPost, SiteSettings } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  theme: {
    primaryColor: '#D4AF37', // Gold
    secondaryColor: '#0A0A0A', // Dark Cosmic
    fontFamily: 'Inter',
  },
  socialLinks: {
    instagram: 'https://instagram.com/dharmastroguru',
    youtube: 'https://youtube.com/dharmastroguru',
    facebook: 'https://facebook.com/dharmastroguru',
  },
  contactInfo: {
    email: 'consult@dharmastroguru.in',
    phone: '+91 98765 43210',
    address: 'New Delhi, India (Global Virtual Support)',
    whatsapp: '919876543210',
  },
};

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'astrology',
    name: 'Vedic Astrology',
    description: 'Expert guidance in Vedic & Bhrigu Nandi Nadi astrology for life transformation.',
    benefits: ['Finance & Career', 'Marriage & Love', 'Foreign Settlement', 'Medical Astrology'],
    price: '₹2100',
    icon: 'Stars',
  },
  {
    id: 'numerology',
    name: 'Numerology',
    description: 'Unlock the power of your numbers with name correction and life path analysis.',
    benefits: ['Name Correction', 'Lucky Number Analysis', 'Business Numerology'],
    price: '₹1500',
    icon: 'Hash',
  },
  {
    id: 'vastu',
    name: 'Vastu Consultation',
    description: 'Harmonize your space with remedies WITHOUT demolition. Energy correction solutions.',
    benefits: ['Home Vastu Audit', 'Office Layout Planning', 'Plot Selection', 'Remedies without Demolition'],
    price: '₹5100',
    icon: 'Home',
  },
  {
    id: 'remedies',
    name: 'Spiritual Remedies',
    description: 'Authentic remedies including Gemstones, Rudraksha, and Tree-based solutions.',
    benefits: ['Gemstone Recommendation', 'Rudraksha Selection', 'Tree-based Remedies'],
    price: 'Varies',
    icon: 'Sparkles',
  },
];

export const INITIAL_PAGES: PageContent[] = [
  {
    id: 'home',
    title: 'Home',
    hero: {
      title: 'Unlock Your Destiny with Ancient Wisdom & Modern Insight',
      subtitle: 'Expert guidance in Astrology, Numerology & Vastu for life transformation by Dharam Singh.',
      backgroundImage: 'https://images.unsplash.com/photo-1532983330958-4b32bc9bb07d?auto=format&fit=crop&q=80&w=1920',
    },
    sections: [
      {
        type: 'intro',
        title: 'Dharam Singh (Dharam Astro Guru)',
        content: 'With over 5+ years of experience, Dharam Singh provides spiritual yet practical guidance in Astrology, Vastu, and Numerology. His approach blends ancient Vedic wisdom with modern practical solutions to help you transform your life.',
      },
      {
        type: 'problems',
        title: 'Problems We Solve',
        items: [
          { title: 'Career Issues', desc: 'Struggling with job stability or growth?' },
          { title: 'Financial Problems', desc: 'Facing constant money blocks or debts?' },
          { title: 'Marriage & Relationships', desc: 'Delays in marriage or relationship conflicts?' },
          { title: 'Foreign Settlement', desc: 'Visa issues or foreign travel delays?' },
          { title: 'Health Concerns', desc: 'Medical astrology for chronic health issues.' },
        ],
      },
      {
        type: 'services',
        title: 'Our Expert Services',
      },
      {
        type: 'youtube',
        title: 'Watch Our Insights',
        content: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
      },
      {
        type: 'testimonials',
        title: 'What Our Clients Say',
        items: [
          { name: 'Rajesh Kumar', text: 'Dharam ji\'s Vastu remedies without demolition worked wonders for my office. Highly recommended!', rating: 5 },
          { name: 'Priya Sharma', text: 'Accurate astrology predictions and very practical remedies. Truly a divine experience.', rating: 5 },
        ],
      },
      {
        type: 'cta_banner',
        title: 'Struggling with Money, Career or Health?',
        content: 'Consult Now & Transform Your Life',
      },
    ],
  },
  {
    id: 'about',
    title: 'About Dharam Singh',
    hero: {
      title: 'Expert Spiritual Guidance',
      subtitle: 'Dharam Singh - Your partner in life transformation through ancient sciences.',
      backgroundImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1920',
    },
    sections: [
      {
        type: 'content',
        title: 'Experience & Philosophy',
        content: 'Dharam Singh has been practicing for over 5 years, helping clients worldwide. His philosophy is rooted in the belief that while destiny is written in the stars, we have the power to navigate it with the right guidance and remedies.',
      },
    ],
  },
  {
    id: 'destinations',
    title: 'Global Presence',
    hero: {
      title: 'Serving Clients Worldwide',
      subtitle: 'Available 10 AM – 7 PM IST. Online + Physical consultations available globally.',
      backgroundImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920',
    },
    sections: [
      {
        type: 'content',
        title: 'International Consultation',
        content: 'We offer seamless virtual consultations via Zoom, WhatsApp, and Skype. Our global trust is built on accurate predictions and effective remedies for clients across India, USA, UK, and beyond.',
      },
    ],
  },
];
