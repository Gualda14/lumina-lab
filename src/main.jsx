import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, Check, Menu, X, Wifi, Sun, Printer } from 'lucide-react';
import StoreApp from './App.jsx';
import './styles.css';

const products = [
  { name: 'Nora', type: 'LÁMPARA DE SOBREMESA', price: '89 €', detail: 'Luz suave, presencia tranquila.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1100&q=85', color: '#c98253' },
  { name: 'Olmo', type: 'LUZ AMBIENTAL', price: '119 €', detail: 'Un pequeño cambio de ambiente.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1100&q=85&sat=-35', color: '#b8c2ad' },
  { name: 'Mila', type: 'LÁMPARA DE MESA', price: '99 €', detail: 'Forma orgánica. Control total.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1100&q=85&hue=18', color: '#dfb9a2' },
];

const finishes = [
  { name: 'Terracota', color: '#c98253' },
  { name: 'Salvia', color: '#a8b39d' },
  { name: 'Nube', color: '#e8e4d9' },
  { name: 'Tinta', color: '#343b36' },
];

function ProductDialog({ product, onClose }) {
  const [finish, setFinish] = useState(finishes[0]);

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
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
        <button className="icon-button dialog-close" aria-label="Cerrar" onClick={onClose}><X size={20} /></button>
        <div className="dialog-image" style={{ backgroundImage: `url('${product.image}')` }}>
          <span className="dialog-image-label">IMPRESA BAJO PEDIDO</span>
        </div>
        <div className="dialog-content">
          <span className="eyebrow">{product.type}</span>
          <h2 id="dialog-title">{product.name}<span className="period">.</span></h2>
          <p className="dialog-description">Una pieza de luz hecha para durar. Ajusta la intensidad, el tono y tus rutinas desde el móvil o con tu asistente de voz.</p>
          <div className="finish-label">ELIGE TU ACABADO <span>{finish.name}</span></div>
          <div className="finish-swatches" role="group" aria-label="Acabado de la lámpara">
            {finishes.map((option) => (
              <button className={`swatch ${finish.name === option.name ? 'selected' : ''}`} key={option.name} style={{ '--swatch-color': option.color }} aria-label={option.name} aria-pressed={finish.name === option.name} onClick={() => setFinish(option)}><Check size={14} /></button>
            ))}
          </div>
          <div className="dialog-buy-row"><strong>{product.price}</strong><a className="button button-dark" href="mailto:hola@luminalab.es?subject=Quiero%20mi%20l%C3%A1mpara">Consultar disponibilidad <ArrowRight size={16} /></a></div>
          <p className="dialog-footnote">Envío gratuito · Fabricación en 5–7 días</p>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [activeProduct, setActiveProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement"><span className="live-dot" /> DISEÑADAS AQUÍ. IMPRESAS PARA TI. <span className="announcement-right">Envío gratuito en pedidos superiores a 100 € <ArrowRight size={13} /></span></div>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Lúmina Lab, inicio"><span className="wordmark-symbol">l<span>.</span></span><span className="wordmark-name">LÚMINA <b>LAB</b></span></a>
        <button className="mobile-menu-toggle icon-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <a href="#coleccion" onClick={closeMenu}>Colección</a>
          <a href="#tecnologia" onClick={closeMenu}>Tecnología</a>
          <a href="#proceso" onClick={closeMenu}>Cómo se hace</a>
          <a className="nav-cta" href="#coleccion" onClick={closeMenu}>Encuentra tu luz <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> LUZ, CONECTADA A TI</div>
            <h1>Tu espacio.<br />Tu luz<span className="period">.</span><br /><span className="serif-word">A tu manera.</span></h1>
            <p className="hero-intro">Lámparas impresas en 3D que se conectan a tu hogar y hacen que cada momento tenga su propia luz.</p>
            <div className="hero-actions"><a className="button button-dark" href="#coleccion">Descubrir colección <ArrowRight size={16} /></a><a href="#tecnologia" className="text-link">Así funciona <ArrowDown size={15} /></a></div>
            <div className="hero-proof"><div className="proof-avatars"><span>LM</span><span>AR</span><span>+</span></div><p><strong>Pequeñas series.</strong><br />Hechas con intención.</p></div>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1600&q=90" alt="Lámpara de diseño encendida sobre una mesa de madera" />
            <div className="image-note"><span className="note-number">01 / 04</span><span>Serie Nora<br />Arcilla cálida</span><ArrowRight size={17} /></div>
            <div className="hero-stamp"><span>DISEÑO</span><span>+ WIFI</span><span>+ CALMA</span></div>
            <div className="image-caption">UNA LUZ PARA QUEDARSE</div>
          </div>
          <div className="hero-scroll"><span>01</span><span className="scroll-rule" /><span>DESLIZA</span></div>
        </section>

        <section className="benefits" id="tecnologia" aria-label="Características">
          <div className="benefit"><span className="benefit-icon"><Wifi size={19} /></span><div><h2>En tu red, sin complicaciones</h2><p>Wi-Fi directo. Sin hub adicional.</p></div></div>
          <div className="benefit"><span className="benefit-icon"><Sun size={19} /></span><div><h2>El ambiente lo eliges tú</h2><p>Intensidad y temperatura regulables.</p></div></div>
          <div className="benefit"><span className="benefit-icon"><Printer size={19} /></span><div><h2>Menos stock, más sentido</h2><p>Impresas bajo pedido, aquí mismo.</p></div></div>
        </section>

        <section className="collection section-wrap" id="coleccion">
          <div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> OBJETOS CON INTENCIÓN</span><h2>La colección<span className="period">.</span></h2></div><a className="text-link collection-link" href="mailto:hola@luminalab.es?subject=Cat%C3%A1logo%20L%C3%BAmina%20Lab">Ver catálogo completo <ArrowRight size={15} /></a></div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name} style={{ '--product-delay': `${index * 100}ms` }}>
                <button className="product-image-button" onClick={() => setActiveProduct(product)} aria-label={`Ver lámpara ${product.name}`}>
                  <img src={product.image} alt={`Lámpara de diseño ${product.name}`} loading="lazy" />
                  <span className="product-number">0{index + 1} / 03</span><span className="product-open"><ArrowRight size={17} /></span>
                </button>
                <div className="product-info"><div><span className="eyebrow">{product.type}</span><h3>{product.name}</h3><p>{product.detail}</p></div><strong>{product.price}</strong></div>
                <div className="product-footer"><span className="mini-swatch" style={{ '--swatch-color': product.color }} /><span>4 acabados</span><button onClick={() => setActiveProduct(product)}>Ver detalles <ArrowRight size={14} /></button></div>
              </article>
            ))}
          </div>
        </section>

        <section className="process" id="proceso">
          <div className="process-image"><img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85" alt="Detalle de un espacio doméstico con iluminación de ambiente" loading="lazy" /><span className="process-image-label">HECHO DESPACIO, PARA DURAR</span></div>
          <div className="process-copy"><span className="eyebrow"><span className="eyebrow-line" /> DEL MODELO A TU CASA</span><h2>Diseñada con calma.<br /><span className="serif-word">Hecha para durar.</span></h2><p>Usamos impresión 3D para crear formas propias, producir solo lo necesario y acercar cada pieza a quien la va a disfrutar.</p><a className="button button-outline" href="mailto:hola@luminalab.es?subject=Conoce%20el%20proceso">Conoce nuestro proceso <ArrowRight size={16} /></a><div className="process-stat"><strong>01<span>—</span>01</strong><span>Una pieza cada vez.<br />Sin producción en masa.</span></div></div>
        </section>

        <section className="closing-cta"><span className="eyebrow">TU PRÓXIMO RINCÓN FAVORITO</span><h2>La buena luz<br />lo cambia <span className="serif-word">todo.</span></h2><a className="button button-light" href="#coleccion">Encuentra tu lámpara <ArrowRight size={16} /></a><span className="cta-orbit orbit-one" /><span className="cta-orbit orbit-two" /></section>
      </main>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#inicio"><span className="wordmark-symbol">l<span>.</span></span><span className="wordmark-name">LÚMINA <b>LAB</b></span></a><span className="footer-note">Luz cotidiana, pensada de otra forma.</span><div className="footer-links"><a href="mailto:hola@luminalab.es">Contacto</a><a href="#tecnologia">Compatibilidad domótica</a><span>© 2026 Lúmina Lab</span></div></footer>
      {activeProduct && <ProductDialog product={activeProduct} onClose={() => setActiveProduct(null)} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<StoreApp />);