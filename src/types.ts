/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductDetail {
  fabric: string;
  care: string;
  origin: string;
  fit: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  hoverImage: string;
  description: string;
  collectionId: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  details: ProductDetail;
  isPedestalFeatured?: boolean;
  pedestalAngleImages?: string[]; // Multiple high-res photos for 360-degree rotation view
}

export interface Collection {
  id: string;
  name: string;
  season: string;
  tagline: string;
  description: string;
  coverImage: string;
  modelImage: string;
  modelName: string;
  themeClass: string; // Tailwind colors
}

export interface CartItem {
  id: string; // Unique combination of product ID, size, and color
  product: Product;
  size: string;
  color: { name: string; hex: string };
  quantity: number;
}

export interface StorySlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  align: 'left' | 'right' | 'center';
  accentText: string;
}
