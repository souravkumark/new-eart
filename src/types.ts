export type ProjectFilter = 'All' | 'UI/UX & Web' | 'Brand Identity';

export interface Project {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  link?: string;
  stats?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'layout' | 'code' | 'palette' | 'compass';
}

export interface Partner {
  name: string;
  icon: string;
}
