import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Menu, Printer, Search, ShoppingBag, SlidersHorizontal, Sun, Wifi, X } from 'lucide-react';
import { products } from './data/products.js';
import ProductCard from './components/ProductCard.jsx';
import ProductDialog from './components/ProductDialog.jsx';
import CartDrawer from './components/CartDrawer.jsx';

const navItems = [{ label: 'Tienda', href: '#tienda' }, { label: 'Cómo funciona', href: '#como-funciona' }, { label: 'Estudio', href: '#estudio' }, { label: 'Ayuda', href: '#ayuda' }];

function readSavedCart() {
  try { return JSON.parse(localStorage.getItem('lumina-demo-cart') || '[]'); } catch { return []; }
}

function App() {
  const [cart, setCart] = useState(readSavedCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState('Todas');
  const [sizeFilter, setSizeFilter] = useState('Todos');
  const [priceFilter, setPriceFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => { localStorage.setItem('lumina-demo-cart', JSON.stringify(cart)); }, [cart]);

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = category === 'Todas' || product.category === category;
      const matchesSize = sizeFilter === 'Todos' || (sizeFilter === 'Compacta' ? product.sizeLabel.includes('25') || product.sizeLabel.includes('27') : product.sizeLabel.includes('32') || product.sizeLabel.includes('36'));
      const matchesPrice = priceFilter === 'all' || (priceFilter === 'under100' ? product.price < 100 : product.price >= 100);
      const matchesSearch = `${product.name} ${product.category} ${product.description} ${product.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSize && matchesPrice && matchesSearch;
    });
    if (sort === 'price-low') result.sort((first, second) => first.price - second.price);
    if (sort === 'price-high') result.sort((first, second) => second.price - first.price);
    return result;
  }, [category, priceFilter, search, sizeFilter, sort]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function addToCart(product, finish = product.finishes[0], size = product.sizes[1], quantity = 1) {
    const lineId = `${product.id}-${finish.name}-${size.name}`;
    const newItem = { lineId, productId: product.id, name: product.name, image: product.image, finish: finish.name, size: size.name, unitPrice: product.price + size.delta, quantity };
    setCart((current) => current.some((item) => item.lineId === lineId) ? current.map((item) => item.lineId === lineId ? { ...item, quantity: item.quantity + quantity } : item) : [...current, newItem]);
    setActiveProduct(null);
    setCartOpen(true);
  }

  function changeQuantity(lineId, change) {
    setCart((current) => current.map((item) => item.lineId === lineId ? { ...item, quantity: item.quantity + change } : item).filter((item) => item.quantity > 0));
  }

  function closeMenu() { setMenuOpen(false); }

  function submitContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Consulta desde Lúmina Lab: ${formData.get('topic')}`);
    const body = encodeURIComponent(`${formData.get('message')}\n\n${formData.get('email')}`);
    window.location.href = `mailto:hola@luminalab.es?subject=${subject}&body=${body}`;
    setContactSent(true);
  }

  return (
    <>
      <div className="announcement"><span className="live-dot" /> TIENDA DE DEMOSTRACIÓN · PRODUCTOS Y PRECIOS DE MUESTRA <span className="announcement-right">Diseñadas aquí. Impresas para ti. <ArrowRight size={13} /></span></div>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Lúmina Lab, inicio" onClick={closeMenu}><span className="wordmark-symbol">l<span>.</span></span><span className="wordmark-name">LÚMINA <b>LAB</b></span></a>
        <button className="mobile-menu-toggle icon-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">{navItems.map((item) => <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>)}<button className="nav-cart" onClick={() => { setCartOpen(true); closeMenu(); }} aria-label={`Abrir bolsa, ${cartCount} artículos`}><ShoppingBag size={17} /><span>Bolsa</span><b>{cartCount}</b></button></nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> DISEÑO COTIDIANO, LUZ INTELIGENTE</div><h1>Tu espacio.<br />Tu luz<span className="period">.</span><br /><span className="serif-word">A tu manera.</span></h1><p className="hero-intro">Lámparas de diseño impresas en 3D. Conectadas al Wi-Fi, listas para crear el ambiente que te apetece, desde el navegador de tu móvil.</p><div className="hero-actions"><a className="button button-dark" href="#tienda">Explorar la tienda <ArrowRight size={16} /></a><a href="#como-funciona" className="text-link">Así de fácil <ArrowDown size={15} /></a></div><div className="hero-proof"><span className="demo-seal"><Printer size={15} /></span><p><strong>Diseño impreso en 3D.</strong><br />Cada pieza, a su propio ritmo.</p></div></div>
          <div className="hero-visual"><img className="hero-photo" src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1600&q=90" alt="Lámpara de diseño en un ambiente doméstico" /><div className="image-note"><span className="note-number">01 / 04</span><span>Serie Nora<br />Arcilla cálida</span><ArrowRight size={17} /></div><div className="hero-stamp"><span>DISEÑO</span><span>+ WIFI</span><span>+ CALMA</span></div><div className="image-caption">OBJETOS CON LUZ PROPIA · IMAGEN DE REFERENCIA</div></div>
          <div className="hero-scroll"><span>01</span><span className="scroll-rule" /><span>DESLIZA</span></div>
        </section>

        <section className="benefits" id="ventajas" aria-label="Ventajas"><div className="benefit"><span className="benefit-icon"><Wifi size={19} /></span><div><h2>Se conecta a tu Wi-Fi</h2><p>Sin hub ni app que descargar.</p></div></div><div className="benefit"><span className="benefit-icon"><Sun size={19} /></span><div><h2>El ambiente lo eliges tú</h2><p>Intensidad, color y rutinas.</p></div></div><div className="benefit"><span className="benefit-icon"><Printer size={19} /></span><div><h2>Diseño, capa a capa</h2><p>Carcasas fabricadas en 3D.</p></div></div></section>

        <section className="collection section-wrap featured-section" id="favoritas"><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> LUZ PARA CADA RINCÓN</span><h2>Diseños destacados<span className="period">.</span></h2></div><a className="text-link collection-link" href="#tienda">Ver toda la tienda <ArrowRight size={15} /></a></div><div className="product-grid">{products.slice(0, 3).map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setActiveProduct} onAdd={addToCart} />)}</div></section>

        <section className="store-section" id="tienda"><div className="store-inner"><div className="section-heading store-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> ENCUENTRA TU LUZ</span><h2>La tienda<span className="period">.</span></h2><p>Elige una forma. Después, hazla tuya.</p></div><span className="catalog-count">{filteredProducts.length} MODELOS DEMO</span></div><div className="demo-catalog-note"><span className="demo-indicator" /><p><strong>Catálogo de demostración.</strong> Imágenes, modelos y precios son ejemplos y no corresponden a productos disponibles para compra.</p></div>
          <div className="store-controls"><label className="search-control"><Search size={16} /><input type="search" placeholder="Buscar diseño..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Buscar lámparas" /></label><label><span>Diseño</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>Todas</option><option>Sobremesa</option><option>Ambiente</option></select></label><label><span>Tamaño</span><select value={sizeFilter} onChange={(event) => setSizeFilter(event.target.value)}><option>Todos</option><option>Compacta</option><option>Grande</option></select></label><label><span>Precio</span><select value={priceFilter} onChange={(event) => setPriceFilter(event.target.value)}><option value="all">Todos</option><option value="under100">Menos de 100 €</option><option value="over100">100 € o más</option></select></label><label className="sort-control"><span>Ordenar</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Recomendados</option><option value="price-low">Precio: menor</option><option value="price-high">Precio: mayor</option></select></label></div>
          {filteredProducts.length ? <div className="product-grid store-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setActiveProduct} onAdd={addToCart} />)}</div> : <div className="no-results"><SlidersHorizontal size={22} /><p>No encontramos lámparas con esos filtros.</p><button onClick={() => { setCategory('Todas'); setSizeFilter('Todos'); setPriceFilter('all'); setSearch(''); }}>Quitar filtros</button></div>}
        </div></section>

        <section className="smart-section" id="como-funciona"><div className="smart-intro"><span className="eyebrow"><span className="eyebrow-line" /> TECNOLOGÍA SIN COMPLICACIONES</span><h2>Inteligente.<br /><span className="serif-word">Sin complicarte.</span></h2><p>La lámpara se configura desde una página web sencilla. Entras desde el móvil y tienes lo importante a mano, sin instalar nada.</p></div><div className="smart-steps"><article><span>01</span><div><h3>Conéctala</h3><p>Enchúfala y conéctate a la red Wi-Fi de casa siguiendo las instrucciones.</p></div><Wifi size={18} /></article><article><span>02</span><div><h3>Elige tu ambiente</h3><p>Regula el brillo, cambia el tono y encuentra el punto justo para cada momento.</p></div><Sun size={18} /></article><article><span>03</span><div><h3>Déjalo a tu ritmo</h3><p>Programa horarios y escenas para que la luz acompañe tus rutinas.</p></div><Check size={18} /></article></div><div className="smart-footnote">Las funciones descritas forman parte del concepto de producto; la integración domótica aún no está conectada en esta tienda de demostración.</div></section>

        <section className="process" id="estudio"><div className="process-image"><img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85" alt="Interior doméstico con iluminación de ambiente" loading="lazy" /><span className="process-image-label">DISEÑO QUE SE SIENTE EN CASA · REFERENCIA</span></div><div className="process-copy"><span className="eyebrow"><span className="eyebrow-line" /> SOBRE LÚMINA LAB</span><h2>Diseño con intención.<br /><span className="serif-word">Tecnología cercana.</span></h2><p>Creemos que los objetos conectados pueden ser sencillos y tener personalidad. Exploramos la impresión 3D para crear formas propias, personalizables y pensadas para convivir contigo.</p><a className="button button-outline" href="#ayuda">Hablemos del proyecto <ArrowRight size={16} /></a><div className="process-stat"><strong>3D<span>×</span>LED</strong><span>Diseño digital y luz<br />para el día a día.</span></div></div></section>

        <section className="trust-strip"><div><span>01</span><p><strong>Diseño cercano</strong><br />Formas para vivirlas.</p></div><div><span>02</span><p><strong>Uso sencillo</strong><br />Sin curva de aprendizaje.</p></div><div><span>03</span><p><strong>Personalizable</strong><br />Elige tono y acabado.</p></div></section>

        <section className="help-section" id="ayuda"><div className="help-copy"><span className="eyebrow"><span className="eyebrow-line" /> ESTAMOS PARA AYUDAR</span><h2>¿Una pregunta?<br /><span className="serif-word">Te leemos.</span></h2><p>Esta tienda está en fase demostrativa. Escríbenos y cuéntanos qué producto o función te gustaría ver.</p><form className="contact-form" onSubmit={submitContact}><label>Motivo<select name="topic"><option>Información general</option><option>Producto</option><option>Personalización</option><option>Ayuda con un pedido</option></select></label><label>Tu correo<input type="email" name="email" placeholder="nombre@correo.com" autoComplete="email" required /></label><label>Mensaje<textarea name="message" rows="3" placeholder="¿En qué podemos ayudarte?" required /></label><button className="button button-dark" type="submit">Preparar correo <ArrowRight size={15} /></button><span className="help-demo-note">Se abrirá tu aplicación de correo. No se guarda información en esta web.</span></form></div><div className="faq-list"><details><summary>¿Tengo que instalar una aplicación?<span>+</span></summary><p>El concepto está pensado para controlarse desde el navegador móvil, sin descargar una app. La conexión real aún no está integrada en esta demostración.</p></details><details><summary>¿Puedo regular el brillo y el color?<span>+</span></summary><p>Sí, esa es una de las funciones planteadas para las lámparas. En una versión comercial dependerá de la electrónica final de cada modelo.</p></details><details><summary>¿Cómo se fabrica cada lámpara?<span>+</span></summary><p>Las carcasas se plantean mediante impresión 3D. Los productos de esta web son ejemplos visuales, no unidades disponibles para envío.</p></details><details><summary>¿Puedo hacer un pedido desde esta página?<span>+</span></summary><p>Puedes probar el carrito, pero no se procesan compras, pagos ni pedidos. Los precios que aparecen son orientativos y demostrativos.</p></details><details><summary>¿Qué ocurre con la garantía y las devoluciones?<span>+</span></summary><p>Se definirán cuando se lance el catálogo comercial. No hay ventas activas en esta versión de muestra.</p></details></div></section>

        <section className="closing-cta"><span className="eyebrow">DISEÑO PARA TU VIDA COTIDIANA</span><h2>La buena luz<br />lo cambia <span className="serif-word">todo.</span></h2><a className="button button-light" href="#tienda">Explorar los diseños <ArrowRight size={16} /></a><span className="cta-orbit orbit-one" /><span className="cta-orbit orbit-two" /></section>
      </main>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#inicio"><span className="wordmark-symbol">l<span>.</span></span><span className="wordmark-name">LÚMINA <b>LAB</b></span></a><span className="footer-note">Luz cotidiana, pensada de otra forma.</span><div className="footer-links"><a href="#tienda">Tienda</a><a href="#como-funciona">Cómo funciona</a><a href="#ayuda">Contacto y ayuda</a><span>© 2026 Lúmina Lab · Demo</span></div></footer><div className="demo-site-disclaimer">Sitio de demostración. No se venden productos ni se procesan pagos.</div>
      {activeProduct && <ProductDialog product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={addToCart} />}
      {cartOpen && <CartDrawer items={cart} onClose={() => setCartOpen(false)} onQuantity={changeQuantity} onRemove={(lineId) => setCart((current) => current.filter((item) => item.lineId !== lineId))} />}
      {contactSent && <div className="contact-status" role="status">Se ha preparado tu mensaje en el correo predeterminado. <button onClick={() => setContactSent(false)} aria-label="Cerrar aviso">×</button></div>}
    </>
  );
}

export default App;