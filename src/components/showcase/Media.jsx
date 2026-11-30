import { useEffect, useRef } from 'react';
import { Play, X } from 'lucide-react';
import './Media.css';

const youtubeId = (link = '') => link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];

const embedUrl = (link = '') => {
  const yt = youtubeId(link);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`;
  const vimeo = link.match(/vimeo\.com\/(\d+)/)?.[1];
  return vimeo ? `https://player.vimeo.com/video/${vimeo}?autoplay=1` : null;
};

// One framed piece of work. Samples are empty frames that say what belongs there.
export const Tile = ({ item, ratio, onOpen, hidden = false }) => {
  const yt = youtubeId(item.link);
  const cover = item.image || (yt && `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`);
  const playable = item.video || embedUrl(item.link) || item.sample === 'video';

  return (
    <button
      type="button"
      className={`tile ${item.sample ? `tile--sample tile--tone${item.tone}` : ''}`}
      style={{ aspectRatio: ratio }}
      onClick={() => !item.sample && onOpen(item)}
      aria-hidden={hidden || undefined}
      tabIndex={hidden || item.sample ? -1 : 0}
      aria-label={item.sample ? item.title : `Open ${item.title}`}
    >
      {item.video ? (
        <video src={item.video} poster={item.image} muted loop autoPlay playsInline preload="metadata" />
      ) : (
        cover && <img src={cover} alt="" loading="lazy" />
      )}
      {playable && (
        <span className="tile-play"><Play size={20} fill="currentColor" aria-hidden="true" /></span>
      )}
      <span className="tile-title">{item.title}</span>
    </button>
  );
};

export const Lightbox = ({ item, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (item && !ref.current.open) ref.current.showModal();
  }, [item]);

  if (!item) return null;
  const embed = embedUrl(item.link);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={item.title}
    >
      <button type="button" className="lightbox-close" onClick={() => ref.current.close()} aria-label="Close">
        <X size={20} />
      </button>
      {embed ? (
        <iframe src={embed} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : item.video ? (
        <video src={item.video} poster={item.image} controls autoPlay playsInline />
      ) : (
        <img src={item.image} alt={item.title} />
      )}
      <div className="lightbox-caption">
        <h2>{item.title}</h2>
        {item.concept && <p>Concept project</p>}
        {item.note && <p>{item.note}</p>}
        {item.tools && <p>Tools: {item.tools}</p>}
        {item.result && <p>Result: {item.result}</p>}
        {item.link && !embed && (
          <a href={item.link} target="_blank" rel="noopener noreferrer">View the project</a>
        )}
      </div>
    </dialog>
  );
};
