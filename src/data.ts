import type { Product, Order } from './types';

export const products: Product[] = [
  // Sorvetes
  { id: 'p1', name: 'Sorvete no Pote', description: '1 bola de sorvete artesanal no pote', price: 6.0, category: 'Sorvetes', emoji: '🍨', bgColor: 'from-pink-200 to-rose-300', image: '/images/sorvete-pote.jpg' },
  { id: 'p2', name: 'Sorvete 2 Bolas', description: '2 bolas - escolha os sabores', price: 10.0, category: 'Sorvetes', emoji: '🍦', bgColor: 'from-purple-200 to-pink-300', image: '/images/sorvete-casquinha.jpg' },
  { id: 'p3', name: 'Sorvete 3 Bolas', description: '3 bolas - mix de sabores', price: 14.0, category: 'Sorvetes', emoji: '🍧', bgColor: 'from-indigo-200 to-purple-300', image: '/images/sorvete-casquinha.jpg' },
  { id: 'p4', name: 'Sorvete no pote', description: 'Sorvete cremoso de morango natural no pote', price: 7.0, category: 'Sorvetes', emoji: '🍓', bgColor: 'from-rose-200 to-red-300', image: '/images/sorvete-pote.jpg' },

  // Milkshakes
  { id: 'p5', name: 'Milkshake de Chocolate', description: 'Milkshake cremoso 500ml', price: 12.0, category: 'Milkshakes', emoji: '🥤', bgColor: 'from-amber-200 to-orange-300', image: '/images/milkshake-chocolate.jpg' },
  { id: 'p6', name: 'Milkshake de Morango', description: 'Milkshake de morango fresco 330ml', price: 9.0, category: 'Milkshakes', emoji: '🍓', bgColor: 'from-pink-200 to-rose-300', image: '/images/milkshake-morango.jpg' },
  { id: 'p7', name: 'Milkshake Ovomaltine', description: 'Crocância de ovomaltine 500ml', price: 13.0, category: 'Milkshakes', emoji: '🍫', bgColor: 'from-yellow-200 to-amber-300', image: '/images/milkshake-chocolate.jpg' },

  // Taças
  { id: 'p8', name: 'Taça ManiMania', description: 'Frutas, chocolate, calda e topping', price: 18.0, category: 'Taças', emoji: '🍨', bgColor: 'from-fuchsia-200 to-pink-300', image: '/images/taca-manimania.jpg' },
  { id: 'p9', name: 'Taça Chocolate Lovers', description: 'Sorvete + brownie + calda quente', price: 20.0, category: 'Taças', emoji: '🍫', bgColor: 'from-amber-200 to-yellow-300', image: '/images/taca-chocolate.jpg' },
  { id: 'p10', name: 'Taça Tropical', description: 'Frutas tropicais e sorvete de limão', price: 17.0, category: 'Taças', emoji: '🍍', bgColor: 'from-yellow-200 to-lime-300', image: '/images/taca-tropical.jpg' },

  // Tortas
  { id: 'p11', name: 'Torta de Chocolate', description: 'Fatia de torta gelada de chocolate', price: 9.0, category: 'Tortas', emoji: '🍰', bgColor: 'from-amber-200 to-orange-300', image: '/images/torta-chocolate.jpg' },
  { id: 'p12', name: 'Torta de frutas', description: 'Clássica torta gelada de frutas', price: 11.0, category: 'Tortas', emoji: '🥮', bgColor: 'from-stone-200 to-amber-200', image: '/images/torta-frutas.jpg' },

  // Combos
  { id: 'p13', name: 'Combo Família Casual', description: '2 milkshakes + 1 taça pequena', price: 28.0, category: 'Combos', emoji: '🎉', bgColor: 'from-purple-200 to-fuchsia-300', image: '/images/combo-familia.jpg' },
  { id: 'p14', name: 'Combo Família Master', description: '4 sorvetes + 2 taças + 1 torta', price: 65.0, category: 'Combos', emoji: '👨‍👩‍👧', bgColor: 'from-pink-200 to-purple-300', image: '/images/combo-familia.jpg' },
];

export const initialOrders: Order[] = [
  {
    id: '#9874',
    items: [{ product: products[0], quantity: 2 }],
    total: 18.0,
    status: 'Em progresso',
    date: '21/02/2026',
    paymentMethod: 'Pix',
  },
  {
    id: '#9873',
    items: [{ product: products[4], quantity: 2 }],
    total: 24.0,
    status: 'Em entrega',
    date: '03/03/2026',
    paymentMethod: 'Cartão',
  },
  {
    id: '#9872',
    items: [
      { product: products[7], quantity: 2 },
      { product: products[10], quantity: 1 },
    ],
    total: 33.0,
    status: 'Finalizado',
    date: '15/03/2026',
    paymentMethod: 'Dinheiro',
  },
];

export const categories: Array<{ name: string; emoji: string }> = [
  { name: 'Sorvetes', emoji: '🍨' },
  { name: 'Milkshakes', emoji: '🥤' },
  { name: 'Taças', emoji: '🍧' },
  { name: 'Tortas', emoji: '🍰' },
  { name: 'Combos', emoji: '🎉' },
];
