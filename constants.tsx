
import { Service, Project, Testimonial, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Luxury Residential',
    description: 'Bespoke homes crafted with surgical precision and artistic vision.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 's2',
    title: 'Commercial & Corporate',
    description: 'Iconic workspaces that foster innovation and project corporate prestige.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 's3',
    title: 'Architectural Design',
    description: 'Visionary blueprints that challenge conventional structural boundaries.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 's4',
    title: 'Interior Master Planning',
    description: 'Immersive environments where every detail tells a story of luxury.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 's5',
    title: 'High-End Remodeling',
    description: 'Transforming existing spaces into modern marvels of architecture.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
  },
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'The Zenith Villa', category: 'Villas', location: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { id: 'p2', title: 'Skyline Plaza', category: 'Towers', location: 'Singapore', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800' },
  { id: 'p3', title: 'Coastal Retreat', category: 'Residential', location: 'Malibu, CA', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
  { id: 'p4', title: 'Lumina HQ', category: 'Commercial', location: 'London, UK', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
  { id: 'p5', title: 'Ethereal Estate', category: 'Villas', location: 'Tuscany, Italy', image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&q=80&w=800' },
  { id: 'p6', title: 'The Obsidian Tower', category: 'Towers', location: 'New York, NY', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
];

export const STATS: Stat[] = [
  { id: 'st1', label: 'Years of Excellence', value: 25, suffix: '+' },
  { id: 'st2', label: 'Completed Projects', value: 500, suffix: '+' },
  { id: 'st3', label: 'Awards Won', value: 45, suffix: '' },
  { id: 'st4', label: 'Client Satisfaction', value: 100, suffix: '%' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexander Vanderbilt',
    role: 'CEO, Global Holdings',
    content: 'Aurelia didn\'t just build a headquarters; they built a statement of our legacy. Their attention to detail is unparalleled in the industry.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 't2',
    name: 'Elena Rossi',
    role: 'Interior Designer',
    content: 'Working as a partner with Aurelia is a masterclass in collaboration. They understand that luxury is a feeling, not just a price tag.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 't3',
    name: 'Marcus Chen',
    role: 'Private Investor',
    content: 'My residential project was handled with the utmost discretion and professionalism. The result surpassed every expectation I had.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
];
