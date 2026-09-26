import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../../data/projects';
import CardSwap, { Card } from '../cardswap/CardSwap';
import './ExperienceSection.css';

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 420, height: 280 });
  const isUpdatingRef = useRef(false);

  // Resize handler for CardSwap dimensions
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 480) {
        setDimensions({ width: 280, height: 220 });
      } else if (w < 992) {
        setDimensions({ width: 340, height: 240 });
      } else if (w < 1200) {
        setDimensions({ width: 350, height: 250 });
      } else {
        setDimensions({ width: 400, height: 270 });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // GSAP ScrollTrigger setup for scroll-reveal and active index sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const ctx = gsap.context(() => {
      // 1. Initial reveal animations for title
      gsap.from('.experience-title-wrapper', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true
        }
      });

      if (prefersReduced) return;

      // 2. Setup scroll reveals for timeline items
      experience.forEach((exp) => {
        gsap.from(`.timeline-item-${exp.id}`, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: `.timeline-item-${exp.id}`,
            start: 'top 85%',
            once: true
          }
        });
      });

      // 3. Proximity-based ScrollTrigger to find and highlight the item closest to the viewport center
      ScrollTrigger.create({
        trigger: '.experience-timeline',
        start: 'top 100%',
        end: 'bottom 0%',
        onUpdate: () => {
          if (isUpdatingRef.current) return;
          
          const items = document.querySelectorAll('.experience-timeline-item');
          const centerY = window.innerHeight / 2;
          
          let closestIdx = 0;
          let minDistance = Infinity;
          
          items.forEach((item, idx) => {
            const rect = item.getBoundingClientRect();
            const itemCenterY = rect.top + rect.height / 2;
            const distance = Math.abs(centerY - itemCenterY);
            
            if (distance < minDistance) {
              minDistance = distance;
              closestIdx = idx;
            }
          });
          
          setActiveIdx((currentActive) => {
            if (currentActive !== closestIdx) {
              return closestIdx;
            }
            return currentActive;
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle click on CardSwap card (scrolls timeline to the corresponding item)
  const handleCardClick = (idx) => {
    if (idx === activeIdx) return;
    
    // Set lock to prevent ScrollTrigger scroll handlers from overriding state during smooth scroll
    isUpdatingRef.current = true;
    setActiveIdx(idx);
    
    const exp = experience[idx];
    const el = document.querySelector(`.timeline-item-${exp.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Unlock after smooth scroll finishes
    setTimeout(() => {
      isUpdatingRef.current = false;
    }, 800);
  };

  // Handle click on timeline item (swaps CardSwap stack to this card)
  const handleTimelineItemClick = (idx) => {
    setActiveIdx(idx);
    const exp = experience[idx];
    const el = document.querySelector(`.timeline-item-${exp.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="experience section" ref={sectionRef} id="experience">
      <div className="container">
        <div className="experience-title-wrapper">
          <span className="diamond" />
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="experience-layout">
          {/* Left Column: Sticky CardSwap Component */}
          <div className="experience-sticky-col">
            <div className="experience-swap-sticky">
              <div className="experience-swap-container-el">
                <CardSwap
                  width={dimensions.width}
                  height={dimensions.height}
                  cardDistance={8}
                  verticalDistance={8}
                  autoplay={false}
                  pauseOnHover={true}
                  skewAmount={1.5}
                  easing="power"
                  activeIndex={activeIdx}
                  onCardClick={handleCardClick}
                >
                  {experience.map((exp, idx) => (
                    <Card key={exp.id} className={`experience-swap-card ${idx === activeIdx ? 'active' : ''}`}>
                      <div className="experience-swap-header">
                        <span className="experience-period">{exp.period}</span>
                        <span className="diamond diamond--small diamond--gold" />
                      </div>
                      <div className="experience-swap-main">
                        <h3 className="experience-company">{exp.company}</h3>
                        <p className="experience-role">{exp.role}</p>
                      </div>
                      <div className="experience-swap-footer">
                        <span className="experience-click-cue">Click card to view details below</span>
                      </div>
                    </Card>
                  ))}
                </CardSwap>
              </div>
            </div>
          </div>

          {/* Right Column: Scroll Reveal Timeline */}
          <div className="experience-timeline-col">
            <div className="experience-timeline">
              {experience.map((exp, idx) => (
                <div
                  className={`experience-timeline-item timeline-item-${exp.id} ${idx === activeIdx ? 'active' : ''}`}
                  key={exp.id}
                  onClick={() => handleTimelineItemClick(idx)}
                >
                  <div className="experience-timeline-dot-container">
                    <div className="experience-timeline-line" />
                    <div className="experience-timeline-dot">
                      <span className="diamond diamond--small" />
                    </div>
                  </div>

                  <div className="experience-timeline-content">
                    <div className="experience-timeline-header">
                      <h3 className="experience-company-title">{exp.company}</h3>
                      <span className="experience-timeline-period">{exp.period}</span>
                    </div>
                    <p className="experience-timeline-role">{exp.role}</p>
                    {exp.description.map((line) => (
                      <p className="experience-timeline-desc" key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
