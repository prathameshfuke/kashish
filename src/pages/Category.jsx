import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/footer/Footer';
import ReelWall from '../components/showcase/ReelWall';
import DriftRows from '../components/showcase/DriftRows';
import Compare from '../components/showcase/Compare';
import CaseStack from '../components/showcase/CaseStack';
import CategoryMenu from '../components/showcase/CategoryMenu';
import { Lightbox, Tile } from '../components/showcase/Media';
import { samples } from '../components/showcase/samples';
import { categoryList, items, showSamples } from '../data/categories';
import './Category.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

// Pairs "x-before" with "x-after"; everything else is shown on its own.
const splitPairs = (list) => {
  const pairs = [];
  const used = new Set();
  list.forEach((after) => {
    if (!after.name.endsWith('-after')) return;
    const before = list.find((i) => i.name === after.name.replace(/-after$/, '-before'));
    if (!before) return;
    pairs.push({ key: after.key, title: after.title.replace(/ after$/i, ''), before: before.image, after: after.image });
    used.add(before.key).add(after.key);
  });
  return { pairs, singles: list.filter((i) => !used.has(i.key)) };
};

const stages = {
  video: (list, open) => <ReelWall items={list.length ? list : samples(12, 'Reel', 'video')} onOpen={open} />,
  social: (list, open) => (
    <DriftRows
      items={list.length ? list : samples(16, 'Post')}
      onOpen={open}
      ratio="4 / 5"
      width="clamp(170px, 22vw, 270px)"
    />
  ),
  thumbnails: (list, open) => (
    <DriftRows
      items={list.length ? list : samples(18, 'Thumbnail', 'video')}
      onOpen={open}
      ratio="16 / 9"
      width="clamp(230px, 28vw, 380px)"
      rows={4}
      tilted
    />
  ),
  ai: (list, open) => {
    const { pairs, singles } = list.length
      ? splitPairs(list)
      : { pairs: [{ key: 's1', title: 'Product shoot' }, { key: 's2', title: 'Campaign visual' }], singles: [] };
    return (
      <div className="container">
        <div className="compare-grid">
          {pairs.map(({ key, ...pair }) => <Compare key={key} {...pair} />)}
        </div>
        {singles.length > 0 && (
          <div className="single-grid">
            {singles.map((item) => <Tile key={item.key} item={item} ratio="4 / 5" onOpen={open} />)}
          </div>
        )}
      </div>
    );
  },
  strategy: (list) => (
    <div className="container">
      {(list.length ? list : [{ title: 'Your first campaign', sample: true }]).map((study) => (
        <CaseStack key={study.title} study={study} />
      ))}
    </div>
  )
};

const Category = ({ id }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);
  const category = categoryList.find((c) => c.id === id);
  const list = items[id];
  const empty = list.length === 0;

  useEffect(() => {
    window.scrollTo(0, 0);
    const siteTitle = document.title;
    document.title = `${category.label} — Kashish Oswal`;
    return () => {
      document.title = siteTitle;
    };
  }, [category.label]);

  return (
    <motion.div
      className={`category-page category-page--${id}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <header className="category-header">
        <div className="container">
          <div className="category-breadcrumb">
            <span className="diamond diamond--small" />
            <span>Work</span>
          </div>
          <h1>{category.label}</h1>
          <p>{category.intro}</p>
          {empty && showSamples && (
            <p className="category-note">
              Sample frames, shown only on localhost. Add your files to <code>src/content/{id}</code> to replace them.
            </p>
          )}
        </div>
      </header>

      <section className="category-stage" aria-label={`${category.label} work`}>
        {empty && !showSamples ? (
          <div className="container category-empty">
            <p>Samples are available on request.</p>
          </div>
        ) : (
          stages[id](list, setOpen)
        )}
      </section>

      <div className="container category-cta">
        <h2>Need work like this?</h2>
        <button type="button" onClick={() => navigate(`/services?service=${id}`)}>
          See services and pricing
        </button>
      </div>

      <CategoryMenu current={id} />
      <Lightbox item={open} onClose={() => setOpen(null)} />
      <Footer />
    </motion.div>
  );
};

export default Category;
