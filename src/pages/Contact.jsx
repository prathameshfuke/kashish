import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail } from 'lucide-react';
import Footer from '../components/footer/Footer';
import './Contact.css';

const Lanyard = lazy(() => import('../components/lanyard/Lanyard'));

const LinkedinIcon = ({ size = 18 }) => (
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
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const contactLinks = [
  {
    label: 'Email',
    value: 'kashishoswal@email.com',
    href: 'mailto:kashishoswal@email.com',
    icon: Mail,
    external: false
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kashishoswal',
    href: 'https://linkedin.com/in/kashishoswal',
    icon: LinkedinIcon,
    external: true
  },
  {
    label: 'Behance',
    value: 'behance.net/kashishoswal',
    href: 'https://behance.net/kashishoswal',
    icon: ExternalLink,
    external: true
  }
];

const useReducedMotionPreference = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(media.matches);

    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};

const ContactCardFallback = ({ isLoading = false }) => (
  <div className="contact-card-fallback" aria-label={isLoading ? 'Loading contact card' : 'Static contact card'}>
    <img src="/assets/contact-card-front.png" alt="" />
    {isLoading && <span>Loading card</span>}
  </div>
);

const Contact = () => {
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      className="contact-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="container contact-hero-inner">
          <div className="contact-left">
            <div className="contact-copy">
              <div className="contact-breadcrumb">
                <span className="contact-diamond" />
                <span>Contact</span>
              </div>
              <h1 id="contact-title">Let's Talk</h1>
              <p>Drag the card. Flip it. Or just use the links below.</p>
            </div>

            <nav className="contact-links" aria-label="Contact links">
              {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="contact-link"
                >
                  <span className="contact-link-dot" aria-hidden="true" />
                  <Icon size={18} aria-hidden="true" />
                  <span>
                    <strong>{label}</strong>
                    {value}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="contact-lanyard-stage" aria-label="Interactive contact card">
            {prefersReducedMotion ? (
              <ContactCardFallback />
            ) : (
              <Suspense fallback={<ContactCardFallback isLoading />}>
                <Lanyard
                  position={[0, 0, 20]}
                  gravity={[0, -40, 0]}
                  transparent
                  frontImage="/assets/contact-card-front.png"
                  backImage="/assets/contact-card-back.png"
                  imageFit="cover"
                  lanyardImage="/assets/contact-band.png"
                  lanyardWidth={1}
                />
              </Suspense>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </motion.main>
  );
};

export default Contact;
