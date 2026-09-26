import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { tools } from '../../data/projects';
import './ToolsSection.css';

gsap.registerPlugin(ScrollTrigger);

const icons = import.meta.glob('../../assets/tools/*.svg', { eager: true, query: '?url', import: 'default' });

const ToolsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.tools-title-wrapper', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true }
      });
      gsap.from('.tool-tile', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.05,
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.tools-grid', start: 'top 85%', once: true }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tools section" ref={sectionRef} id="tools">
      <div className="container">
        <div className="tools-title-wrapper">
          <span className="diamond" />
          <h2 className="section-title">Design Tools</h2>
        </div>

        <ul className="tools-grid">
          {tools.map(({ id, name }) => (
            <li className="tool-tile" key={id}>
              <img src={icons[`../../assets/tools/${id}.svg`]} alt="" width="44" height="44" loading="lazy" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ToolsSection;
