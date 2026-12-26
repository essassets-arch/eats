import { ASSETS } from './assets';

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  heroImage: string;
  sections: {
    heading: string;
    paragraphs: string[];
    quote?: string;
    bullets?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'from-mithila-ponds-to-your-pouch-how-we-slow-roast-crunchy-makhana',
    category: 'Craft & Sourcing',
    title: 'From Mithila Ponds to Your Pouch: How We Slow-Roast Crunchy Makhana',
    subtitle:
      'Inside the traditional harvest, jumbo 5+ Suta grading, and small-batch spice roasting behind every crisp handful of Eats nRoots.',
    heroImage: ASSETS.blogHero1,
    sections: [
      {
        heading: 'Rooted in the Freshwater Ponds of Bihar',
        paragraphs: [
          'Over 85% of the world’s makhana grows in the calm freshwater ponds of Mithila—stretching across Darbhanga, Madhubani, and Saharsa. Harvesting fox nuts is one of India’s most skilled agricultural crafts, passed down through generations.',
          'Once seeds are collected from the pond beds, they are sun-dried carefully and roasted in cast-iron pans before being popped by hand into airy white spheres.',
        ],
        quote:
          '“Great makhana cannot be rushed. Patience in drying and slow roasting is what turns a humble lotus seed into an unforgettable crunch.”',
      },
      {
        heading: 'Why Jumbo Grading Matters',
        paragraphs: [
          'Not all fox nuts roast evenly. Smaller, dense seeds often stay chewy in the center. We hand-sieve every incoming harvest and keep only 5+ Suta jumbo kernels—light, porous, and quick to absorb spice blends evenly.',
        ],
        bullets: [
          '100% direct-sourced from 120+ Mithila farming families',
          'Slow-roasted in controlled small batches—never flash-fried',
          'Tossed warm with stone-ground Peri Peri, Pudina, and Pink Salt',
        ],
      },
      {
        heading: 'Sealed Fresh for Maximum Crunch',
        paragraphs: [
          'Moisture is the enemy of crisp fox nuts. Within minutes of tumbling in real Indian spices, each batch is sealed in a matte nitrogen-flushed stand-up pouch so it snaps cleanly whether you open it in Mumbai monsoons or Delhi summers.',
        ],
      },
    ],
  },
  {
    slug: 'why-roasted-makhana-beats-fried-chips-every-single-evening',
    category: 'Nutrition',
    title: 'Why Roasted Makhana Beats Fried Chips—And Keeps 5 PM Cravings Guilt-Free',
    subtitle:
      'Comparing calories, palm oil, glycemic balance, and satiety between slow-roasted fox nuts and conventional packaged snacks.',
    heroImage: ASSETS.blogHero2,
    sections: [
      {
        heading: 'The 5 PM Snacking Trap',
        paragraphs: [
          'Most evening snacks force an unfair tradeoff: deep-fried namkeen and chips that leave you sluggish, or bland health bars that feel like a chore. Slow-roasted makhana bridges both worlds with real savory satisfaction.',
          'Because fox nuts are naturally low in saturated fat and carry a gentle glycemic profile, they curb afternoon hunger without triggering an energy crash.',
        ],
        quote:
          '“Clean snacking only works when you actually look forward to opening the pouch every evening.”',
      },
      {
        heading: 'What Sets Eats nRoots Apart',
        paragraphs: [
          'Read the back of most supermarket snack packs and refined palmolein oil tops the ingredient list. We ban palm oil completely, pairing cold-pressed oil with recognizable kitchen spices.',
        ],
        bullets: [
          'Only ~110 calories per serving with 9g plant protein',
          'Zero trans fat, zero cholesterol, and naturally gluten-free',
          'Six bold desi and gourmet flavors built for Indian palates',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
