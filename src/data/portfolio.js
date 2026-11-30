// Everything about the new category pages is edited here.
// Files dropped into src/content/<category>/ show up automatically (see src/content/README.md).

// Optional extra details, keyed by "folder/file-name" (no extension). Example:
//
//   'video/chai-launch-reel': {
//     title: 'Chai Launch Reel',
//     note: 'Edit, captions and sound design.',
//     tools: 'Premiere Pro',
//     result: '12k views in a week',
//     concept: true,                          // shows a "Concept project" label
//     link: 'https://youtu.be/VIDEO_ID'       // YouTube or Vimeo; also works without a file
//   },
export const details = {};

// Strategy and ads case studies. Only add real results. Example:
//
//   {
//     title: 'Hostel admissions campaign',
//     concept: false,
//     image: 'hostel-creative',               // a file name in src/content/strategy/
//     goal: '...', audience: '...', idea: '...', creatives: '...', budget: '...', result: '...'
//   },
export const caseStudies = [];

// Services. Fill `price` (for example '₹3,000') and `timeline` (for example '3–5 days').
// While `price` is empty the page says "Price on request".
export const services = [
  { id: 'design', name: 'Branding and graphic design', includes: 'Logo, identity, packaging, brochures and print.', price: '', timeline: '' },
  { id: 'social', name: 'Social media management', includes: 'Content calendar, post design and publishing.', price: '', timeline: '' },
  { id: 'video', name: 'Reel and video editing', includes: 'Cuts, captions, motion graphics and sound.', price: '', timeline: '' },
  { id: 'ai', name: 'AI creative', includes: 'AI product shoots, AI video and campaign visuals.', price: '', timeline: '' },
  { id: 'thumbnails', name: 'Thumbnail design', includes: 'Thumbnails for YouTube and video covers.', price: '', timeline: '' },
  { id: 'strategy', name: 'Brand strategy and Meta ads', includes: 'Positioning, campaign planning and ad creatives.', price: '', timeline: '' }
];

// Put the file in public/ and set e.g. '/resume.pdf' to show a download button.
export const resumeUrl = '';
