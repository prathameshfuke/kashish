import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import archiveArt from '../../assets/hero-creative-archive.png';
import './HeroSection.css';

const HeroSection = () => {
  const heroRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Entrance: runs once on mount
      gsap.timeline({ delay: 0.2 })
        .from('.hero-graphic', { opacity: 0, scale: 0.96, y: 16, duration: 1.1, ease: 'power3.out' })
        .from(scrollCueRef.current, { opacity: 0, y: 10, duration: 0.5, ease: 'power3.out' }, '-=0.4');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero-grain" aria-hidden="true" />

      <h1 className="hero-sr">Kashish Oswal — Visual Communication Designer</h1>

      <div className="hero-graphic">
        <Link to="/work" className="hero-graphic-link" aria-label="View Kashish's work archive">
          <img src={archiveArt} alt="" width="1618" height="555" />
        </Link>
      </div>

      <div className="hero-scroll-cue" ref={scrollCueRef}>
        <span className="diamond diamond--small" />
        <span className="hero-scroll-label">Scroll</span>
        <ChevronDown size={14} className="hero-scroll-arrow" />
      </div>
    </section>
  );
};

export default HeroSection;
