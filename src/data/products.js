export const finishes = [
  { name: 'Arcilla', color: '#bd7957' },
  { name: 'Salvia', color: '#9da992' },
  { name: 'Marfil', color: '#e8e2d4' },
  { name: 'Grafito', color: '#414642' },
];

const sizes = [
  { name: 'Compacta', delta: -10 },
  { name: 'Estándar', delta: 0 },
];

export const products = [
  { id: 'nora', name: 'Nora', category: 'Sobremesa', label: 'LA FAVORITA', price: 89, sizeLabel: '27 cm', description: 'Una silueta suave para bajar el ritmo. Luz cálida, intensidad regulable y un acabado con textura impresa.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85'], finishes, sizes, tags: ['Orgánica', 'Sobremesa'] },
  { id: 'olmo', name: 'Olmo', category: 'Ambiente', label: 'LUZ INDIRECTA', price: 119, sizeLabel: '32 cm', description: 'Una presencia discreta que baña la pared con luz indirecta. Diseñada para rincones de lectura y sobremesas largas.', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85&sat=-35'], finishes, sizes, tags: ['Minimal', 'Ambiente'] },
  { id: 'mila', name: 'Mila', category: 'Sobremesa', label: 'FORMA ESCULTÓRICA', price: 99, sizeLabel: '25 cm', description: 'Pequeña escultura durante el día; luz de compañía al caer la tarde. Cada capa deja ver cómo está hecha.', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85'], finishes, sizes, tags: ['Escultural', 'Sobremesa'] },
  { id: 'vera', name: 'Vera', category: 'Ambiente', label: 'NUEVO DISEÑO', price: 139, sizeLabel: '36 cm', description: 'Volumen ligero y luz envolvente. Una pieza protagonista para dar otra atmósfera al salón.', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85'], finishes, sizes, tags: ['Orgánica', 'Ambiente'] },
];

export const formatPrice = (amount) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);