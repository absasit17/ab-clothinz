/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Collection, StorySlide } from '../types';

export const COLLECTIONS: Collection[] = [
  {
    id: 'eternel-monolith',
    name: 'ÉTERNEL MONOLITH',
    season: 'AUTUMN / WINTER 2026',
    tagline: 'Sculptured weight. Architectural warmth. Timeless presence.',
    description: 'A study in stark silhouettes, raw wool weights, and architectural structures designed to integrate seamlessly with the modern landscape.',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200',
    modelImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1200',
    modelName: 'Saskia van der Heide',
    themeClass: 'from-zinc-900 via-neutral-900 to-black',
  },
  {
    id: 'aura-lumineuse',
    name: "L'AURA LUMINEUSE",
    season: 'SPRING / SUMMER 2026',
    tagline: 'Fluid light. Pure transparency. Weightless drape.',
    description: 'Constructed from premium Italian organza, liquid silk, and laser-precise detailing. Designed to capture and refract the essence of summer glare.',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200',
    modelImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    modelName: 'Evelyn Sterling',
    themeClass: 'from-neutral-900 via-stone-900 to-neutral-950',
  },
  {
    id: 'vanguard-shadow',
    name: 'VANGUARD SHADOW',
    season: 'LIMITED COUTURE 2026',
    tagline: 'Futuristic silhouettes. Tech-infused luxury. Avant-garde.',
    description: 'A daring hybrid of utilitarian structural design and high-end artisanal hand-finishing, utilizing matte memory fabrics and liquid vulcanized textures.',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
    modelImage: 'https://images.unsplash.com/photo-1549060263-237cb043ab04?auto=format&fit=crop&q=80&w=1200',
    modelName: 'Zane Malakai',
    themeClass: 'from-neutral-950 via-zinc-950 to-black',
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'monolith-wool-coat',
    name: 'Monolithic Wool Coat',
    price: 2450,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    description: 'An architectural double-breasted overcoat, hand-tailored from 100% recycled heavy-weight Mongolian wool. Features drop-shoulder proportions, structured hidden-seam side pockets, and an oversized minimalist lapel.',
    collectionId: 'eternel-monolith',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#0a0a0a' },
      { name: 'Stone Grey', hex: '#52525b' },
      { name: 'Warm Taupe', hex: '#78716c' }
    ],
    details: {
      fabric: '100% Mongolian Heavy Wool (820 gsm)',
      care: 'Dry Clean Only, Professional Pressing Preferred',
      origin: 'Handmade in Milan, Italy',
      fit: 'Oversized silhouette, standard size for slouchy aesthetic'
    }
  },
  {
    id: 'asymmetric-silk-dress',
    name: 'Asymmetric Drape Dress',
    price: 1890,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'Crafted from fluid Mulberry liquid silk, this dress features an intricate hand-draped bias cut, asymmetric sleeve construction, and a delicate raw-edge hemline that floats elegantly as you move.',
    collectionId: 'aura-lumineuse',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Alabaster White', hex: '#fafaf9' },
      { name: 'Champagne Gold', hex: '#e2d3b4' },
      { name: 'Rose Quartz', hex: '#fbcfe8' }
    ],
    details: {
      fabric: '100% Organic Mulberry Liquid Silk',
      care: 'Hand Wash Cold or Eco-Dry Clean',
      origin: 'Sourced and Tailored in Lyon, France',
      fit: 'True to size, body-skimming bias cut'
    }
  },
  {
    id: 'structured-blazer',
    name: 'Structured Silhouette Blazer',
    price: 1650,
    category: 'Suits',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    description: 'An immaculate sharp-shoulder single-breasted blazer with fully structured inner canvasing. Tailored from fine British virgin wool with deep internal pockets and invisible magnetic closures.',
    collectionId: 'eternel-monolith',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Charcoal', hex: '#1c1917' },
      { name: 'Chalk White', hex: '#f5f5f4' }
    ],
    details: {
      fabric: '95% Virgin Wool, 5% Elastane; Lining: 100% Cupro',
      care: 'Dry Clean Only, Steam Refresh',
      origin: 'Tailored in Savile Row, London',
      fit: 'Sharp razor shoulders, sculpted waist'
    }
  },
  {
    id: 'vanguard-leather-trench',
    name: 'Vanguard Leather Trench',
    price: 3200,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate avant-garde centerpiece. Cut from full-grain supple lambskin leather that has been treated with a custom matte wash. Features heavy-duty matte metal hardware, fully adjustable raw-edged modular collar straps, and an expandable back windbreak flap.',
    collectionId: 'vanguard-shadow',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Matte Obsidian', hex: '#0f172a' },
      { name: 'Vintage Oxblood', hex: '#451a03' }
    ],
    details: {
      fabric: '100% Full-Grain Supple Italian Lambskin Leather',
      care: 'Specialist Leather Cleaning Only',
      origin: 'Finished in Florence, Italy',
      fit: 'Relaxed structure, belt adjustable waist'
    },
    isPedestalFeatured: true,
    pedestalAngleImages: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'obsidian-oversized-hoodie',
    name: 'Obsidian Hooded Sweater',
    price: 850,
    category: 'Sweaters',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
    description: 'An ultra-heavy dense cotton loopback fleece hoodie. Cut with dramatic wide sleeves, drop shoulder geometry, structured dual-layer hood (no drawstrings), and finished with sleek raw-edge ribbing.',
    collectionId: 'vanguard-shadow',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Carbon Black', hex: '#09090b' },
      { name: 'Mist', hex: '#cbd5e1' }
    ],
    details: {
      fabric: '100% Long-Staple Giza Cotton Loopback (550 gsm)',
      care: 'Machine Wash Cold, Hang Dry',
      origin: 'Milled and Sewn in Tokyo, Japan',
      fit: 'Extreme oversized, cropped body length'
    }
  },
  {
    id: 'eternel-cashmere-knit',
    name: 'Éternel Cashmere Ribbed Knit',
    price: 1100,
    category: 'Sweaters',
    image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    description: 'Luxuriously chunky yet incredibly lightweight, this high-neck ribbed knit is spun from pure Grade-A Himalayan cashmere. Features a tailored raglan sleeve and subtle distressing at cuffs and collar.',
    collectionId: 'eternel-monolith',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ivory Cream', hex: '#fafaf9' },
      { name: 'Desert Sand', hex: '#d6d3d1' },
      { name: 'Choke Black', hex: '#18181b' }
    ],
    details: {
      fabric: '100% Grade-A Himalayan Cashmere (12-Gauge)',
      care: 'Hand Wash Cold or Professional Dry Clean',
      origin: 'Knit in Kathmandu, Nepal',
      fit: 'Slouchy, long sleeves, relaxed neck'
    }
  }
];

export const STORY_SLIDES: StorySlide[] = [
  {
    id: 1,
    title: 'THE ARCHITECTURAL MIND',
    subtitle: 'THE BEGINNING OF FORM',
    description: 'At AB Clothinz, we look at clothes not as simple fabrics, but as architectural envelopes for the human form. Every drape, panel, and seam is measured to reflect sculptural truth.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200',
    align: 'left',
    accentText: 'FORM'
  },
  {
    id: 2,
    title: 'SACRED CRAFTSMANSHIP',
    subtitle: 'THE Milan & Savile Row standard',
    description: 'We cooperate exclusively with historic, family-owned workshops in Italy and England. Our processes defy modern timelines, dedicating up to 120 hours to a single coat.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    align: 'right',
    accentText: 'CRAFT'
  },
  {
    id: 3,
    title: 'THE FUTURE OF APPAREL',
    subtitle: 'COUTURE MEETS FUTURE TECH',
    description: 'Blending high-end materials with tech-infused fabrics—matte water-repellent systems, carbon fibers, and memory fabrics that change silhouette based on temperature.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    align: 'left',
    accentText: 'FUTURE'
  }
];
