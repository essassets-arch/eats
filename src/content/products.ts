import { assetUrl } from './assetUrl';

export interface Product {
  slug: string;
  name: string;
  pricePaise: number;
  weightLabel: string;
  tastingNote: string;
  isBestSeller: boolean;
  inCategoryAllProducts: boolean;
  pouchImage: string;
  pdpHeroImage: string;
  flavorThumbImage: string;
  sliderBg: string;
  sliderTitleDark?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'peri-peri',
    name: 'Peri Peri',
    pricePaise: 17900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Smoky bird’s eye chilli, toasted garlic, and zesty lemon tossed over slow-roasted jumbo lotus seeds.',
    isBestSeller: true,
    inCategoryAllProducts: true,
    pouchImage: assetUrl('assets/makhana/pouch-peri-peri.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-peri-peri.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-peri-peri.jpg'),
    sliderBg: 'hsl(14, 65%, 44%)',
  },
  {
    slug: 'himalayan-pink-salt',
    name: 'Himalayan Pink Salt',
    pricePaise: 14900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Pure, crisp, lightly roasted in cold-pressed olive oil with mineral-rich pink rock salt. Fasting-friendly.',
    isBestSeller: true,
    inCategoryAllProducts: true,
    pouchImage: assetUrl('assets/makhana/pouch-pink-salt.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-pink-salt.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-pink-salt.jpg'),
    sliderBg: 'hsl(352, 34%, 76%)',
    sliderTitleDark: true,
  },
  {
    slug: 'cream-and-onion',
    name: 'Cream & Onion',
    pricePaise: 17900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Velvety cultured cream seasoning balanced with caramelized spring onion and garden chives.',
    isBestSeller: true,
    inCategoryAllProducts: true,
    pouchImage: assetUrl('assets/makhana/pouch-cream-onion.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-cream-onion.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-cream-onion.jpg'),
    sliderBg: 'hsl(104, 24%, 44%)',
  },
  {
    slug: 'pudina-mint',
    name: 'Pudina Mint',
    pricePaise: 16900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Cooling sun-dried pudina leaves, roasted cumin, and a bright hint of amchur for a crisp desi finish.',
    isBestSeller: true,
    inCategoryAllProducts: true,
    pouchImage: assetUrl('assets/makhana/pouch-pudina-mint.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-pudina-mint.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-pudina-mint.jpg'),
    sliderBg: 'hsl(148, 32%, 34%)',
  },
  {
    slug: 'tangy-tomato',
    name: 'Tangy Tomato',
    pricePaise: 16900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Sun-ripened tomato tang dusted with subtle black pepper and roasted spice warmth.',
    isBestSeller: false,
    inCategoryAllProducts: false,
    pouchImage: assetUrl('assets/makhana/pouch-tangy-tomato.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-tangy-tomato.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-tangy-tomato.jpg'),
    sliderBg: 'hsl(8, 62%, 44%)',
  },
  {
    slug: 'cheese-and-herbs',
    name: 'Cheese & Herbs',
    pricePaise: 19900,
    weightLabel: '80g Resealable Pouch',
    tastingNote: 'Rich aged cheddar notes paired with fragrant oregano, thyme, and cracked pepper.',
    isBestSeller: false,
    inCategoryAllProducts: false,
    pouchImage: assetUrl('assets/makhana/pouch-cheese-herbs.png'),
    pdpHeroImage: assetUrl('assets/makhana/pouch-cheese-herbs.png'),
    flavorThumbImage: assetUrl('assets/makhana/pouch-cheese-herbs.jpg'),
    sliderBg: 'hsl(38, 68%, 54%)',
    sliderTitleDark: true,
  },
];

export const FLAVOR_SLIDER_ORDER = [
  'peri-peri',
  'cream-and-onion',
  'pudina-mint',
  'tangy-tomato',
  'cheese-and-herbs',
  'himalayan-pink-salt',
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFlavorSliderProducts(): Product[] {
  return FLAVOR_SLIDER_ORDER.map((slug) => PRODUCTS.find((p) => p.slug === slug)!).filter(Boolean);
}

export function formatPriceInr(pricePaise: number): string {
  const rupees = pricePaise / 100;
  return Number.isInteger(rupees) ? `₹ ${rupees}` : `₹ ${rupees.toFixed(2)}`;
}
