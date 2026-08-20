// Single source of truth for all project data.
// Both CircularGallery (Home hero) and InfiniteMenu (Work page) consume this.
// To swap imagery later, update only the `image` field per project.

const projects = [
  {
    id: 'beauty-magazine',
    title: 'Beauty Magazine',
    category: 'editorial',
    description: 'Editorial spread exploring beauty standards through bold typography and clean layout.',
    image: 'https://picsum.photos/seed/beauty-mag/800/600?grayscale',
    link: '/work?project=beauty-magazine',
    featured: true
  },
  {
    id: 'my-closet-app',
    title: 'My Closet App',
    category: 'ui-ux',
    description: 'A wardrobe management app with intuitive categorization and outfit planning.',
    image: 'https://picsum.photos/seed/closet-app/800/600?grayscale',
    link: '/work?project=my-closet-app',
    featured: true
  },
  {
    id: 'type-zine',
    title: 'Type Zine',
    category: 'typography',
    description: 'Experimental type specimen exploring letterform anatomy and rhythm.',
    image: 'https://picsum.photos/seed/type-zine/800/600?grayscale',
    link: '/work?project=type-zine',
    featured: true
  },
  {
    id: 'imagicaa-wayfinding',
    title: 'Imagicaa Wayfinding',
    category: 'branding',
    description: 'Wayfinding system for a theme park combining clarity with playful visual language.',
    image: 'https://picsum.photos/seed/imagicaa/800/600?grayscale',
    link: '/work?project=imagicaa-wayfinding',
    featured: true
  },
  {
    id: 'mood-boosting-chocolates',
    title: 'Mood Boosting Chocolates',
    category: 'packaging',
    description: 'Packaging design for a chocolate brand centered on emotional wellness.',
    image: 'https://picsum.photos/seed/choco-mood/800/600?grayscale',
    link: '/work?project=mood-boosting-chocolates',
    featured: true
  },
  {
    id: 'little-book-of-peace',
    title: 'The Little Book of Peace',
    category: 'editorial',
    description: 'Illustrated book design with meditative pacing and hand-drawn elements.',
    image: 'https://picsum.photos/seed/book-peace/800/600?grayscale',
    link: '/work?project=little-book-of-peace',
    featured: false
  },
  {
    id: 'saar-brochure',
    title: 'Saar Brochure Design',
    category: 'branding',
    description: 'Corporate brochure balancing information density with visual breathing room.',
    image: 'https://picsum.photos/seed/saar-broch/800/600?grayscale',
    link: '/work?project=saar-brochure',
    featured: false
  },
  {
    id: 'website-design',
    title: 'Website Design',
    category: 'ui-ux',
    description: 'Responsive website concept with focused content hierarchy and smooth interactions.',
    image: 'https://picsum.photos/seed/web-design/800/600?grayscale',
    link: '/work?project=website-design',
    featured: false
  },
  {
    id: 'photo-series-01',
    title: 'Urban Textures',
    category: 'photography',
    description: 'Photo series documenting material textures and decay in urban environments.',
    image: 'https://picsum.photos/seed/urban-tex/800/600?grayscale',
    link: '/work?project=photo-series-01',
    featured: false
  },
  {
    id: 'packaging-concept',
    title: 'Artisan Tea Packaging',
    category: 'packaging',
    description: 'Packaging concept for a specialty tea brand with minimal, tactile finishes.',
    image: 'https://picsum.photos/seed/tea-pack/800/600?grayscale',
    link: '/work?project=packaging-concept',
    featured: false
  }
];

// Category definitions for the FlowingMenu filter
export const categories = [
  { id: 'all', label: 'All Work', image: 'https://picsum.photos/seed/all-work/600/400?grayscale' },
  { id: 'branding', label: 'Branding', image: 'https://picsum.photos/seed/cat-brand/600/400?grayscale' },
  { id: 'editorial', label: 'Editorial', image: 'https://picsum.photos/seed/cat-edit/600/400?grayscale' },
  { id: 'packaging', label: 'Packaging', image: 'https://picsum.photos/seed/cat-pack/600/400?grayscale' },
  { id: 'ui-ux', label: 'UI/UX', image: 'https://picsum.photos/seed/cat-uiux/600/400?grayscale' },
  { id: 'typography', label: 'Typography', image: 'https://picsum.photos/seed/cat-type/600/400?grayscale' },
  { id: 'photography', label: 'Photography', image: 'https://picsum.photos/seed/cat-photo/600/400?grayscale' }
];

// Experience entries from the resume
export const experience = [
  {
    id: 'bitflow-nova',
    company: 'BitFlow Nova',
    role: 'Graphic Design Intern',
    period: 'Jan 2024 - Present',
    description: 'Visual identity systems, social media design, and brand collateral for tech clients.'
  },
  {
    id: 'eduvest-connect',
    company: 'Eduvest Connect',
    role: 'Graphic Design Intern',
    period: '2023',
    description: 'Educational content design, infographics, and presentation templates.'
  },
  {
    id: 'ingrain-corp',
    company: 'Ingrain Corporation',
    role: 'Graphic Design Intern',
    period: '2023',
    description: 'Corporate branding, packaging design explorations, and marketing materials.'
  },
  {
    id: 'avotech-systems',
    company: 'Avotech Systems',
    role: 'Graphic Design Intern',
    period: '2022',
    description: 'UI mockups, icon design, and digital asset creation for SaaS products.'
  },
  {
    id: 'nobrokerage',
    company: 'NoBrokerage.com',
    role: 'Graphic Design Intern',
    period: '2022',
    description: 'Real estate marketing collateral, social media creatives, and campaign graphics.'
  }
];

// Education entries
export const education = [
  {
    id: 'mit-wpu',
    institution: 'MIT World Peace University',
    degree: 'Bachelor of Design (Visual Communication)',
    period: '2021 - 2025',
    location: 'Pune, India'
  },
  {
    id: 'mes-bsm',
    institution: 'MES Bal Shikshan Mandir',
    degree: 'Higher Secondary Education',
    period: 'Completed 2021',
    location: 'Pune, India'
  }
];

// Helper: get featured projects for CircularGallery
export const getFeaturedProjects = () => projects.filter(p => p.featured);

// Helper: filter projects by category
export const getProjectsByCategory = (categoryId) => {
  if (categoryId === 'all') return projects;
  return projects.filter(p => p.category === categoryId);
};

export default projects;
