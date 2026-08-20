import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { education } from '../../data/projects';
import './EducationSection.css';

gsap.registerPlugin(ScrollTrigger);

const EducationSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.education-title-wrapper', {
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

      gsap.from('.education-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.education-grid',
          start: 'top 85%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="education section section--cream" ref={sectionRef} id="education">
      <div className="container">
        <div className="education-title-wrapper">
          <span className="diamond" />
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-grid">
          {education.map((edu) => (
            <div className="education-card" key={edu.id}>
              <div className="education-card-top">
                <span className="diamond diamond--small diamond--gold" />
                <span className="education-period">{edu.period}</span>
              </div>
              <h3 className="education-institution">{edu.institution}</h3>
              <p className="education-degree">{edu.degree}</p>
              <p className="education-location">{edu.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
