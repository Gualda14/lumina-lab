import { ArrowRight, Plus } from 'lucide-react';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product, index, onOpen, onAdd }) {
  return (
    <article className="product-card" style={{ '--product-delay': `${index * 70}ms` }}>
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={`Ver detalles de ${product.name}`}>
        <img src={product.image} alt={`${product.name}, lámpara de diseño demostrativa`} loading="lazy" />
        <span className="product-number">{product.label}</span><span className="product-open"><ArrowRight size={17} /></span>
      </button>
      <div className="product-info"><div><span className="eyebrow">{product.category.toUpperCase()} · MODELO DEMO</span><h3>{product.name}</h3><p>{product.description}</p></div><strong>{formatPrice(product.price)}</strong></div>
      <div className="product-footer"><span className="mini-swatch" style={{ '--swatch-color': product.finishes[0].color }} /><span>4 acabados</span><button onClick={() => onAdd(product)} aria-label={`Añadir ${product.name} al carrito`}><Plus size={15} /> Añadir</button><button className="product-details-link" onClick={() => onOpen(product)}>Detalles <ArrowRight size={14} /></button></div>
      <span className="demo-product-note">Producto y precio de ejemplo</span>
    </article>
  );
}