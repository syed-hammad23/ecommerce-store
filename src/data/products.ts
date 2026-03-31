export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Fresh Ocean Breeze',
    price: 12.99,
    description: 'A refreshing body spray with cool ocean notes and citrus undertones.',
    image: 'https://images.pexels.com/photos/12114941/pexels-photo-12114941.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 2,
    name: 'Midnight Musk',
    price: 14.99,
    description: 'Seductive and mysterious scent with deep musk and vanilla notes.',
    image: 'https://images.pexels.com/photos/13964075/pexels-photo-13964075.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 3,
    name: 'Citrus Energy',
    price: 11.99,
    description: 'Energizing blend of fresh citrus fruits and green notes.',
    image: 'https://images.pexels.com/photos/33537130/pexels-photo-33537130.png?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 4,
    name: 'Floral Romance',
    price: 13.99,
    description: 'Romantic floral scent with rose, jasmine, and soft musk.',
    image: 'https://images.pexels.com/photos/29022734/pexels-photo-29022734.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 5,
    name: 'Sport Fresh',
    price: 10.99,
    description: 'Clean, sporty scent perfect for active lifestyles.',
    image: 'https://images.pexels.com/photos/30723567/pexels-photo-30723567.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 6,
    name: 'Exotic Spice',
    price: 15.99,
    description: 'Bold and exotic with cinnamon, clove, and amber notes.',
    image: 'https://images.pexels.com/photos/14151834/pexels-photo-14151834.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];