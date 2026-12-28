export type ProductCategory = 'All' | 'T-Shirts' | 'Hoodies' | 'Jackets' | 'Accessories';

export interface Product {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  currency: string;
  description: string;
  sizes: string[];
  colors: string[];
  images: string[];
  featured: boolean;
  checkoutUrl: string;
  material?: string;
  fit?: string;
}

export interface WishlistItem {
  id: string;
  selectedColor: string;
  selectedSize: string;
  addedAt: number;
}
