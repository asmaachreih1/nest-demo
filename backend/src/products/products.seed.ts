import { Product } from './products.service';

export const productsSeed: Omit<Product, 'id'>[] = [
  {
    name: 'Radiance Serum',
    description: 'Vitamin C infused serum for a daily natural glow.',
    price: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Hydrating Mist',
    description: 'Refreshing botanicals to lock in moisture.',
    price: 25.00,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Night Repair Cream',
    description: 'Wake up to rejuvenated, plump and healthy skin.',
    price: 55.00,
    imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Purifying Cleanser',
    description: 'Gentle everyday facial cleanser for all skin types.',
    price: 20.00,
    imageUrl: 'https://images.unsplash.com/photo-1556228720-192a982e5661?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  }
];
