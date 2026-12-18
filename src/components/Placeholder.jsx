// Display an honest fallback until the brand supplies actual product photography.
export default function Placeholder({ product, label }) {
  const hex = product?.colors?.[0]?.hex || '#222';
  return (
    <div className="ph" style={{ background: 'var(--soft)' }}>
      <div className="photo-fallback">
        <span className="photo-sample" style={{ background: hex }} aria-hidden="true" />
        <span>{label || 'Photo coming soon'}</span>
      </div>
    </div>
  );
}
