// Monochrome brand logo (from src/assets/icons) painted in the current text colour, so it follows the theme.
const BrandIcon = ({ src, size = 18, className = '' }) => {
  const mask = `url("${src}")`; // quoted: small SVGs may be inlined as data URIs
  return (
    <span
      className={`brand-icon ${className}`.trim()}
      aria-hidden="true"
      style={{ width: size, height: size, WebkitMaskImage: mask, maskImage: mask }}
    />
  );
};

export default BrandIcon;
