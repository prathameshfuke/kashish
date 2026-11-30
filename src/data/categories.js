import { caseStudies, details } from './portfolio';
import designCover from '../assets/home-carousel/rooh-afza.jpg';

const files = import.meta.glob('../content/*/*.{jpg,jpeg,png,webp,gif,mp4,webm,JPG,JPEG,PNG,MP4}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const titleFrom = (name) => {
  const words = name.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

// Files sharing a name become one item (a video and its cover image).
const byKey = {};
Object.entries(files).forEach(([path, url]) => {
  const [folder, file] = path.split('/').slice(-2);
  const name = file.replace(/\.[^.]+$/, '');
  const key = `${folder}/${name}`;
  byKey[key] ??= { key, folder, name, title: titleFrom(name) };
  byKey[key][/\.(mp4|webm)$/i.test(file) ? 'video' : 'image'] = url;
});
// Entries that only have a link (YouTube/Vimeo) still show up.
Object.keys(details).forEach((key) => {
  const [folder, name] = key.split('/');
  byKey[key] ??= { key, folder, name, title: titleFrom(name) };
});

const itemsIn = (folder) =>
  Object.values(byKey)
    .filter((item) => item.folder === folder)
    .map((item) => ({ ...item, ...details[item.key] }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

export const items = {
  video: itemsIn('video'),
  social: itemsIn('social'),
  thumbnails: itemsIn('thumbnails'),
  ai: itemsIn('ai'),
  strategy: caseStudies.map((study) => ({ ...study, image: byKey[`strategy/${study.image}`]?.image }))
};

export const categoryList = [
  { id: 'design', label: 'Graphic Design', path: '/work', cover: designCover },
  { id: 'video', label: 'Video & Reels', path: '/video', intro: 'Reels, edits and motion. Hover to pause, click to watch.' },
  { id: 'social', label: 'Social Media', path: '/social', intro: 'Posts, carousels and campaign creatives for the feed.' },
  { id: 'ai', label: 'AI Creative', path: '/ai', intro: 'From a rough input to a finished visual. Drag to compare.' },
  { id: 'thumbnails', label: 'Thumbnails', path: '/thumbnails', intro: 'Covers made to be clicked.' },
  { id: 'strategy', label: 'Strategy & Ads', path: '/strategy', intro: 'Goal first, then audience, idea and creative.' }
].map((category) => ({
  ...category,
  cover: category.cover ?? items[category.id]?.find((i) => i.image)?.image
}));

// Empty categories show sample frames on localhost only. The live site hides them.
export const showSamples = import.meta.env.DEV;

export const visibleCategories = categoryList.filter(
  (c) => c.id === 'design' || showSamples || items[c.id].length > 0
);
