import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail } from 'lucide-react';
import BrandIcon from '../common/BrandIcon';
import linkedinLogo from '../../assets/icons/linkedin.svg';
import behanceLogo from '../../assets/icons/behance.svg';
import { socials } from '../../data/projects';
import './Footer.css';

const Linkedin = ({ size = 18 }) => <BrandIcon src={linkedinLogo} size={size} />;


gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-content > *', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer section--dark" ref={footerRef} id="contact">
      <div className="container footer-content">
        <div className="footer-headline">
          <span className="diamond" />
          <h2 className="footer-title">
            Let's make something<br />worth looking at.
          </h2>
        </div>

        <div className="footer-rule" />

        <div className="footer-links">
          <a
            href={`mailto:${socials.email}`}
            className="footer-link"
            aria-label="Send email"
          >
            <Mail size={18} />
            <span>{socials.email}</span>
          </a>

          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>

          <a
            href={socials.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Behance portfolio"
          >
            <BrandIcon src={behanceLogo} size={18} />
            <span>Behance</span>
          </a>
        </div>

        <div className="footer-bottom">
          <p className="footer-credit">
            &copy; {new Date().getFullYear()} Kashish Oswal. All rights reserved.
          </p>
          <span className="diamond diamond--small" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
