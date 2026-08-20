import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ExternalLink } from 'lucide-react';
import './Footer.css';

const Linkedin = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-linkedin"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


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
            href="mailto:kashishoswal@email.com"
            className="footer-link"
            aria-label="Send email"
          >
            <Mail size={18} />
            <span>kashishoswal@email.com</span>
          </a>

          <a
            href="https://linkedin.com/in/kashishoswal"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://behance.net/kashishoswal"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Behance portfolio"
          >
            <ExternalLink size={18} />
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
