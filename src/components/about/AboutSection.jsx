import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const bioRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Bio lines reveal
      const lines = bioRef.current?.querySelectorAll('.about-bio-line');
      if (lines) {
        gsap.from(lines, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: bioRef.current,
            start: 'top 80%',
            once: true
          }
        });
      }

      // Section title
      gsap.from('.about-title-wrapper', {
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

      // Model viewer area
      gsap.from('.about-model-wrapper', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-model-wrapper',
          start: 'top 85%',
          once: true
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about section" ref={sectionRef} id="about">
      <div className="container">
        <div className="about-title-wrapper">
          <span className="diamond" />
          <h2 className="section-title">About</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio" ref={bioRef}>
            <p className="about-bio-line">
              I'm a Visual Communication Design student at MIT World Peace University, Pune, 
              focused on work that functions before it decorates.
            </p>
            <p className="about-bio-line">
              My practice spans branding, editorial, UI/UX, and packaging. I value 
              clear collaboration: defined timelines, honest feedback, no guessing games.
            </p>
            <p className="about-bio-line">
              Every project begins with understanding the problem. I research, sketch, 
              iterate, and refine until the solution feels inevitable, not forced.
            </p>
            <p className="about-bio-line about-bio-accent">
              Currently open to internship and freelance opportunities in visual design 
              and brand identity.
            </p>
          </div>

          <div className="about-model-wrapper">
            <div className="about-model-placeholder">
              <div className="about-model-inner">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
                  <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
                </svg>
              </div>
              <p className="about-model-caption">
                Off the clock: restoring old cars, bad puns, and oversized coffee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
