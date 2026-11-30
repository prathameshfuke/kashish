import { useEffect, useState } from 'react';
import { Tile } from './Media';

const columnCount = () => (window.innerWidth < 600 ? 2 : window.innerWidth < 1000 ? 3 : 4);

// Reels flow endlessly, neighbouring columns in opposite directions.
const ReelWall = ({ items, onOpen }) => {
  const [columns, setColumns] = useState(columnCount);

  useEffect(() => {
    const onResize = () => setColumns(columnCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="reel-wall" style={{ '--columns': columns }}>
      {Array.from({ length: columns }, (_, c) => {
        let own = items.filter((_, i) => i % columns === c);
        if (!own.length) own = [items[c % items.length]];
        // Repeat short columns so one half of the loop is always taller than the stage.
        const half = Array.from({ length: Math.max(own.length, 4) }, (_, i) => own[i % own.length]);
        return (
          <div className="reel-column" key={c}>
            <div className="reel-track" style={{ animationDuration: `${half.length * (7 + (c % 3) * 1.5)}s` }}>
              {[...half, ...half].map((item, i) => (
                <div className="reel-cell" key={i}>
                  <Tile item={item} ratio="9 / 16" onOpen={onOpen} hidden={i >= own.length} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReelWall;
