import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import FlowingMenu from '../components/work/FlowingMenu';
import InfiniteMenu from '../components/work/InfiniteMenu';
import Footer from '../components/footer/Footer';
import { categories, getProjectsByCategory } from '../data/projects';
import './Work.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const Work = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const menuItems = categories.map(cat => ({
    link: '#',
    text: cat.label,
    image: cat.image,
    onClick: () => setActiveCategory(cat.id)
  }));

  const filteredProjects = useMemo(() => {
    return getProjectsByCategory(activeCategory).map(p => ({
      image: p.circularImage || p.workImage || p.image,
      link: p.link,
      title: p.title,
      description: p.description
    }));
  }, [activeCategory]);

  return (
    <motion.div
      className="work-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="work-header">
        <div className="container">
          <div className="work-breadcrumb">
            <span className="diamond diamond--small" />
            <span className="work-breadcrumb-text">Work</span>
          </div>
          <h1 className="work-title">Selected & Archived Work</h1>
          <p className="work-subtitle">
            {activeCategory === 'all'
              ? `Showing all ${filteredProjects.length} projects`
              : `Filtered: ${categories.find(c => c.id === activeCategory)?.label} (${filteredProjects.length})`
            }
          </p>
        </div>
      </div>

      <div className="work-filter-section">
        <FlowingMenu
          items={menuItems}
          speed={12}
          textColor="#F8F3E7"
          bgColor="#12131C"
          marqueeBgColor="#B31217"
          marqueeTextColor="#F8F3E7"
          borderColor="#B08D57"
        />
      </div>

      <div className="work-grid-section">
        <InfiniteMenu
          items={filteredProjects}
          scale={1.35}
        />
      </div>

      <Footer />
    </motion.div>
  );
};

export default Work;
