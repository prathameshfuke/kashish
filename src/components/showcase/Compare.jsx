import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

// Before/after slider. Sweeps once when it scrolls into view, then it is yours to drag.
const Compare = ({ title, before, after }) => {
  const ref = useRef(null);
  const sweep = useRef(null);
  const [split, setSplit] = useState(50);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced) return;
    sweep.current = animate(0, 1, {
      duration: 2.8,
      ease: 'linear',
      // one smooth swing right, left and back to the middle
      onUpdate: (t) => setSplit(50 + 38 * Math.sin(t * Math.PI * 2))
    });
    return () => sweep.current?.stop();
  }, [inView, reduced]);

  return (
    <figure className="compare" ref={ref} style={{ '--split': `${split}%` }}>
      <div className="compare-frame">
        {after ? <img src={after} alt={`${title}, after`} /> : <div className="compare-sample compare-sample--after">Final output</div>}
        <div className="compare-before">
          {before ? <img src={before} alt={`${title}, before`} /> : <div className="compare-sample">Raw input</div>}
        </div>
        <span className="compare-handle" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="100"
          value={Math.round(split)}
          onChange={(e) => {
            sweep.current?.stop();
            setSplit(Number(e.target.value));
          }}
          aria-label={`${title}: reveal before and after`}
        />
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
};

export default Compare;
