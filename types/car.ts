export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: {
    buy: number;
    rent: {
      daily: number;
      weekly: number;
      monthly: number;
    };
  };
  image: string;
  gallery: string[];
  specifications: {
    engine: string;
    transmission: string;
    fuel: string;
    seats: number;
    doors: number;
    mileage: string;
    color: string;
  };
  features: string[];
  description: string;
  available: boolean;
  location: string;
  category: 'economic' | 'compact' | 'luxury' | 'suv' | 'sport';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  validUntil: string;
  terms: string[];
}