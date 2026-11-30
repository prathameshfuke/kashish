export const samples = (count, label, kind) =>
  Array.from({ length: count }, (_, i) => ({
    key: `sample-${label}-${i}`,
    title: `${label} ${i + 1}`,
    sample: kind || true,
    // offset every group of four so a row or column never ends up a single colour
    tone: (i + Math.floor(i / 4)) % 4
  }));
