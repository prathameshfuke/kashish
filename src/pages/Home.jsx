import { useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/hero/HeroSection';
import AboutSection from '../components/about/AboutSection';
import HeroProjects from '../components/gallery/HeroProjects';
import ScrollVelocity from '../components/scrollvelocity/ScrollVelocity';
import ExperienceSection from '../components/experience/ExperienceSection';
import EducationSection from '../components/education/EducationSection';
import ToolsSection from '../components/tools/ToolsSection';
import Footer from '../components/footer/Footer';
import WhatIDo from '../components/showcase/WhatIDo';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <HeroSection />
      <AboutSection />
      <WhatIDo />
      <HeroProjects />
      <ScrollVelocity
        texts={[
          'BRANDING  TYPOGRAPHY  PACKAGING  UI/UX',
          'EDITORIAL DESIGN  SOCIAL  ADVERTISING'
        ]}
        velocity={60}
        className="marquee-text"
        numCopies={4}
        wrapperClassName="scroll-velocity-band"
      />
      <ExperienceSection />
      <EducationSection />
      <ToolsSection />
      <Footer />
    </motion.div>
  );
};

export default Home;
