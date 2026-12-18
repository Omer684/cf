// Shown until real product photos are added (set `images` on a product).
export default function Placeholder({ product, label }) {
  const hex = product?.colors?.[0]?.hex || '#222';
  return (
    <div className="ph" style={{ background: `linear-gradient(160deg, ${hex}, #0b0b0b)` }}>
      <span>{label || product?.name}</span>
    </div>
  );
}
