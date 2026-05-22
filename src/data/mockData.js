export const STORES = [
  { id: '1', name: 'Amazon', code: 'AM', category: 'Marketplace', eta: '5-7 j', color: '#F3B34C' },
  { id: '2', name: 'Zara', code: 'ZR', category: 'Mode', eta: '6-9 j', color: '#1F2937' },
  { id: '3', name: 'H&M', code: 'HM', category: 'Mode', eta: '5-8 j', color: '#C35151' },
  { id: '4', name: 'Decathlon', code: 'DC', category: 'Sport', eta: '7-10 j', color: '#3370FF' },
  { id: '5', name: 'Adidas', code: 'AD', category: 'Sneakers', eta: '6-8 j', color: '#111827' },
  { id: '6', name: 'Nike', code: 'NK', category: 'Performance', eta: '6-8 j', color: '#A23A2A' },
];

export const PRODUCT_CATALOG = [
  {
    id: 'p1',
    name: 'Selection capsule',
    price: 50,
    oldPrice: 64,
    rating: 4.8,
    reviews: 126,
    tag: 'Best seller',
    shipping: 'Expedition 48h',
  },
  {
    id: 'p2',
    name: 'Edition voyage',
    price: 65,
    oldPrice: 79,
    rating: 4.7,
    reviews: 88,
    tag: 'Nouveau',
    shipping: 'Stock limite',
  },
  {
    id: 'p3',
    name: 'Best seller',
    price: 80,
    oldPrice: 99,
    rating: 4.9,
    reviews: 214,
    tag: 'Top note',
    shipping: 'Livraison rapide',
  },
  {
    id: 'p4',
    name: 'Serie premium',
    price: 95,
    oldPrice: 120,
    rating: 4.6,
    reviews: 64,
    tag: 'Premium',
    shipping: 'Inclut douanes',
  },
];

export const CATEGORY_PILLS = ['Mode', 'Maison', 'Sport', 'Tech', 'Sneakers'];

export const SERVICE_BENEFITS = [
  { title: 'Douanes incluses', description: 'Le prix final reste compréhensible avant validation.' },
  { title: 'Paiement local', description: 'Plus rassurant pour les utilisateurs peu familiers avec les paiements internationaux.' },
  { title: 'Support WhatsApp', description: 'Accès rapide à une aide humaine pendant le parcours.' },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aicha',
    location: 'Nouakchott',
    quote: 'Le prix total est clair et la livraison est beaucoup plus simple que sur les sites européens.',
  },
  {
    id: 't2',
    name: 'Mohamed',
    location: 'Nouadhibou',
    quote: 'La commande a été suivie étape par étape. C est ce qui donne confiance.',
  },
];

export const ORDER_STEPS = ['Paiement recu', 'Achat confirme', 'Transit entrepot', 'Livraison finale'];
