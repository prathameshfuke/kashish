import { Tile } from './Media';

// Rows that drift sideways. `tilted` lays the whole wall back in perspective.
const DriftRows = ({ items, onOpen, ratio, width, rows = 2, tilted = false }) => (
  <div className={`drift ${tilted ? 'drift--tilted' : ''}`} style={{ '--tile-width': width }}>
    <div className="drift-plane">
      {Array.from({ length: rows }, (_, r) => {
        let own = items.filter((_, i) => i % rows === r);
        if (!own.length) own = items;
        const half = Array.from({ length: Math.max(own.length, 8) }, (_, i) => own[i % own.length]);
        return (
          <div className="drift-row" key={r}>
            <div className="drift-track" style={{ animationDuration: `${half.length * (6 + r)}s` }}>
              {[...half, ...half].map((item, i) => (
                <div className="drift-cell" key={i}>
                  <Tile item={item} ratio={ratio} onOpen={onOpen} hidden={i >= own.length} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default DriftRows;
