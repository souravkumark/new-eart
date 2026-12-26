import { Project, Testimonial, Partner, ServiceItem } from '../types';

export const CONTACT_INFO = {
  email: 'hello@fluxora.studio',
  phoneDisplay: '+91 78468 30969',
  phoneHref: 'tel:+917846830969',
  whatsappBase: 'https://wa.me/917846830969',
  whatsappGreeting: 'https://wa.me/917846830969?text=Hello',
};

export const STUDIO_STATS = {
  projectsDelivered: '230+',
  happyClients: '150+',
  clientSatisfaction: '98%',
  yearsExperience: '12+',
  awardsWon: '35+',
};

export const HERO_AVATARS = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=80&h=80&auto=format&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=80&h=80&auto=format&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=80&h=80&auto=format&fit=crop&crop=faces',
];

export const CREATIVE_DIRECTOR_IMAGE =
  'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop&crop=faces';

export const PARTNERS: Partner[] = [
  { name: 'BookStore', icon: 'book' },
  { name: 'zantic', icon: 'grid' },
  { name: 'Crona', icon: 'circle' },
  { name: 'Mercury', icon: 'infinity' },
  { name: 'Wagmi', icon: 'diamond' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'User research, wireframes, and high-craft product interfaces engineered for clarity and conversion.',
    icon: 'layout',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Fast, accessible, responsive websites built with modern frameworks and clean, maintainable code.',
    icon: 'code',
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Distinctive visual systems, typography, and brand guidelines that stand out across every channel.',
    icon: 'palette',
  },
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    description:
      'Discovery workshops, UX audits, and roadmaps that align design decisions with business growth.',
    icon: 'compass',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'quantum-analytics',
    title: 'Quantum Analytics',
    category: 'Analytics Dashboard',
    filterGroup: 'UI/UX & Web',
    description:
      'A dark-themed high-performance analytics platform with real-time reporting, data visualization rings, and predictive insights.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Quantum Analytics dashboard displaying real-time charts and performance metrics',
    tags: ['UI/UX Design', 'Dashboard', 'Data Vis'],
    stats: '45% efficiency boost',
  },
  {
    id: 'elevate-coaching',
    title: 'Elevate Coaching',
    category: 'Branding & Website',
    filterGroup: 'Brand Identity',
    description:
      'High-energy, athletic branding and digital ecosystem designed for performance coaches and elite training programs.',
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Athlete training inside a dark modern gym for the Elevate Coaching brand launch',
    tags: ['Branding', 'Web Development', 'Design System'],
    stats: '2.4M Active Users',
  },
  {
    id: 'nexus-pay',
    title: 'Nexus Pay',
    category: 'Fintech App Design',
    filterGroup: 'UI/UX & Web',
    description:
      'Next-generation mobile payment interface with biometrics, instant cross-border transfers, and seamless dark-red aesthetics.',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Nexus Pay digital payment interface viewed on mobile and desktop devices',
    tags: ['Mobile App', 'Fintech', 'iOS / Android'],
    stats: '$10M+ Daily Vol',
  },
  {
    id: 'aura-creative',
    title: 'Aura Creative',
    category: 'Agency Identity & Site',
    filterGroup: 'Brand Identity',
    description:
      'Immersive agency portfolio with cinematic lighting, dynamic scroll choreography, and fluid interactive visuals.',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Abstract 3D wave visual direction created for the Aura Creative brand identity',
    tags: ['Creative Direction', 'Brand Identity', 'Motion'],
    stats: 'Site of the Day',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Fluxora® delivered beyond our expectations. Their attention to detail and creativity is unmatched.',
    author: 'David Miller',
    role: 'CEO',
    company: 'Elevate Co.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=96&h=96&auto=format&fit=crop&crop=faces',
  },
  {
    id: '2',
    quote:
      'Professional, responsive, and truly invested in our success. Highly recommended!',
    author: 'Sophia Lee',
    role: 'Product Manager',
    company: 'Nexus Pay',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=96&h=96&auto=format&fit=crop&crop=faces',
  },
  {
    id: '3',
    quote:
      'The team at Fluxora® turned our ideas into a powerful digital experience.',
    author: 'James Carter',
    role: 'Founder',
    company: 'Aura Creative',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=96&h=96&auto=format&fit=crop&crop=faces',
  },
];

export const HAPPY_CLIENT_BRANDS = [
  'zantic',
  'Crona',
  'Wagmi',
  'Mercury',
  'BookStore',
  'Harmony',
];
