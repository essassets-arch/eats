import { ASSETS } from './assets';

export interface NavLinkItem {
  label: string;
  to: string;
}

export const NAV_COLUMNS: { title: string; links: NavLinkItem[] }[] = [
  {
    title: 'Menu',
    links: [
      { label: 'Home 01', to: '/' },
      { label: 'Home 02', to: '/home-02' },
      { label: 'About 01', to: '/about-01' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Shop & Journal',
    links: [
      {
        label: 'Journal Article',
        to: '/blog-article/from-mithila-ponds-to-your-pouch-how-we-slow-roast-crunchy-makhana',
      },
      { label: 'Peri Peri Pouch', to: '/product/peri-peri' },
      { label: 'Bestsellers', to: '/category/all-products' },
    ],
  },
  {
    title: 'Pages',
    links: [
      { label: 'All Flavors', to: '/all-products' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: '404', to: '/404' },
      { label: 'Password', to: '/401' },
    ],
  },
];

export const HOME_REVIEWS = [
  {
    blurb: 'ADDICTIVELY CRUNCHY!',
    quote:
      '"Every single fox nut is jumbo-sized and crispy right to the last handful. Peri Peri has replaced potato chips at my work desk completely."',
    author: 'Priya M.',
  },
  {
    blurb: 'ZERO OIL RESIDUE',
    quote:
      '"Most packaged makhana turns chewy or leaves oil on your fingers. Eats nRoots tastes freshly roasted at home with bold real spices."',
    author: 'Rohan K.',
  },
  {
    blurb: 'BEST 5 PM CHAI SNACK',
    quote:
      '"Pudina Mint and Cream & Onion are unbeatable with evening chai. Light on the stomach and genuinely filling."',
    author: 'Ananya S.',
  },
  {
    blurb: 'PURE & CLEAN',
    quote:
      '"Himalayan Pink Salt is our family staple — even during vrat days. No palm oil, no weird aftertaste, just crisp popped lotus seeds."',
    author: 'Vikram D.',
  },
  {
    blurb: 'PERFECTLY SEASONED',
    quote:
      '"Cheese & Herbs actually tastes like real cheddar and oregano instead of salty yellow dust. My kids finish a pouch in ten minutes."',
    author: 'Meera N.',
  },
  {
    blurb: 'BETTER THAN CHIPS',
    quote:
      '"Bold Indian flavors without the fried heaviness. I keep all six pouches stocked in our pantry for movie nights and travel."',
    author: 'Kabir R.',
  },
];

export const HOME_BENEFIT_PILLS = [
  {
    label: 'SLOW-ROASTED, NEVER FRIED',
    detail: 'Gently tumbled over slow heat for a crisp, airy snap without frying grease.',
    positive: true,
  },
  {
    label: 'HIGH IN PLANT PROTEIN',
    detail: 'Naturally rich in clean plant protein and light fiber for steady everyday energy.',
    positive: true,
  },
  {
    label: 'NO PALM OIL',
    detail: 'Zero refined palm oils or heavy residue.',
    positive: false,
  },
  {
    label: 'NO ARTIFICIAL FLAVORS',
    detail: 'Tossed only in real whole-ground Indian spices.',
    positive: false,
  },
  {
    label: 'NO PRESERVATIVES',
    detail: 'Sealed fresh in airtight pouches right after roasting.',
    positive: false,
  },
];

export const HOME02_DRIP_BENEFITS = [
  { line1: '0g', line2: 'Trans Fat' },
  { line1: 'NO', line2: 'Palm Oil' },
  { line1: '110', line2: 'Calories' },
  { line1: '9g', line2: 'Protein' },
];

export const PDP_DRIP_BENEFITS = [
  { line1: '0g', line2: 'Trans Fat' },
  { line1: 'NO', line2: 'Palm Oil' },
  { line1: '110', line2: 'Calories' },
  { line1: '9g', line2: 'Protein' },
  { line1: '5g', line2: 'Fiber' },
  { line1: '100%', line2: 'Natural' },
];

export const HOME02_COMPARISON_ROWS = [
  'Slow-roasted, never fried',
  'Zero palm oil',
  'High in plant protein',
  'Gluten-free & light',
  'Rich in dietary fiber',
  'Real Indian whole spices',
];

export const HOME02_TESTIMONIALS = [
  {
    quote:
      '"This makhana is ridiculously crisp with zero oiliness. Peri Peri is my 4 PM lifesaver between client calls."',
    name: 'Aarav Patel',
    location: 'Mumbai, MH',
    avatar: ASSETS.avatars[0],
  },
  {
    quote:
      '"I have tried at least ten roasted makhana brands, and Eats nRoots wins hands down on crunch and uniform jumbo size."',
    name: 'Neha Sharma',
    location: 'Bengaluru, KA',
    avatar: ASSETS.avatars[1],
  },
  {
    quote:
      '"Grab a pouch from the pantry and go. No frying smell, no guilt—just clean, deeply flavorful fox nuts."',
    name: 'Kavya Joshi',
    location: 'Pune, MH',
    avatar: ASSETS.avatars[2],
  },
  {
    quote:
      '"Every pouch tastes freshly roasted from top to bottom. The resealable zip actually keeps the crunch locked in."',
    name: 'Siddharth Rao',
    location: 'Hyderabad, TS',
    avatar: ASSETS.avatars[3],
  },
  {
    quote:
      '"Tangy Tomato and Pudina Mint vanished on our road trip to Udaipur. Already ordered the monthly 6-pack box."',
    name: 'Dev Mehta',
    location: 'Ahmedabad, GJ',
    avatar: ASSETS.avatars[4],
  },
];

export const ABOUT_STATS = [
  { number: '120+', label: 'Mithila farm partners' },
  { number: '50k+', label: 'Pouches crunched' },
  { number: '85', label: 'Boutique grocers & cafés' },
  { number: '30+', label: 'Indian cities delivered' },
];

export const ABOUT_TIMELINE = [
  {
    title: 'The Pond',
    body: 'Every batch starts in the freshwater lotus ponds of Mithila, Bihar—home to the world’s finest GI-tagged makhana harvests.',
    image: ASSETS.aboutTimelineImages[0],
  },
  {
    title: 'Sun-Drying',
    body: 'Freshly harvested black lotus seeds are washed and sun-dried naturally under open skies until moisture reaches the ideal popping balance.',
    image: ASSETS.aboutTimelineImages[1],
  },
  {
    title: 'Hand-Popping',
    body: 'Master artisans roast the seeds in cast-iron pans and pop each kernel by hand with wooden mallets into snowy-white puffed fox nuts.',
    image: ASSETS.aboutTimelineImages[2],
  },
  {
    title: 'Jumbo Grading',
    body: 'We hand-sieve every lot to pick only 5+ Suta jumbo kernels—skipping shriveled or burnt pieces so every bite pops cleanly.',
    image: ASSETS.aboutTimelineImages[3],
  },
  {
    title: 'Slow Roasting',
    body: 'Instead of deep-frying in cheap palm oil, we slow-roast in small temperature-controlled batches with pure olive oil and real Indian spices.',
    image: ASSETS.aboutTimelineImages[4],
  },
  {
    title: 'Your Pouch',
    body: 'Nitrogen-flushed and sealed in matte moisture-lock pouches within minutes of seasoning, preserving peak crunch till the very last handful.',
    image: ASSETS.aboutTimelineImages[5],
  },
];

export const SHARED_FAQS = [
  {
    question: 'What is makhana (fox nuts)?',
    answer:
      'Makhana—also known as fox nuts or popped lotus seeds—is an ancient Indian superfood harvested from Euryale ferox aquatic plants in Mithila, Bihar. Naturally gluten-free, low-calorie, and rich in plant protein and antioxidants.',
  },
  {
    question: 'How is Eats nRoots roasted?',
    answer:
      'We slow-roast hand-selected jumbo 5+ Suta kernels in small batches using a light mist of cold-pressed olive oil and stone-ground Indian spices—never deep-fried and never touched by palm oil.',
  },
  {
    question: 'Is your makhana healthy compared to chips or popcorn?',
    answer:
      'Yes. Roasted makhana delivers roughly 110 calories and 9g of plant protein per serving with zero trans fat, low glycemic index, and no hard unpopped hulls like popcorn.',
  },
  {
    question: 'Are there any preservatives, MSG, or palm oil?',
    answer:
      'Zero palm oil, zero artificial colors, zero MSG, and zero synthetic preservatives. Every spice blend is crafted from real chillies, Himalayan pink salt, dried pudina, tomatoes, and cultured cheese.',
  },
  {
    question: 'Which flavors are vrat (fasting) friendly?',
    answer:
      'Our Himalayan Pink Salt makhana is roasted solely with pure oil and sendha namak (rock salt), making it ideal for Navratri and everyday fasting.',
  },
  {
    question: 'How do I keep my makhana crunchy after opening?',
    answer:
      'Every Eats nRoots pouch includes a heavy-duty moisture-lock zip seal. Squeeze out excess air and zip tightly after snacking to maintain crispness for up to 10 days.',
  },
  {
    question: 'Where do you source your fox nuts?',
    answer:
      'We partner directly with over 120 farming families across Darbhanga and Madhubani in Bihar to ensure fair farm-gate pricing and consistent jumbo kernel quality.',
  },
  {
    question: 'Can I subscribe for a monthly snack box?',
    answer:
      'Yes! Pick our curated 6-flavor Assorted Snack Box or build your own monthly mix so your pantry never runs out of clean evening crunch.',
  },
  {
    question: 'How fast is delivery across India?',
    answer:
      'Orders dispatch within 24 hours from our roastery and reach metro cities in 2–3 days and pan-India pin codes in 3–5 business days.',
  },
];

export const PDP_MARQUEE_ITEMS = [
  'NEVER FRIED',
  'ZERO PALM OIL',
  '9G PLANT PROTEIN',
  'MITHILA JUMBO GRADE',
  'GLUTEN FREE',
  'SLOW ROASTED',
];
