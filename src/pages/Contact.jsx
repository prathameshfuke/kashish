import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Footer from '../components/footer/Footer';
import PulseHeart from '../components/pulseheart/PulseHeart';
import BrandIcon from '../components/common/BrandIcon';
import linkedinLogo from '../assets/icons/linkedin.svg';
import behanceLogo from '../assets/icons/behance.svg';
import { socials } from '../data/projects';
import './Contact.css';

// Shared like counter (abacus.jasoncameron.dev: free, no auth, CORS open).
// ponytail: third-party counter, swap for a Vercel KV route if it ever needs guarantees.
const LIKES_URL = 'https://abacus.jasoncameron.dev';
const LIKES_KEY = 'kashishoswal-portfolio/likes';
const LIKED_KEY = 'kashish-liked';

// One like per browser: the shared counter is increment-only.
const useLikes = () => {
  const [count, setCount] = useState(null);
  const [liked, setLiked] = useState(() => {
    try {
      return localStorage.getItem(LIKED_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    fetch(`${LIKES_URL}/get/${LIKES_KEY}`)
      .then((r) => (r.status === 404 ? { value: 0 } : r.json()))
      .then((d) => setCount(d.value ?? 0))
      .catch(() => {});
  }, []);

  const like = () => {
    setLiked(true);
    try {
      localStorage.setItem(LIKED_KEY, '1');
    } catch {}
    fetch(`${LIKES_URL}/hit/${LIKES_KEY}`)
      .then((r) => r.json())
      .then((d) => typeof d.value === 'number' && setCount(d.value))
      .catch(() => {});
  };

  return { count, liked, like };
};

const Lanyard = lazy(() => import('../components/lanyard/Lanyard'));

const LinkedinIcon = ({ size = 18 }) => <BrandIcon src={linkedinLogo} size={size} />;
const BehanceIcon = ({ size = 18 }) => <BrandIcon src={behanceLogo} size={size} />;

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const contactLinks = [
  {
    label: 'Email',
    value: socials.email,
    href: `mailto:${socials.email}`,
    icon: Mail,
    external: false
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kashishoswal',
    href: socials.linkedin,
    icon: LinkedinIcon,
    external: true
  },
  {
    label: 'Behance',
    value: 'behance.net/kashishoswal1',
    href: socials.behance,
    icon: BehanceIcon,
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
  const { count, liked, like } = useLikes();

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

            <div className="contact-like">
              <p>Enjoyed the portfolio?</p>
              <PulseHeart
                count={count ?? 0}
                showCount={count !== null}
                liked={liked}
                disabled={liked}
                onChange={(next) => next && like()}
                label="Like this portfolio"
                size={22}
                pillColor="#720F14"
                idleColor="#EEB6AC"
                likedColor="#B31217"
                textColor="#FBFCEF"
              />
            </div>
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
