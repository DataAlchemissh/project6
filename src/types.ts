export interface HeroContent {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

export interface PageSection {
  type: 'intro' | 'services' | 'testimonials' | 'blog_preview' | 'content' | 'contact_form' | 'map' | 'problems' | 'youtube' | 'cta_banner';
  title?: string;
  content?: string;
  items?: any[];
}

export interface PageContent {
  id: string;
  title: string;
  hero: HeroContent;
  sections: PageSection[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  author: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  price: string;
  icon: string;
}

export interface SiteSettings {
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  socialLinks: {
    instagram: string;
    youtube: string;
    facebook: string;
  };
  contactInfo: {
    email: string;
    phone: string;
    address: string;
    whatsapp?: string;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob?: string;
  subject?: string;
  problem?: string;
  message: string;
  timestamp: string;
}
