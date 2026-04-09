import { Product } from '@/components/product-card'

export const categories = [
  'Helados Artesanales',
  'Copería',
  'Postres',
  'Batidos',
  'Waffles/Crepes',
  'Jugos',
  'Limonadas',
  'Cafetería',
  'Bollería',
  'Bebidas',
  'Churros',
  'Promociones',
]

export const allProducts: Product[] = [
  // Helados Artesanales
  {
    id: 'helado-vainilla',
    name: 'Helado de Vainilla Artesanal',
    description: 'Cremoso helado de vainilla natural con trozos de vainilla bourbon',
    category: 'Helados Artesanales',
    price: '$4.50',
    image: '/images/helado-vainilla.jpg',
    featured: true,
  },
  {
    id: 'helado-chocolate',
    name: 'Helado de Chocolate Belga',
    description: 'Intenso sabor a chocolate con cacao premium importado',
    category: 'Helados Artesanales',
    price: '$4.50',
    image: '/images/helado-chocolate.jpg',
    featured: true,
  },
  {
    id: 'helado-fresa',
    name: 'Helado de Fresa Natural',
    description: 'Hecho con fresas frescas y naturales, sin colorantes',
    category: 'Helados Artesanales',
    price: '$4.50',
    image: '/images/helado-fresa.jpg',
    featured: true,
  },
  {
    id: 'helado-menta',
    name: 'Menta con Chips de Chocolate',
    description: 'Refrescante menta con chips de chocolate negro',
    category: 'Helados Artesanales',
    price: '$4.50',
    image: '/images/helado-menta.jpg',
  },
  {
    id: 'helado-pistache',
    name: 'Pistache Siciliano',
    description: 'Auténtico sabor a pistache con trozos naturales',
    category: 'Helados Artesanales',
    price: '$5.00',
    image: '/images/helado-pistache.jpg',
  },
  {
    id: 'helado-dulce-leche',
    name: 'Dulce de Leche Argentino',
    description: 'Cremoso dulce de leche con remolinos caramelizados',
    category: 'Helados Artesanales',
    price: '$4.75',
    image: '/images/helado-dulce-leche.jpg',
  },

  // Copería
  {
    id: 'copa-oreo',
    name: 'Copa Oreo Dream',
    description: 'Helado de vainilla con galletas Oreo, crema y salsa de chocolate',
    category: 'Copería',
    price: '$6.50',
    image: '/images/copa-oreo.jpg',
    badge: 'Popular',
  },
  {
    id: 'copa-brownie',
    name: 'Copa Brownie Explosion',
    description: 'Brownie caliente, helado de chocolate, nueces y caramelo',
    category: 'Copería',
    price: '$7.00',
    image: '/images/copa-brownie.jpg',
  },
  {
    id: 'copa-frutas',
    name: 'Copa Tropical',
    description: 'Helado de coco con frutas frescas de temporada',
    category: 'Copería',
    price: '$6.00',
    image: '/images/copa-frutas.jpg',
  },

  // Postres
  {
    id: 'tiramisu',
    name: 'Tiramisú Italiano',
    description: 'Clásico postre italiano con café y mascarpone',
    category: 'Postres',
    price: '$5.50',
    image: '/images/tiramisu.jpg',
  },
  {
    id: 'cheesecake',
    name: 'Cheesecake de Frutos Rojos',
    description: 'Suave cheesecake con coulis de frutos del bosque',
    category: 'Postres',
    price: '$5.00',
    image: '/images/cheesecake.jpg',
  },

  // Batidos
  {
    id: 'batido-fresa',
    name: 'Batido de Fresa',
    description: 'Fresas naturales con leche y un toque de vainilla',
    category: 'Batidos',
    price: '$4.00',
    image: '/images/batido-fresa.jpg',
  },
  {
    id: 'batido-oreo',
    name: 'Batido Oreo',
    description: 'Cremoso batido con galletas Oreo molidas',
    category: 'Batidos',
    price: '$4.50',
    image: '/images/batido-oreo.jpg',
  },

  // Waffles/Crepes
  {
    id: 'waffle-nutella',
    name: 'Waffle con Nutella',
    description: 'Waffle recién hecho con Nutella y fresas',
    category: 'Waffles/Crepes',
    price: '$6.00',
    image: '/images/waffle-nutella.jpg',
  },
  {
    id: 'crepe-dulce-leche',
    name: 'Crepe de Dulce de Leche',
    description: 'Crepe relleno de dulce de leche y banano',
    category: 'Waffles/Crepes',
    price: '$5.50',
    image: '/images/crepe-dulce.jpg',
  },

  // Jugos
  {
    id: 'jugo-naranja',
    name: 'Jugo de Naranja Natural',
    description: 'Exprimido al momento, 100% natural',
    category: 'Jugos',
    price: '$3.50',
    image: '/images/jugo-naranja.jpg',
  },

  // Limonadas
  {
    id: 'limonada-natural',
    name: 'Limonada Natural',
    description: 'Refrescante limonada con limones frescos',
    category: 'Limonadas',
    price: '$3.00',
    image: '/images/limonada.jpg',
  },
  {
    id: 'limonada-fresa',
    name: 'Limonada de Fresa',
    description: 'Limonada con fresas naturales y hierbabuena',
    category: 'Limonadas',
    price: '$3.50',
    image: '/images/limonada-fresa.jpg',
  },

  // Cafetería
  {
    id: 'cafe-latte',
    name: 'Café Latte',
    description: 'Espresso con leche vaporizada',
    category: 'Cafetería',
    price: '$3.50',
    image: '/images/cafe-latte.jpg',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Espresso con espuma de leche perfecta',
    category: 'Cafetería',
    price: '$3.50',
    image: '/images/cappuccino.jpg',
  },
  {
    id: 'cafe-frio',
    name: 'Café Frío',
    description: 'Café helado con leche y jarabe de vainilla',
    category: 'Cafetería',
    price: '$4.00',
    image: '/images/cafe-frio.jpg',
  },

  // Bollería
  {
    id: 'croissant',
    name: 'Croissant de Mantequilla',
    description: 'Croissant francés recién horneado',
    category: 'Bollería',
    price: '$2.50',
    image: '/images/croissant.jpg',
  },
  {
    id: 'muffin-chocolate',
    name: 'Muffin de Chocolate',
    description: 'Esponjoso muffin con chips de chocolate',
    category: 'Bollería',
    price: '$2.75',
    image: '/images/muffin.jpg',
  },

  // Churros
  {
    id: 'churros-clasicos',
    name: 'Churros Clásicos',
    description: 'Churros crujientes con azúcar y canela',
    category: 'Churros',
    price: '$4.00',
    image: '/images/churros.jpg',
  },
  {
    id: 'churros-rellenos',
    name: 'Churros Rellenos',
    description: 'Churros rellenos de dulce de leche o chocolate',
    category: 'Churros',
    price: '$5.00',
    image: '/images/churros-rellenos.jpg',
  },

  // Bebidas
  {
    id: 'te-helado',
    name: 'Té Helado',
    description: 'Té negro helado con limón',
    category: 'Bebidas',
    price: '$2.50',
    image: '/images/te-helado.jpg',
  },

  // Promociones
  {
    id: 'promo-duo',
    name: 'Dúo Helado + Bebida',
    description: '2 bolas de helado + bebida a elección',
    category: 'Promociones',
    price: '$6.00',
    image: '/images/promo-duo.jpg',
    badge: 'Oferta',
  },
  {
    id: 'promo-familiar',
    name: 'Pack Familiar',
    description: '1 litro de helado + 4 conos',
    category: 'Promociones',
    price: '$15.00',
    image: '/images/promo-familiar.jpg',
    badge: 'Oferta',
  },
]

export const topProducts = allProducts.filter((p) => p.featured)

export const getProductsByCategory = (category: string) =>
  allProducts.filter((p) => p.category === category)

export const getProductById = (id: string) =>
  allProducts.find((p) => p.id === id)
