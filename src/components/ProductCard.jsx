import { Link } from 'react-router-dom';
import { formatPrice } from '../config.js';
import Placeholder from './Placeholder.jsx';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="card">
      <div className="card-media">
        {product.badge && <span className="badge">{product.badge}</span>}
        {product.images?.[0] ? <img src={product.images[0]} alt={product.name} loading="lazy" /> : <Placeholder product={product} />}
      </div>
      <div className="card-info">
        <h3>{product.name}</h3>
        <p className="price">
          {formatPrice(product.price)}
          {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
        </p>
        <p className="swatches">
          {product.colors.map((c) => (
            <i key={c.name} title={c.name} style={{ background: c.hex }} />
          ))}
        </p>
      </div>
    </Link>
  );
}
