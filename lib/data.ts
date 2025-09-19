import { Car, BlogPost, Promotion } from '@/types/car';

export const cars: Car[] = [
  {
    id: '1',
    name: 'BMW Série 3',
    brand: 'BMW',
    model: 'Série 3',
    year: 2023,
    price: {
      buy: 450000,
      rent: {
        daily: 150,
        weekly: 900,
        monthly: 3500
      }
    },
    image: '/assets/images/hilux1.jpg',
    gallery: [
      'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg',
      'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg',
      'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg'
    ],
    specifications: {
      engine: '2.0L TwinPower Turbo',
      transmission: 'Automatique 8 vitesses',
      fuel: 'Essence',
      seats: 5,
      doors: 4,
      mileage: '6.5L/100km',
      color: 'Noir'
    },
    features: [
      'Climatisation automatique',
      'Navigation GPS',
      'Caméra de recul',
      'Sièges en cuir',
      'Bluetooth',
      'USB/AUX',
      'Freinage d\'urgence',
      'Régulateur de vitesse'
    ],
    description: 'La BMW Série 3 combine performance et élégance. Parfaite pour les déplacements professionnels ou les voyages en famille.',
    available: true,
    location: 'Dakar, Sénégal',
    category: 'luxury'
  },
  {
    id: '2',
    name: 'Toyota Camry',
    brand: 'Toyota',
    model: 'Camry',
    year: 2022,
    price: {
      buy: 280000,
      rent: {
        daily: 80,
        weekly: 480,
        monthly: 1800
      }
    },
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg',
    gallery: [
      'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg',
      'https://images.pexels.com/photos/305070/pexels-photo-305070.jpeg',
      'https://images.pexels.com/photos/393999/pexels-photo-393999.jpeg'
    ],
    specifications: {
      engine: '2.5L 4 cylindres',
      transmission: 'Automatique CVT',
      fuel: 'Essence',
      seats: 5,
      doors: 4,
      mileage: '7.2L/100km',
      color: 'Blanc'
    },
    features: [
      'Climatisation',
      'Radio/CD',
      'Verrouillage centralisé',
      'Direction assistée',
      'Vitres électriques',
      'Airbags multiples',
      'ABS',
      'Système de sécurité'
    ],
    description: 'La Toyota Camry est reconnue pour sa fiabilité et son confort. Idéale pour tous vos déplacements quotidiens.',
    available: true,
    location: 'Thiès, Sénégal',
    category: 'compact'
  },
  {
    id: '3',
    name: 'Mercedes GLE',
    brand: 'Mercedes-Benz',
    model: 'GLE',
    year: 2023,
    price: {
      buy: 750000,
      rent: {
        daily: 250,
        weekly: 1500,
        monthly: 5800
      }
    },
    image: 'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg',
    gallery: [
      'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg',
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg',
      'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg'
    ],
    specifications: {
      engine: '3.0L V6 Turbo',
      transmission: 'Automatique 9G-TRONIC',
      fuel: 'Essence',
      seats: 7,
      doors: 5,
      mileage: '9.2L/100km',
      color: 'Gris métallisé'
    },
    features: [
      'Traction intégrale 4MATIC',
      'Système MBUX',
      'Toit panoramique',
      'Sièges massants',
      'Système audio Burmester',
      'Caméra 360°',
      'Assistant de stationnement',
      'Conduite semi-autonome'
    ],
    description: 'Le Mercedes GLE offre le summum du luxe et de la technologie. Parfait pour les occasions spéciales et les longs voyages.',
    available: true,
    location: 'Dakar, Sénégal',
    category: 'suv'
  },
  {
    id: '4',
    name: 'Hyundai i10',
    brand: 'Hyundai',
    model: 'i10',
    year: 2021,
    price: {
      buy: 120000,
      rent: {
        daily: 45,
        weekly: 270,
        monthly: 1000
      }
    },
    image: 'https://images.pexels.com/photos/386009/pexels-photo-386009.jpeg',
    gallery: [
      'https://images.pexels.com/photos/386009/pexels-photo-386009.jpeg',
      'https://images.pexels.com/photos/173007/pexels-photo-173007.jpeg',
      'https://images.pexels.com/photos/305070/pexels-photo-305070.jpeg'
    ],
    specifications: {
      engine: '1.0L 3 cylindres',
      transmission: 'Manuelle 5 vitesses',
      fuel: 'Essence',
      seats: 4,
      doors: 3,
      mileage: '4.8L/100km',
      color: 'Rouge'
    },
    features: [
      'Climatisation manuelle',
      'Radio Bluetooth',
      'Vitres électriques avant',
      'Direction assistée',
      'Verrouillage centralisé',
      'Airbags frontaux',
      'ABS',
      'Port USB'
    ],
    description: 'La Hyundai i10 est parfaite pour la ville. Économique, maniable et idéale pour les jeunes conducteurs.',
    available: true,
    location: 'Saint-Louis, Sénégal',
    category: 'economic'
  },
  {
    id: '5',
    name: 'Ford Mustang',
    brand: 'Ford',
    model: 'Mustang',
    year: 2023,
    price: {
      buy: 650000,
      rent: {
        daily: 200,
        weekly: 1200,
        monthly: 4500
      }
    },
    image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg',
    gallery: [
      'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg',
      'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg',
      'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg'
    ],
    specifications: {
      engine: '5.0L V8',
      transmission: 'Automatique 10 vitesses',
      fuel: 'Essence',
      seats: 4,
      doors: 2,
      mileage: '12.5L/100km',
      color: 'Jaune'
    },
    features: [
      'Système SYNC 4',
      'Écran tactile 12"',
      'Sièges sport Recaro',
      'Système audio premium',
      'Modes de conduite',
      'Caméra de recul',
      'Contrôle de traction',
      'Launch control'
    ],
    description: 'La Ford Mustang incarne la puissance américaine. Une voiture de sport emblématique pour les passionnés.',
    available: true,
    location: 'Dakar, Sénégal',
    category: 'sport'
  },
  {
    id: '6',
    name: 'Nissan X-Trail',
    brand: 'Nissan',
    model: 'X-Trail',
    year: 2022,
    price: {
      buy: 320000,
      rent: {
        daily: 100,
        weekly: 600,
        monthly: 2200
      }
    },
    image: 'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg',
    gallery: [
      'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg',
      'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg',
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg'
    ],
    specifications: {
      engine: '2.5L 4 cylindres',
      transmission: 'CVT',
      fuel: 'Essence',
      seats: 7,
      doors: 5,
      mileage: '8.1L/100km',
      color: 'Bleu'
    },
    features: [
      'Traction intégrale',
      'Climatisation tri-zone',
      'Écran tactile 9"',
      'Caméras 360°',
      'Détection angles morts',
      'Aide au stationnement',
      'Régulateur adaptatif',
      'Sièges modulables'
    ],
    description: 'Le Nissan X-Trail combine polyvalence et confort familial. Parfait pour les aventures en famille.',
    available: true,
    location: 'Kaolack, Sénégal',
    category: 'suv'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Guide d\'achat : Comment choisir votre première voiture',
    excerpt: 'Découvrez nos conseils pour faire le bon choix lors de l\'achat de votre première voiture.',
    content: 'L\'achat d\'une première voiture est une étape importante...',
    image: 'https://images.pexels.com/photos/1077785/pexels-photo-1077785.jpeg',
    author: 'Marie Diallo',
    date: '2024-01-15',
    readTime: '5 min',
    tags: ['Guide', 'Achat', 'Conseils']
  },
  {
    id: '2',
    title: 'Entretien automobile : Les gestes essentiels',
    excerpt: 'Apprenez les bases de l\'entretien pour prolonger la vie de votre véhicule.',
    content: 'Un entretien régulier est crucial pour la longévité de votre voiture...',
    image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg',
    author: 'Amadou Sow',
    date: '2024-01-10',
    readTime: '7 min',
    tags: ['Entretien', 'Maintenance', 'DIY']
  },
  {
    id: '3',
    title: 'Location vs Achat : Quelle option choisir ?',
    excerpt: 'Analyse comparative entre la location et l\'achat pour vous aider à décider.',
    content: 'Le choix entre louer et acheter dépend de plusieurs facteurs...',
    image: 'https://images.pexels.com/photos/919073/pexels-photo-919073.jpeg',
    author: 'Fatou Ndiaye',
    date: '2024-01-05',
    readTime: '6 min',
    tags: ['Location', 'Achat', 'Comparaison']
  }
];

export const promotions: Promotion[] = [
  {
    id: '1',
    title: 'Offre Spéciale Nouvel An',
    description: 'Profitez de 20% de réduction sur toutes les locations de plus de 7 jours',
    discount: '-20%',
    image: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg',
    validUntil: '31 janvier 2024',
    terms: [
      'Valable sur les réservations de 7 jours minimum',
      'Non cumulable avec d\'autres offres',
      'Réservation jusqu\'au 31 janvier 2024'
    ]
  },
  {
    id: '2',
    title: 'Pack Familial',
    description: 'SUV 7 places avec siège auto inclus - Tarif préférentiel',
    discount: 'Siège auto offert',
    image: 'https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg',
    validUntil: '28 février 2024',
    terms: [
      'Siège auto inclus gratuitement',
      'Valable pour les SUV 7 places',
      'Sur présentation du permis de conduire'
    ]
  },
  {
    id: '3',
    title: 'Première Location',
    description: 'Obtenez 15% de réduction sur votre première location avec nous',
    discount: '-15%',
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg',
    validUntil: '31 mars 2024',
    terms: [
      'Valable pour les nouveaux clients uniquement',
      'Code promo : PREMIERE15',
      'Une seule utilisation par client'
    ]
  }
];