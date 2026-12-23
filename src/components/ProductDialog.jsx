import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { formatPrice } from '../data/products.js';

export default function ProductDialog({ product, onClose, onAdd }) {
  const [finish, setFinish] = useState(product.finishes[0]);
  const [size, setSize] = useState(product.sizes[1]);
  const [image, setImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const handleKeyDown = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="icon-button dialog-close" aria-label="Cerrar ficha" onClick={onClose}><X size={20} /></button>
        <div className="dialog-gallery"><div className="dialog-image" style={{ backgroundImage: `url('${image}')` }}><span className="dialog-image-label">FOTOGRAFÍA DE REFERENCIA · MODELO DEMO</span></div><div className="dialog-thumbnails" aria-label="Galería del producto">{product.images.map((item, index) => <button key={item} className={image === item ? 'active' : ''} onClick={() => setImage(item)} aria-label={`Ver imagen ${index + 1}`}><img src={item} alt="" /></button>)}</div></div>
        <div className="dialog-content">
          <span className="eyebrow">{product.category.toUpperCase()} · COLECCIÓN DEMO</span><h2 id="dialog-title">{product.name}<span className="period">.</span></h2>
          <p className="dialog-description">{product.description} Control desde el navegador del móvil, sin descargar una aplicación.</p>
          <div className="spec-strip"><span>LED regulable</span><span>Wi-Fi</span><span>{product.sizeLabel}</span></div>
          <div className="finish-label">ELIGE UN ACABADO <span>{finish.name}</span></div>
          <div className="finish-swatches" role="group" aria-label="Acabado de la lámpara">{product.finishes.map((option) => <button className={`swatch ${finish.name === option.name ? 'selected' : ''}`} key={option.name} style={{ '--swatch-color': option.color }} aria-label={option.name} aria-pressed={finish.name === option.name} onClick={() => setFinish(option)}><Check size={14} /></button>)}</div>
          <label className="size-label" htmlFor="size-select">TAMAÑO</label><select id="size-select" className="size-select" value={size.name} onChange={(event) => setSize(product.sizes.find((option) => option.name === event.target.value))}>{product.sizes.map((option) => <option value={option.name} key={option.name}>{option.name}{option.delta ? ` (${formatPrice(option.delta)})` : ''}</option>)}</select>
          <div className="dialog-buy-row"><strong>{formatPrice(product.price + size.delta)}</strong><div className="quantity-stepper"><button aria-label="Restar unidad" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button aria-label="Añadir unidad" onClick={() => setQuantity(quantity + 1)}>+</button></div></div>
          <button className="button button-dark dialog-add" onClick={() => onAdd(product, finish, size, quantity)}>Añadir al carrito <ArrowRight size={16} /></button><p className="dialog-footnote">Precio orientativo de demostración. No se procesan pedidos ni pagos.</p>
        </div>
      </section>
    </div>
  );
}