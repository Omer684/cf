import { useState } from 'react';
import Placeholder from './Placeholder.jsx';

// Relative public paths also work when the store is deployed under /cf/ on GitHub Pages.
export const productImagePath = (path) => {
  if (!path || /^(?:https?:|data:|blob:)/i.test(path)) return path;
  return new URL(path.replace(/^\/+/, ''), new URL(import.meta.env.BASE_URL, window.location.href)).href;
};

export default function ProductImage({ product, eager = false }) {
  const source = productImagePath(product.images?.[0]);
  const [brokenSource, setBrokenSource] = useState('');
  if (!source || source === brokenSource) return <Placeholder product={product} />;
  return <img src={source} alt={product.name} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBrokenSource(source)} />;
}
