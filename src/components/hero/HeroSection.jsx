import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Diamond marker pops in
      tl.from('.hero-diamond', {
        scale: 0,
        rotation: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
      });

      // Name animates in
      tl.from('.hero-name', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.2');

      // Subtitle line
      tl.from('.hero-subtitle', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.4');

      // Rule extends
      tl.from('.hero-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.8,
        ease: 'expo.out'
      }, '-=0.3');

      // Scroll cue fades in
      tl.from(scrollCueRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: 'power3.out'
      }, '-=0.1');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero-content">
        <div className="hero-diamond-wrapper">
          <span className="diamond hero-diamond" />
        </div>
        
        <h1 className="hero-name" ref={titleRef}>
          Kashish Oswal
        </h1>
        
        <div className="hero-rule" />
        
        <p className="hero-subtitle" ref={subtitleRef}>
          Visual Communication Designer<br />
          <span className="hero-subtitle-fields">Branding, Editorial, UI/UX & Packaging</span>
        </p>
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
