import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import CircularGallery from './CircularGallery';
import { getFeaturedProjects } from '../../data/projects';
import './HeroProjects.css';

gsap.registerPlugin(ScrollTrigger);

const HeroProjects = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const featuredProjects = getFeaturedProjects();

  const galleryItems = featuredProjects.map(p => ({
    image: p.image,
    text: p.title
  }));

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-header', {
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

      gsap.from('.projects-gallery-wrapper', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-gallery-wrapper',
          start: 'top 85%',
          once: true
        }
      });

      gsap.from('.projects-cta', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-cta',
          start: 'top 90%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-projects section" ref={sectionRef} id="projects">
      <div className="container">
        <div className="projects-header">
          <span className="diamond" />
          <h2 className="section-title">Selected Work</h2>
        </div>
      </div>

      <div className="projects-gallery-wrapper">
        <CircularGallery
          items={galleryItems}
          bend={2}
          textColor="#12131C"
          borderRadius={0.05}
          scrollEase={0.08}
          fontUrl="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700&display=swap"
          font="bold 24px Fraunces"
          scrollSpeed={2}
        />
      </div>

      <div className="container">
        <button className="projects-cta link-arrow" onClick={() => navigate('/work')}>
          View All Work
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default HeroProjects;
