import { useState } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/products.js';

export default function CartDrawer({ items, onClose, onQuantity, onRemove }) {
  const [confirmed, setConfirmed] = useState(false);
  const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="drawer-header">{confirmed && <button className="icon-button drawer-back" onClick={() => setConfirmed(false)} aria-label="Volver al carrito"><ArrowLeft size={18} /></button>}<div><span className="eyebrow">LÚMINA LAB · DEMO</span><h2 id="cart-title">{confirmed ? 'Vista previa' : 'Tu bolsa'}<span className="period">.</span></h2></div><button className="icon-button dialog-close" aria-label="Cerrar carrito" onClick={onClose}><X size={20} /></button></header>
        {confirmed ? <div className="checkout-preview"><span className="checkout-check"><ShoppingBag size={24} /></span><span className="eyebrow">ENTORNO DE PRUEBA</span><h3>Tu compra aún no está conectada.</h3><p>El carrito funciona en este navegador, pero todavía no envía pedidos ni procesa pagos. Aquí se integrará la pasarela y el sistema de pedidos.</p><button className="button button-dark" onClick={onClose}>Seguir explorando <ArrowRight size={16} /></button></div> : items.length === 0 ? <div className="cart-empty"><ShoppingBag size={27} /><h3>Tu bolsa está vacía</h3><p>Un poco de luz puede cambiar todo el ambiente.</p><button className="button button-dark" onClick={onClose}>Volver a la tienda <ArrowRight size={16} /></button></div> : <><p className="cart-demo-note">Artículos, variantes y precios de demostración.</p><div className="cart-items">{items.map((item) => <article className="cart-item" key={item.lineId}><img src={item.image} alt="" /><div className="cart-item-content"><div className="cart-item-heading"><div><h3>{item.name}</h3><p>{item.finish} · {item.size}</p></div><strong>{formatPrice(item.unitPrice * item.quantity)}</strong></div><div className="cart-item-actions"><div className="quantity-stepper"><button aria-label={`Restar ${item.name}`} onClick={() => onQuantity(item.lineId, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label={`Añadir ${item.name}`} onClick={() => onQuantity(item.lineId, 1)}><Plus size={13} /></button></div><button className="remove-item" onClick={() => onRemove(item.lineId)}><Trash2 size={13} /> Quitar</button></div></div></article>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Envío e impuestos se mostrarían al conectar el checkout.</p><button className="button button-dark checkout-button" onClick={() => setConfirmed(true)}>Continuar (vista previa) <ArrowRight size={16} /></button><span className="payment-note">No se realizará ningún cargo ni se generará un pedido real.</span></div></>}
      </aside>
    </div>
  );
}