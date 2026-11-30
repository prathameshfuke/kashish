import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import nameLogo from '../../assets/name-logo.png';
import linkedinLogo from '../../assets/icons/linkedin.svg';
import behanceLogo from '../../assets/icons/behance.svg';
import BrandIcon from '../common/BrandIcon';
import { socials } from '../../data/projects';
import { visibleCategories } from '../../data/categories';
import './CardNav.css';

const CardNav = ({
  className = '',
  ease = 'power3.out',
  baseColor = '#F5F3ED',
  menuColor = '#000000',
  buttonBgColor = '#B31217',
  buttonTextColor = '#F5F3ED'
}) => {
  const navigate = useNavigate();
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);

  const workLinks = (ids) =>
    visibleCategories
      .filter((c) => ids.includes(c.id))
      .map((c) => ({ label: c.label, ariaLabel: c.label, href: c.path }));

  const items = [
    {
      label: 'About',
      href: '/#about',
      bgColor: '#720F14',
      textColor: '#FBFCEF',
      links: [
        { label: 'Bio', ariaLabel: 'About Bio', href: '/#about' },
        { label: 'Experience', ariaLabel: 'About Experience', href: '/#experience' },
        { label: 'Education', ariaLabel: 'About Education', href: '/#education' }
      ]
    },
    {
      label: 'Work',
      href: '/work',
      bgColor: '#720F14',
      textColor: '#FBFCEF',
      links: [
        { label: 'Featured', ariaLabel: 'Featured Projects', href: '/#projects' },
        ...workLinks(['design', 'thumbnails', 'ai'])
      ]
    },
    {
      label: 'Content',
      href: workLinks(['video', 'social', 'strategy'])[0]?.href ?? '/services',
      bgColor: '#720F14',
      textColor: '#FBFCEF',
      links: workLinks(['video', 'social', 'strategy'])
    },
    {
      label: 'Contact',
      href: '/contact',
      bgColor: '#720F14',
      textColor: '#FBFCEF',
      links: [
        { label: 'Services', ariaLabel: 'Services and pricing', href: '/services' },
        { label: 'Email', ariaLabel: 'Email Kashish', href: `mailto:${socials.email}`, icon: <Mail size={16} aria-hidden="true" /> },
        { label: 'LinkedIn', ariaLabel: 'Kashish on LinkedIn', href: socials.linkedin, target: '_blank', icon: <BrandIcon src={linkedinLogo} size={16} /> },
        { label: 'Behance', ariaLabel: 'Kashish on Behance', href: socials.behance, target: '_blank', icon: <BrandIcon src={behanceLogo} size={16} /> }
      ]
    }
  ];

  // an empty Content card is dropped on the live site
  const cards = items.filter((item) => item.links.length > 0);

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 260;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      const contentEl = navEl.querySelector('.card-nav-content');
      if (contentEl) {
        const wasVisible = contentEl.style.visibility;
        const wasPointerEvents = contentEl.style.pointerEvents;
        const wasPosition = contentEl.style.position;
        const wasHeight = contentEl.style.height;

        contentEl.style.visibility = 'visible';
        contentEl.style.pointerEvents = 'auto';
        contentEl.style.position = 'static';
        contentEl.style.height = 'auto';

        void contentEl.offsetHeight;

        const topBar = 60;
        const padding = 16;
        const contentHeight = contentEl.scrollHeight;

        contentEl.style.visibility = wasVisible;
        contentEl.style.pointerEvents = wasPointerEvents;
        contentEl.style.position = wasPosition;
        contentEl.style.height = wasHeight;

        return topBar + contentHeight + padding;
      }
    }
    return 260;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;

    gsap.set(navEl, { height: 60, overflow: 'hidden' });
    gsap.set(cardsRef.current, { y: 50, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.4,
      ease
    });

    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.4, ease, stagger: 0.08 }, '-=0.1');

    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;

    return () => {
      tl?.kill();
      tlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ease]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;

      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });

        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded]);

  const toggleMenu = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      tl.play(0);
    } else {
      setIsHamburgerOpen(false);
      tl.eventCallback('onReverseComplete', () => setIsExpanded(false));
      tl.reverse();
    }
  };

  const handleLinkClick = (e, href, target) => {
    if (target === '_blank' || href.startsWith('mailto:')) return; // let it open naturally
    
    e.preventDefault();
    toggleMenu();
    
    if (href.startsWith('/#')) {
      const sectionId = href.replace('/#', '');
      // If we're already on home, just scroll
      if (window.location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 600);
      }
    } else {
      navigate(href);
    }
  };

  const setCardRef = i => el => {
    if (el) cardsRef.current[i] = el;
  };

  return (
    <div className={`card-nav-container ${className}`}>
      <nav ref={navRef} className={`card-nav ${isExpanded ? 'open' : ''}`} style={{ backgroundColor: baseColor }}>
        <div className="card-nav-top">
          <div
            className={`hamburger-menu ${isHamburgerOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
              }
            }}
            role="button"
            aria-label={isExpanded ? 'Close menu' : 'Open menu'}
            aria-expanded={isExpanded}
            tabIndex={0}
            style={{ color: menuColor }}
          >
            <div className="hamburger-line" />
            <div className="hamburger-line" />
          </div>

          <div className="logo-container" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <img src={nameLogo} alt="Kashish Oswal" className="nav-logo-img" height="30" />
          </div>

          <button
            type="button"
            className="card-nav-cta-button"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            onClick={() => navigate('/contact')}
          >
            Say Hello
          </button>
        </div>

        <div className="card-nav-content" aria-hidden={!isExpanded}>
          {cards.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <a
                className="nav-card-label"
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-label={`Go to ${item.label}`}
              >
                {item.label}
              </a>
              <div className="nav-card-links">
                {item.links?.map((lnk, i) => (
                  <a
                    key={`${lnk.label}-${i}`}
                    className="nav-card-link"
                    href={lnk.href}
                    target={lnk.target}
                    rel={lnk.target === '_blank' ? 'noopener noreferrer' : undefined}
                    aria-label={lnk.ariaLabel}
                    onClick={(e) => handleLinkClick(e, lnk.href, lnk.target)}
                  >
                    {lnk.icon ?? <ArrowUpRight size={16} className="nav-card-link-icon" aria-hidden="true" />}
                    {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default CardNav;
