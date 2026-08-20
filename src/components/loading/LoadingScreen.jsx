import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { X } from 'lucide-react';
import './LoadingScreen.css';

const VIDEO_SRC = '/assets/loadingpage/loadin.MP4';
const FALLBACK_DURATION = 9000;

const LoadingScreen = ({ onComplete }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [isReady, setIsReady] = useState(false);

  const finishLoading = () => {
    if (completedRef.current) return;
    completedRef.current = true;

    videoRef.current?.pause();
    window.scrollTo(0, 0);

    gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    })
      .to('.loading-video-frame', {
        scale: 1.035,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out'
      })
      .to(containerRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.85,
        ease: 'expo.inOut'
      }, '-=0.35');
  };

  useEffect(() => {
    const fallbackTimer = window.setTimeout(finishLoading, FALLBACK_DURATION);
    const video = videoRef.current;

    if (video) {
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          window.setTimeout(finishLoading, 1200);
        });
      }
    }

    return () => window.clearTimeout(fallbackTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="loading-screen" ref={containerRef}>
      <div className="loading-video-frame">
        <video
          ref={videoRef}
          className="loading-video"
          src={VIDEO_SRC}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setIsReady(true)}
          onEnded={finishLoading}
          onError={() => window.setTimeout(finishLoading, 800)}
          aria-label="Kashish Oswal portfolio loading animation"
        />
      </div>

      <div className={`loading-video-cover ${isReady ? 'is-ready' : ''}`}>
        <span className="loading-mark">Kashish Oswal</span>
        <span className="loading-rule" />
      </div>

      <button
        type="button"
        className="loading-skip"
        onClick={finishLoading}
        aria-label="Skip intro video"
      >
        <span>Skip</span>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
};

export default LoadingScreen;
