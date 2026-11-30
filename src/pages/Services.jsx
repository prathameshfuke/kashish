import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import Footer from '../components/footer/Footer';
import CategoryMenu from '../components/showcase/CategoryMenu';
import { resumeUrl, services } from '../data/portfolio';
import { socials } from '../data/projects';
import './Category.css';
import './Services.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

const Services = () => {
  const [params] = useSearchParams();
  const preset = services.find((s) => s.id === params.get('service'))?.id;
  const [selected, setSelected] = useState(preset ? [preset] : []);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggle = (id) =>
    setSelected((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const chosen = services.filter((s) => selected.includes(s.id)).map((s) => s.name);

  // No server needed: the enquiry opens, filled in, in the visitor's own email app.
  const send = (e) => {
    e.preventDefault();
    const subject = `Project enquiry from ${name}`;
    const body = `${chosen.length ? `Interested in: ${chosen.join(', ')}\n\n` : ''}${message}\n\n${name}`;
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <motion.div className="category-page" variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <header className="category-header">
        <div className="container">
          <div className="category-breadcrumb">
            <span className="diamond diamond--small" />
            <span>Freelance</span>
          </div>
          <h1>Services & Pricing</h1>
          <p>Pick what you need, then send me the details.</p>
          {resumeUrl && (
            <a className="resume-link" href={resumeUrl} download>
              <Download size={18} aria-hidden="true" /> Download résumé
            </a>
          )}
        </div>
      </header>

      <div className="container">
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.id}>
              <button
                type="button"
                className="service-row"
                aria-pressed={selected.includes(service.id)}
                onClick={() => toggle(service.id)}
              >
                <Plus size={22} className="service-mark" aria-hidden="true" />
                <span className="service-name">
                  <strong>{service.name}</strong>
                  <span>{service.includes}</span>
                </span>
                <span className="service-price">
                  <strong>{service.price ? `From ${service.price}` : 'Price on request'}</strong>
                  {service.timeline && <span>{service.timeline}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <form className="enquiry" onSubmit={send}>
          <h2>Tell me about your project</h2>
          <p aria-live="polite">{chosen.length ? `Selected: ${chosen.join(', ')}` : 'Choose services above, or just write.'}</p>
          <label>
            Your name
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label>
            Project details, budget and deadline
            <textarea required rows="5" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button type="submit">Write email</button>
          <small>
            Opens your email app with this filled in. Or write to <a href={`mailto:${socials.email}`}>{socials.email}</a>.
          </small>
        </form>
      </div>

      <CategoryMenu />
      <Footer />
    </motion.div>
  );
};

export default Services;
