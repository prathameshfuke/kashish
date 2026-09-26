// Single source of truth for all project data.
// - homeImage: Consumed by CircularGallery (Home page carousel)
// - circularImage / workImage: Consumed by InfiniteMenu (Work page sphere) — square, pre-cut circular discs
// - image: General fallback
// To swap imagery later, update `homeImage` or `circularImage` per project.

import beautyMagazineImg from '../assets/home-carousel/beauty-magazine.jpg';
import myClosetAppImg from '../assets/home-carousel/my-closet-app.jpg';
import typeZineImg from '../assets/home-carousel/type-zine.jpg';
import imagicaaImg from '../assets/home-carousel/imagicaa-wayfinding.jpg';
import moodBoostingChocolatesImg from '../assets/home-carousel/mood-boosting-chocolates.jpg';
import fastupImg from '../assets/home-carousel/fastup-x-3-idiots.jpg';
import roohAfzaImg from '../assets/home-carousel/rooh-afza.jpg';

import beautyDisc from '../assets/work-discs/beauty-magazine.webp';
import myClosetDisc from '../assets/work-discs/my-closet-app.webp';
import typeZineDisc from '../assets/work-discs/type-zine.webp';
import imagicaaDisc from '../assets/work-discs/imagicaa-wayfinding.webp';
import moodDisc from '../assets/work-discs/mood-boosting-chocolates.webp';
import fastupDisc from '../assets/work-discs/fastup-x-3-idiots.webp';
import roohAfzaDisc from '../assets/work-discs/rooh-afza.webp';
import saarDisc from '../assets/work-discs/saar-brochure.webp';

const projects = [
  {
    id: 'beauty-magazine',
    circularImage: beautyDisc,
    homeImage: beautyMagazineImg,
    title: 'Beauty Magazine',
    category: 'editorial',
    description: 'Editorial spread exploring beauty standards through bold typography and clean layout.',
    image: 'https://picsum.photos/seed/beauty-mag/800/600?grayscale',
    link: 'https://www.behance.net/gallery/248630865/Beauty-Magazine',
    featured: true
  },
  {
    id: 'my-closet-app',
    circularImage: myClosetDisc,
    homeImage: myClosetAppImg,
    title: 'My Closet App',
    category: 'ui-ux',
    description: 'A wardrobe management app with intuitive categorization and outfit planning.',
    image: 'https://picsum.photos/seed/closet-app/800/600?grayscale',
    link: 'https://www.behance.net/gallery/223568317/My-Closet-App-Design',
    featured: true
  },
  {
    id: 'type-zine',
    circularImage: typeZineDisc,
    homeImage: typeZineImg,
    title: 'Type Zine',
    category: 'typography',
    description: 'Experimental type specimen exploring letterform anatomy and rhythm.',
    image: 'https://picsum.photos/seed/type-zine/800/600?grayscale',
    link: 'https://www.behance.net/gallery/218226883/Font-Type-Zine',
    featured: true
  },
  {
    id: 'imagicaa-wayfinding',
    circularImage: imagicaaDisc,
    homeImage: imagicaaImg,
    title: 'Imagicaa Wayfinding',
    category: 'wayfinding',
    description: 'Wayfinding system for a theme park combining clarity with playful visual language.',
    image: 'https://picsum.photos/seed/imagicaa/800/600?grayscale',
    link: '/work?project=imagicaa-wayfinding',
    featured: true
  },
  {
    id: 'mood-boosting-chocolates',
    circularImage: moodDisc,
    title: 'Mood Boosting Chocolates',
    category: 'packaging',
    description: 'Packaging design for a chocolate brand centered on emotional wellness.',
    homeImage: moodBoostingChocolatesImg,
    image: 'https://picsum.photos/seed/choco-mood/800/600?grayscale',
    link: 'https://www.behance.net/gallery/223512699/Mood-Boosting-Chocolates-Packaging-Design',
    featured: true
  },
  {
    id: 'fastup-x-3-idiots',
    circularImage: fastupDisc,
    title: 'FastUP x 3 Idiots',
    category: 'branding',
    description: 'FastUP x 3 Idiots campaign design.',
    homeImage: fastupImg,
    image: fastupImg,
    link: 'https://www.behance.net/gallery/255238545/Fast-UP-X-3-Idiots',
    featured: true
  },
  {
    id: 'rooh-afza',
    circularImage: roohAfzaDisc,
    title: 'Rooh Afza',
    category: 'packaging',
    description: 'Branding and packaging design for Rooh Afza.',
    homeImage: roohAfzaImg,
    image: roohAfzaImg,
    link: 'https://www.behance.net/gallery/255898779/Rooh-Afza-Rebranding',
    featured: true
  },
  {
    id: 'saar-brochure',
    circularImage: saarDisc,
    title: 'Saar Brochure Design',
    category: 'branding',
    description: 'Corporate brochure balancing information density with visual breathing room.',
    image: 'https://picsum.photos/seed/saar-broch/800/600?grayscale',
    link: 'https://www.behance.net/gallery/241963101/Saar-Brochure-Design',
    featured: false
  }
];

// Category definitions for the FlowingMenu filter
export const categories = [
  { id: 'all', label: 'All Work', image: 'https://picsum.photos/seed/all-work/600/400?grayscale' },
  { id: 'branding', label: 'Branding', image: 'https://picsum.photos/seed/cat-brand/600/400?grayscale' },
  { id: 'editorial', label: 'Editorial/Publication', image: 'https://picsum.photos/seed/cat-edit/600/400?grayscale' },
  { id: 'packaging', label: 'Packaging', image: 'https://picsum.photos/seed/cat-pack/600/400?grayscale' },
  { id: 'ui-ux', label: 'UI/UX', image: 'https://picsum.photos/seed/cat-uiux/600/400?grayscale' },
  { id: 'wayfinding', label: 'Wayfinding', image: 'https://picsum.photos/seed/cat-way/600/400?grayscale' },
  { id: 'typography', label: 'Typography', image: 'https://picsum.photos/seed/cat-type/600/400?grayscale' }
];

// Experience entries from the resume, most recent first.
// Read by both the CardSwap stack and the timeline list; `description` is one string per resume bullet.
export const experience = [
  {
    id: 'wise-crow-media',
    company: 'Wise Crow Media',
    role: 'Graphic Design Intern',
    period: 'May 2026 – July 2026',
    description: [
      'Designed diverse creative assets, including game graphics, packaging, brochures, catalogues, emailers, and digital/print marketing materials.',
      'Contributed to AI-driven multimedia projects, including AI video generation, video editing, and visual content development for marketing campaigns.'
    ]
  },
  {
    id: 'wise-elephant',
    company: 'Wise Elephant',
    role: 'Graphic Design Intern',
    period: 'May 2026 – June 2026',
    description: [
      'Designed social media content and digital marketing creatives for multiple clients across diverse industries.',
      'Developed campaign visuals and branded assets aligned with client requirements and brand identities.'
    ]
  },
  {
    id: 'bitflow-nova',
    company: 'BitFlow Nova',
    role: 'Graphic Design (Print Design) Intern',
    period: 'March 2026 – April 2026',
    description: [
      'Designed brochures for healthcare, hospital, and operational systems, ensuring clear communication and brand consistency.',
      "Created professional visiting cards for the founder, aligned with the company's visual identity."
    ]
  },
  {
    id: 'eduvest-connect',
    company: 'Eduvest Connect',
    role: 'Graphic Design Intern',
    period: 'January 2026 – March 2026',
    description: [
      'Designing visual assets and creative content to support educational marketing and brand communication initiatives.',
      'Collaborating with the team to develop consistent branding across digital platforms and promotional materials.'
    ]
  },
  {
    id: 'ingrain-corp',
    company: 'Ingrain Corporation',
    role: 'Graphic Design Freelance',
    period: 'December 2025 – January 2026',
    description: [
      'Created a company catalogue book and corporate profile design ensuring professional layout and readability.',
      "Delivered brand-aligned visuals that elevated the company's professional image for client-facing materials."
    ]
  },
  {
    id: 'avotech-systems',
    company: 'Avotech Systems',
    role: 'SM Design & Manager',
    period: 'August 2025 – September 2025',
    description: [
      'Designed and executed social media content including posts and reels to enhance brand presence and audience engagement.',
      'Managed content calendar and ensured consistent visual identity across all platforms.'
    ]
  },
  {
    id: 'nobrokerage',
    company: 'NoBrokerage.com',
    role: 'UI/UX & Graphic Design Intern',
    period: 'June 2025 – August 2025',
    description: [
      'Designed website and social media content while maintaining consistency in UI/UX principles and brand identity.',
      'Collaborated with the product team to develop user-friendly interfaces and visually appealing digital assets.'
    ]
  },
  {
    id: 'shubham-fashion',
    company: 'Shubham Fashion',
    role: 'Freelance Graphic Design',
    period: 'January 2025 – June 2025',
    description: [
      "Designed store signage and promotional invites aligned with the brand's visual identity.",
      'Created aesthetically consistent marketing materials to enhance in-store promotions.'
    ]
  },
  {
    id: 'iris-media',
    company: 'Iris Media Solutions',
    role: 'Graphic Design Intern',
    period: 'May 2024 – July 2024',
    description: [
      'Designed digital assets and marketing creatives for clients using Adobe Illustrator and Photoshop.',
      'Worked closely with brand strategies to deliver visually consistent and impactful creative outputs.'
    ]
  },
  {
    id: 'd-birds-hostel',
    company: 'D Birds Girls Hostel',
    role: 'Freelance Brand & SM Design',
    period: 'January 2024 – March 2025',
    description: [
      'Managed social media content and engagement to build a consistent and appealing brand presence.',
      'Designed brochures and branding materials to create a cohesive visual identity.'
    ]
  },
  {
    id: 'sangam-india',
    company: 'Sangam India',
    role: 'Ideation & Design Intern',
    period: 'November 2022 – January 2023',
    description: [
      'Created campaign visuals and social media content; supported strategy and execution with the marketing team.',
      'Applied design thinking in digital marketing workflows, strengthening brand communication efforts.'
    ]
  }
];

// Software she knows / has learnt. `id` matches a file in src/assets/tools/<id>.svg.
export const tools = [
  { id: 'photoshop', name: 'Photoshop' },
  { id: 'illustrator', name: 'Illustrator' },
  { id: 'indesign', name: 'InDesign' },
  { id: 'premiere-pro', name: 'Premiere Pro' },
  { id: 'after-effects', name: 'After Effects' },
  { id: 'figma', name: 'Figma' },
  { id: 'canva', name: 'Canva' },
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'claude', name: 'Claude' }
];

// Contact links (from the resume) — one place for nav, contact page and footer.
export const socials = {
  email: 'kashishoswal.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kashishoswal',
  behance: 'https://www.behance.net/kashishoswal1'
};

// Education entries
export const education = [
  {
    id: 'mit-wpu',
    institution: 'MIT World Peace University',
    degree: 'Bachelor of Design (Visual Communication)',
    period: '2023 - 2027',
    location: 'Pune, India'
  },
  {
    id: 'mes-bsm',
    institution: 'MES Bal Shikshan Mandir',
    degree: 'Higher Secondary Education',
    period: 'Completed 2023',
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
