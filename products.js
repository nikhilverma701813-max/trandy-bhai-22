/**
 * ==========================================================================
 * TRENDYBHAI22 — CONFIGURABLE STORE DATA & SAMPLE PRODUCT CATALOG
 * ==========================================================================
 *
 * HOW TO CONFIGURE THIS STORE:
 * 1. Update `STORE_CONFIG` below with your real shop address, phone number,
 *    WhatsApp number (country code + digits, e.g. "91XXXXXXXXXX"), opening
 *    hours, and Google Maps embed/directions URLs.
 * 2. Update `SAMPLE_PRODUCTS` with your actual product names, INR prices,
 *    sizes, colours, fabric details, and local image paths inside `images/`.
 *
 * IMPORTANT NOTE:
 * All products, prices, and offer cards in this file are editable SAMPLE
 * catalog items for store promotion and lookbook presentation. Confirm live
 * stock and final in-store pricing via WhatsApp or in person at the shop.
 * ==========================================================================
 */

const STORE_CONFIG = {
  brandName: 'Trendybhai22',
  tagline: "Discover the Latest in Men's Fashion.",
  heroHeadline: 'DEFINE YOUR STYLE.',
  instagramHandle: '@trendybhai22_solan',
  instagramUrl: 'https://www.instagram.com/trendybhai22_solan/',

  // WHATSAPP CONFIGURATION:
  // Country code + 10-digit mobile number (digits only)
  whatsappNumber: '919882803921',

  // PHYSICAL STORE CONTACT & LOCATION:
  phoneDisplay: '+91 98828 03921',
  phoneHref: '+919882803921',
  emailDisplay: '[Configure Store Email in js/products.js]',

  addressLine1: '2nd Floor, Anand Complex',
  addressLine2: 'Mall Road, Lawi Khurd',
  cityStatePin: 'Solan, Himachal Pradesh 173212',
  openingHours: '[Opening Days & Timings — Update in js/products.js]',

  // STORE RATING:
  ratingValue: '4.9',
  ratingCount: '55',

  // GOOGLE MAPS:
  mapEmbedUrl:
    'https://maps.google.com/maps?q=2nd+Floor,+Anand+Complex,+Mall+Road,+Lawi+Khurd,+Solan,+Himachal+Pradesh+173212&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Trendybhai22+2nd+Floor+Anand+Complex+Mall+Road+Lawi+Khurd+Solan+Himachal+Pradesh+173212',

  // EDITABLE ANNOUNCEMENT BAR MESSAGES:
  announcements: [
    {
      tag: 'NEW DROP',
      text: 'Fresh seasonal jackets, embroidered hoodies & relaxed streetwear now showcased.',
      linkLabel: 'Explore New Arrivals',
      linkHref: 'new-arrivals.html'
    },
    {
      tag: 'WHATSAPP DESK',
      text: 'Enquire directly on WhatsApp (+91 98828 03921) for real-time in-store size & colour availability.',
      linkLabel: 'Enquire Now',
      linkHref: '#whatsapp-enquiry'
    },
    {
      tag: 'VISIT IN-STORE',
      text: 'Visit us at 2nd Floor, Anand Complex, Mall Road, Solan — Rated 4.9★ (55 Reviews).',
      linkLabel: 'Store Details',
      linkHref: 'contact.html#store-location'
    }
  ],

  // EDITABLE SAMPLE IN-STORE OFFERS (Configure with real store promotions):
  specialOffers: [
    {
      tag: 'SAMPLE OFFER 01',
      title: 'Weekend Styling Combos',
      description: 'Configurable multi-piece outfit pairing offer (e.g., Shirt + Denim or Hoodie + Cargo). Ask on WhatsApp for active store deals.'
    },
    {
      tag: 'SAMPLE OFFER 02',
      title: 'Festive & Occasion Edits',
      description: 'Configurable seasonal discounts on formal blazers and ethnic kurta sets when booked for in-store trial.'
    },
    {
      tag: 'SAMPLE OFFER 03',
      title: 'Priority WhatsApp Piece Hold',
      description: 'Reserve your preferred size on WhatsApp before stepping into the store for a quick try-on.'
    },
    {
      tag: 'SAMPLE OFFER 04',
      title: 'Fresh Drop Early Access',
      description: 'Configurable VIP walk-in preview for new jacket, streetwear knit, and limited graphic drops.'
    }
  ]
};

/**
 * All 10 Men's Fashion Categories
 */
const PRODUCT_CATEGORIES = [
  {
    slug: 'casual-shirts',
    name: 'Casual Shirts',
    tagline: 'Linen weaves, Cuban collars & overshirts',
    image: 'images/cat-casual-shirt.jpg'
  },
  {
    slug: 't-shirts',
    name: 'T-Shirts',
    tagline: 'Raglan graphic tees & structured crew necks',
    image: 'images/tshirt-hollywood-5pack.jpg'
  },
  {
    slug: 'oversized-t-shirts',
    name: 'Oversized T-Shirts',
    tagline: '260 GSM drop-shoulder boxy & long-sleeve tees',
    image: 'images/tshirt-enfants-3pack.jpg'
  },
  {
    slug: 'jeans',
    name: 'Jeans',
    tagline: 'Baggy wide-leg, graphic streetwear & multi-wash denim',
    image: 'images/jeans-multiwash-stack.jpg'
  },
  {
    slug: 'trousers',
    name: 'Trousers',
    tagline: 'Pleated wide-leg & tailored smart chinos',
    image: 'images/cat-trousers.jpg'
  },
  {
    slug: 'hoodies',
    name: 'Hoodies',
    tagline: 'Embroidered fleece & graphic street pullovers',
    image: 'images/hoodie-perrobco-black.jpg'
  },
  {
    slug: 'jackets',
    name: 'Jackets',
    tagline: 'Moto racing, varsity crests & layered outerwear',
    image: 'images/jacket-racing-navy.jpg'
  },
  {
    slug: 'formal-wear',
    name: 'Formal Wear',
    tagline: 'Sharp modern blazers & evening tailoring',
    image: 'images/cat-formal-wear.jpg'
  },
  {
    slug: 'ethnic-wear',
    name: 'Ethnic Wear',
    tagline: 'Contemporary bandhgalas & festive kurtas',
    image: 'images/cat-ethnic-wear.jpg'
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Chronographs, belts, caps & statement frames',
    image: 'images/cat-accessories.jpg'
  }
];

/**
 * Sample Product Catalog (Clearly Editable Names, INR Prices, Sizes & Colours)
 * Note: Sample items for promotional catalog display; confirm exact store stock via WhatsApp.
 */
const SAMPLE_PRODUCTS = [
  {
    id: 'tb-cwoe-racing-jacket',
    name: 'CWOE July 98 Moto Racing Jacket (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 3599,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colours: [
      { name: 'Navy / Ivory', hex: '#1E2A44' },
      { name: 'Crimson Red / White', hex: '#B81D24' },
      { name: 'Jet Black / White', hex: '#171717' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/jacket-racing-navy.jpg',
      'images/jacket-racing-red.jpg',
      'images/jacket-racing-back-98.jpg'
    ],
    description:
      'Sample motorsport-inspired panelled streetwear jacket featuring stand snap collar, embroidered shoulder crests, zip chest pockets, and bold "98" back race graphics.',
    fabric: {
      material: 'Heavy Faux-Leather & Twill Race Panels',
      weight: '430 GSM Lined Outerwear',
      fit: 'Structured Boxy Moto Cut',
      care: 'Wipe clean or dry clean'
    }
  },
  {
    id: 'tb-enfants-oversized-tee',
    name: 'Enfants Editorial Long-Sleeve Oversized Tee (Sample)',
    category: 'oversized-t-shirts',
    categoryLabel: 'Oversized T-Shirts',
    price: 1299,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Jet Black / Orange', hex: '#171717' },
      { name: 'Ivory Cream / Red', hex: '#EFE8D8' },
      { name: 'Cocoa / Emerald', hex: '#5D403D' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/tshirt-enfants-3pack.jpg',
      'images/tshirt-enfants-duo.jpg'
    ],
    description:
      'Sample drop-shoulder long-sleeve oversized tee featuring distressed graphic front print, typography down the sleeve, and heavyweight combed cotton drape.',
    fabric: {
      material: '100% Super-Combed Cotton Jersey',
      weight: '260 GSM Heavy Jersey',
      fit: 'Oversized Long-Sleeve',
      care: 'Cold wash inside out'
    }
  },
  {
    id: 'tb-hollywood-raglan-tee',
    name: 'Hollywood USA Eagle Raglan Waffle Tee (Sample)',
    category: 't-shirts',
    categoryLabel: 'T-Shirts',
    price: 1199,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory / Black Sleeve', hex: '#EFECE3' },
      { name: 'Crimson / Cream', hex: '#C61C29' },
      { name: 'Charcoal / Cream', hex: '#525458' },
      { name: 'Espresso / Sand', hex: '#634737' },
      { name: 'Black / Ivory', hex: '#171717' }
    ],
    badges: ['New Arrival', 'Bestseller'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/tshirt-hollywood-5pack.jpg',
      'images/tshirt-hollywood-red.jpg',
      'images/tshirt-hollywood-cream.jpg'
    ],
    description:
      'Sample contrast-sleeve raglan thermal waffle tee featuring Old English chest typography, eagle artwork, and Gothic lettering along the sleeves.',
    fabric: {
      material: '100% Textured Waffle Cotton',
      weight: '250 GSM Thermal Knit',
      fit: 'Relaxed Raglan Street Fit',
      care: 'Machine wash cold'
    }
  },
  {
    id: 'tb-conquer-pinstripe-tee',
    name: 'Together We Conquer Pinstripe Oversized Tee (Sample)',
    category: 'oversized-t-shirts',
    categoryLabel: 'Oversized T-Shirts',
    price: 1249,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory / Cobalt', hex: '#EFEBE1' },
      { name: 'Ivory / Maroon', hex: '#61333B' },
      { name: 'Black / Cyan', hex: '#141517' },
      { name: 'Black / Silver', hex: '#262628' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: false,
    isBestseller: false,
    images: [
      'images/tshirt-pinstripe-4pack.jpg'
    ],
    description:
      'Sample all-over pinstripe drop-shoulder long-sleeve tee accented with splatter ink crest motifs and bold diagonal chest-to-sleeve typography.',
    fabric: {
      material: '100% Combed Jersey Cotton',
      weight: '245 GSM Soft Drape',
      fit: 'Oversized Boxy Cut',
      care: 'Cold wash inside out'
    }
  },
  {
    id: 'tb-memory-textured-tee',
    name: 'Memory Crinkle-Textured Dove Raglan Tee (Sample)',
    category: 'oversized-t-shirts',
    categoryLabel: 'Oversized T-Shirts',
    price: 1349,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory / Black Sleeve', hex: '#ECE7DC' },
      { name: 'Black / Ivory Sleeve', hex: '#171717' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/tshirt-memory-textured.jpg'
    ],
    description:
      'Sample crinkle-ribbed cotton raglan tee uniting monochrome dove & crimson rose collage artwork with contrast sleeve panels.',
    fabric: {
      material: '100% Textured Crinkle-Rib Cotton',
      weight: '260 GSM Architectural Knit',
      fit: 'Relaxed Drop-Shoulder',
      care: 'Gentle cold wash'
    }
  },
  {
    id: 'tb-layered-varsity-jeans',
    name: 'Double-Layer Raw-Hem Varsity 75 Wide Jeans (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 2299,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Vintage Wash Blue / Jet Black', hex: '#38567A' },
      { name: 'Raw Hem Contrast', hex: '#171717' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jeans-layered-varsity-1.jpg',
      'images/jeans-layered-varsity-2.jpg',
      'images/jeans-layered-varsity-3.jpg'
    ],
    description:
      'Sample wide-leg streetwear denim crafted with an asymmetrical frayed-hem blue denim upper layered over black athletic-striped varsity "75" lower panels.',
    fabric: {
      material: '100% Heavy Cotton Street Denim',
      weight: '13 oz Multi-Panel Weave',
      fit: 'Baggy Wide-Leg Street Fit',
      care: 'Cold wash inside out, line dry'
    }
  },
  {
    id: 'tb-multiwash-baggy-jeans',
    name: 'Multi-Wash Baggy Wide-Leg Denim Collection (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 1899,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Ice Sky Blue', hex: '#7FA9D0' },
      { name: 'Olive Tint Wash', hex: '#545B4D' },
      { name: 'Charcoal Black', hex: '#232426' },
      { name: 'Rust Tint Indigo', hex: '#4B453F' }
    ],
    badges: ['New Arrival', 'Bestseller'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/jeans-multiwash-stack.jpg',
      'images/store-interior-counter.webp',
      'images/cat-jeans.jpg'
    ],
    description:
      'Sample signature store baggy jeans available across ice blue, vintage indigo, charcoal, and acid-tinted washes with relaxed everyday drape.',
    fabric: {
      material: '100% Non-Stretch Vintage Twill Denim',
      weight: '13.5 oz Washed Cotton',
      fit: 'Relaxed Baggy Straight',
      care: 'Cold machine wash separately'
    }
  },
  {
    id: 'tb-varsity-crest-jacket',
    name: 'RHU Crest Varsity Leather-Sleeve Jacket (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 3499,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colours: [
      { name: 'Jet Black / Ivory', hex: '#171717' },
      { name: 'Charcoal', hex: '#3B3B39' }
    ],
    badges: ['New Arrival', 'Bestseller'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/jacket-varsity-crest.webp',
      'images/lookbook-varsity-model.webp',
      'images/store-rack-streetwear.webp'
    ],
    description:
      'Sample outerwear silhouette featuring bold chenille crest embroidery, faux-leather contrast sleeves, striped rib-knit cuffs, and snap-button front placket. Ideal for layered evening streetwear looks.',
    fabric: {
      material: 'Heavy Wool-Blend Body / PU Sleeves',
      weight: '420 GSM Quilted Lining',
      fit: 'Relaxed Boxy Varsity Fit',
      care: 'Dry clean or spot clean gently'
    }
  },
  {
    id: 'tb-dragon-sleeve-hoodie',
    name: 'Embroidered Dragon Sleeve Fleece Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2199,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Obsidian Black', hex: '#171717' },
      { name: 'Gold Thread Edition', hex: '#C6922C' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/hoodie-dragon-black.webp',
      'images/store-wall-sweatshirts.webp'
    ],
    description:
      'Sample heavyweight streetwear hoodie highlighted by intricate multi-colour dragon embroidery running down both sleeves and hood motif. Built for structured drape and everyday comfort.',
    fabric: {
      material: '85% Combed Cotton / 15% Poly Fleece',
      weight: '380 GSM Brushed Interior',
      fit: 'Drop-Shoulder Relaxed Fit',
      care: 'Cold gentle wash inside out'
    }
  },
  {
    id: 'tb-olive-linen-overshirt',
    name: 'Textured Olive Linen-Cotton Overshirt (Sample)',
    category: 'casual-shirts',
    categoryLabel: 'Casual Shirts',
    price: 1699,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Olive Charcoal', hex: '#4C5043' },
      { name: 'Slate Navy', hex: '#2B3442' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: false,
    isBestseller: true,
    images: [
      'images/cat-casual-shirt.jpg',
      'images/hero-editorial.jpg'
    ],
    description:
      'Sample breathable linen-cotton casual shirt styled with dual utility chest pockets and horn-tone buttons. Wear solo or layered unbuttoned over a heavyweight crew tee.',
    fabric: {
      material: '55% European Linen / 45% Cotton',
      weight: '195 GSM Textured Slub',
      fit: 'Tailored Relaxed Cut',
      care: 'Machine wash cold, steam press'
    }
  },
  {
    id: 'tb-boxy-heavyweight-tee',
    name: '260 GSM Boxy Drop-Shoulder Oversized Tee (Sample)',
    category: 'oversized-t-shirts',
    categoryLabel: 'Oversized T-Shirts',
    price: 999,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: [
      { name: 'Matte Black', hex: '#171717' },
      { name: 'Ivory Sand', hex: '#E8E2D4' }
    ],
    badges: ['Bestseller', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/cat-oversized-tee.jpg',
      'images/cat-tshirt.jpg'
    ],
    description:
      'Sample ultra-clean boxy oversized t-shirt engineered with a high ribbed collar and structured heavy jersey fabric that holds its crisp architectural shape all day.',
    fabric: {
      material: '100% Super-Combed French Terry Cotton',
      weight: '260 GSM Heavy Jersey',
      fit: 'Boxy Oversized Drop-Shoulder',
      care: 'Wash cold with similar colours'
    }
  },
  {
    id: 'tb-camo-utility-bomber',
    name: 'Urban Camo Graphic Utility Bomber (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 2999,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Arctic Camo', hex: '#8A8E91' },
      { name: 'Stealth Black', hex: '#1C1C1C' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jacket-camo-bomber.webp',
      'images/store-display-jerseys.webp'
    ],
    description:
      'Sample statement zip-up bomber jacket crafted with raw-edge industrial woven patches, ribbed collar and cuffs, and monochrome camouflage twill.',
    fabric: {
      material: 'Cotton Twill Shell / Satin Lining',
      weight: '340 GSM Mid-Weight',
      fit: 'Cropped Streetwear Bomber',
      care: 'Spot clean or dry clean'
    }
  },
  {
    id: 'tb-vintage-indigo-denim',
    name: 'Vintage Wash Straight-Fit Selvedge Jeans (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 1999,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Vintage Indigo', hex: '#284569' },
      { name: 'Washed Charcoal', hex: '#393B40' }
    ],
    badges: ['Bestseller'],
    isNewArrival: false,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/cat-jeans.jpg',
      'images/store-mannequins-showcase.webp'
    ],
    description:
      'Sample straight-relaxed denim featuring subtle whiskering, tobacco contrast stitching, and rugged raw-hem character tailored for sneakers or boots.',
    fabric: {
      material: '99% Ring-Spun Cotton / 1% Elastane',
      weight: '13.5 oz Mid-Heavy Denim',
      fit: 'Relaxed Straight Leg',
      care: 'Wash infrequently in cold water'
    }
  },
  {
    id: 'tb-pleated-tailored-trousers',
    name: 'Double-Pleated Architectural Trousers (Sample)',
    category: 'trousers',
    categoryLabel: 'Trousers',
    price: 1899,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Charcoal Slate', hex: '#363636' },
      { name: 'Warm Sand', hex: '#CBB99C' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: false,
    isBestseller: true,
    images: [
      'images/cat-trousers.jpg',
      'images/hero-editorial.jpg'
    ],
    description:
      'Sample sharp double-pleated trousers offering effortless fluid drape from waist to hem. Pairs seamlessly with polo knits, crisp tees, or tailored blazers.',
    fabric: {
      material: '70% Poly-Viscose / 28% Wool / 2% Lycra',
      weight: '270 GSM Suiting Twill',
      fit: 'Relaxed Tapered Pleat',
      care: 'Dry clean or gentle cold wash'
    }
  },
  {
    id: 'tb-ivory-crew-tshirt',
    name: 'Essential Combed Cotton Crew T-Shirt (Sample)',
    category: 't-shirts',
    categoryLabel: 'T-Shirts',
    price: 799,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory Sand', hex: '#EAE3D2' },
      { name: 'Midnight Black', hex: '#171717' },
      { name: 'Stone Grey', hex: '#8F8F8B' }
    ],
    badges: ['Bestseller'],
    isNewArrival: false,
    isTrending: false,
    isBestseller: true,
    images: [
      'images/cat-tshirt.jpg',
      'images/store-rack-streetwear.webp'
    ],
    description:
      'Sample wardrobe foundation crew-neck t-shirt with bio-washed smooth handfeel and tailored shoulder seams built for solo wear or under jackets.',
    fabric: {
      material: '100% Bio-Washed Supima-Blend Cotton',
      weight: '210 GSM Breathable Jersey',
      fit: 'Modern Tailored Regular',
      care: 'Machine wash cold, dry flat'
    }
  },
  {
    id: 'tb-charcoal-formal-blazer',
    name: 'Noir Tailored Two-Button Blazer Suit (Sample)',
    category: 'formal-wear',
    categoryLabel: 'Formal Wear',
    price: 4999,
    sizes: ['38', '40', '42', '44'],
    colours: [
      { name: 'Matte Charcoal', hex: '#232322' },
      { name: 'Jet Black', hex: '#171717' }
    ],
    badges: ['Bestseller'],
    isNewArrival: false,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/cat-formal-wear.jpg',
      'images/cat-trousers.jpg'
    ],
    description:
      'Sample precision-cut formal blazer featuring crisp notch lapels, structured shoulder padding, and clean monochrome drape for receptions, business events, and formal dinners.',
    fabric: {
      material: 'Fine Italian-Blend Worsted Suiting',
      weight: '290 GSM All-Season Twill',
      fit: 'Structured Slim Tailored',
      care: 'Dry clean only'
    }
  },
  {
    id: 'tb-bandhgala-kurta-set',
    name: 'Textured Bandhgala Jacket & Ivory Kurta Set (Sample)',
    category: 'ethnic-wear',
    categoryLabel: 'Ethnic Wear',
    price: 3899,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: [
      { name: 'Charcoal / Ivory', hex: '#262624' },
      { name: 'Midnight Navy', hex: '#1F2A3C' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/cat-ethnic-wear.jpg',
      'images/cat-formal-wear.jpg'
    ],
    description:
      'Sample contemporary festive ethnic ensemble pairing a textured charcoal Nehru bandhgala jacket with a breathable ivory cotton-silk kurta for weddings and celebrations.',
    fabric: {
      material: 'Raw Silk-Cotton Blend Jacket / Cotton-Silk Kurta',
      weight: '280 GSM Structured Weave',
      fit: 'Modern Classic Indian Fit',
      care: 'Dry clean recommended'
    }
  },
  {
    id: 'tb-denim-colorblock-hoodie-jacket',
    name: 'Colorblock Denim Hooded Street Jacket (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 2799,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Ice Denim / Crimson / Black', hex: '#C83B66' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jacket-denim-colorblock.webp',
      'images/store-rack-streetwear.webp'
    ],
    description:
      'Sample multi-panel hooded denim jacket uniting washed grey denim body panels with bold colourblock nylon sleeves and graphic athletic typography.',
    fabric: {
      material: 'Washed Cotton Denim & Matte Taslan Panels',
      weight: '360 GSM Layered Weight',
      fit: 'Oversized Street Jacket',
      care: 'Gentle cold hand wash'
    }
  },
  {
    id: 'tb-distressed-bear-knit',
    name: 'Sage Distressed Graphic Knit Pullover (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 1849,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Frost Sage', hex: '#C8CFC8' },
      { name: 'Charcoal Contrast', hex: '#1F1F1E' }
    ],
    badges: ['Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/sweater-knit-bear.webp',
      'images/store-wall-sweatshirts.webp'
    ],
    description:
      'Sample heavyweight jacquard knit sweater finished with raw frayed hem & cuff distressing and bold back-knit bear motif.',
    fabric: {
      material: '100% Chunky Acrylic-Cotton Jacquard Knit',
      weight: '450 GSM Heavy Knit',
      fit: 'Dropped Boxy Knit',
      care: 'Hand wash cold, dry flat'
    }
  },
  {
    id: 'tb-gothic-script-hoodie',
    name: 'Multi-Shade Gothic Script Street Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 1799,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Jet Black', hex: '#171717' },
      { name: 'Mustard Gold', hex: '#E6A61C' },
      { name: 'Crimson Red', hex: '#C81E2B' },
      { name: 'Teal Cyan', hex: '#0097A7' }
    ],
    badges: ['Bestseller'],
    isNewArrival: false,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/hoodie-gothic-collection.webp',
      'images/store-wall-sweatshirts.webp'
    ],
    description:
      'Sample vibrant colourway pullover hoodies stocked in bold seasonal shades with crisp Gothic hood and chest print graphics.',
    fabric: {
      material: 'Cotton-Rich Loopback Fleece',
      weight: '340 GSM All-Season',
      fit: 'Relaxed Street Fit',
      care: 'Machine wash cold inside out'
    }
  },
  {
    id: 'tb-boho-patchwork-zip-hoodie',
    name: 'Artisan Sun-Motif Patchwork Zip Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2299,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Earth Teal Patchwork', hex: '#3A7D8C' },
      { name: 'Sunset Multi-Patch', hex: '#B9463E' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: false,
    isBestseller: false,
    images: [
      'images/hoodie-patchwork-duo.webp',
      'images/store-interior-counter.webp'
    ],
    description:
      'Sample Himalayan-inspired stonewashed cotton patchwork zip hoodie lined with soft fleece interior and hand-stamped block motifs.',
    fabric: {
      material: 'Stonewashed Cotton Shell / Fleece Lining',
      weight: '410 GSM Winter Layer',
      fit: 'Comfortable Relaxed Cut',
      care: 'Cold hand wash separately'
    }
  },
  {
    id: 'tb-striped-utility-shirt',
    name: 'Monochrome Stripe Dual-Pocket Overshirt (Sample)',
    category: 'casual-shirts',
    categoryLabel: 'Casual Shirts',
    price: 1499,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory / Espresso Stripe', hex: '#442D2E' },
      { name: 'Jet Black', hex: '#171717' }
    ],
    badges: ['Trending'],
    isNewArrival: false,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/store-mannequins-showcase.webp',
      'images/store-exterior-front.webp'
    ],
    description:
      'Sample contrast-pocket striped street shirt seen on our storefront showcase. Effortless layered open over tees or buttoned neatly with straight-fit denim.',
    fabric: {
      material: '100% Brushed Twill Cotton',
      weight: '220 GSM Crisp Weave',
      fit: 'Relaxed Urban Cut',
      care: 'Machine wash cold'
    }
  },
  {
    id: 'tb-signature-accessory-edit',
    name: 'Matte Chrono, Leather Belt & Frame Set (Sample)',
    category: 'accessories',
    categoryLabel: 'Accessories',
    price: 1299,
    sizes: ['One Size'],
    colours: [
      { name: 'Stealth Black / Espresso', hex: '#2B211B' }
    ],
    badges: ['Bestseller'],
    isNewArrival: false,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/cat-accessories.jpg',
      'images/store-interior-counter.webp'
    ],
    description:
      'Sample finishing accessory curation featuring matte black minimalist timepieces, genuine leather belts, caps, and tinted statement eyewear available at our glass display counter.',
    fabric: {
      material: 'Stainless Steel / Full-Grain Leather / Acetate',
      weight: 'In-Store Counter Curation',
      fit: 'Adjustable Standard Sizing',
      care: 'Wipe dry with soft microfiber cloth'
    }
  },
  {
    id: 'tb-camo-varsity-jeans',
    name: 'Camo Varsity 75 Graphic Wide-Leg Jeans (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 2399,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Woodland Camo / Charcoal', hex: '#4D5247' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jeans-camo-varsity.jpg',
      'images/store-display-jerseys.webp'
    ],
    description:
      'Sample statement baggy camo denim printed with "Boston 76", "Brooklyn Varsity 75", and athletic stripe graphics.',
    fabric: {
      material: '100% Printed Twill Denim',
      weight: '12.8 oz Street Weight',
      fit: 'Ultra-Wide Baggy Fit',
      care: 'Gentle cold wash inside out'
    }
  },
  {
    id: 'tb-camo-rock-jeans',
    name: 'Camo Rock Patch Graphic Baggy Jeans (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 2499,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Dark Camo Multi-Print', hex: '#3D4039' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jeans-camo-rock-1.jpg',
      'images/jeans-camo-rock-2.jpg'
    ],
    description:
      'Sample all-over graphic camouflage wide-leg jeans featuring distressed rock band typography, striped track accents, and relaxed street volume.',
    fabric: {
      material: '100% Heavy Printed Cotton Denim',
      weight: '13 oz Twill',
      fit: 'Oversized Wide-Leg',
      care: 'Hand wash cold or delicate cycle'
    }
  },
  {
    id: 'tb-sports-patchwork-jeans',
    name: 'Bleached Sports Patchwork Baggy Jeans (Sample)',
    category: 'jeans',
    categoryLabel: 'Jeans',
    price: 2449,
    sizes: ['28', '30', '32', '34', '36'],
    colours: [
      { name: 'Amber Bleach / Varsity Multi', hex: '#9D6D2D' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jeans-sports-patchwork.jpg',
      'images/store-mannequins-showcase.webp'
    ],
    description:
      'Sample bleached amber-and-black distressed baggy jeans accented with bold varsity numbers and stitched hockey-inspired hem panels.',
    fabric: {
      material: '100% Heavyweight Washed Denim',
      weight: '13.5 oz Multi-Tone Wash',
      fit: 'Baggy Skate / Street Fit',
      care: 'Cold wash inside out'
    }
  },
  {
    id: 'tb-perrobco-fleece-hoodie',
    name: 'Perrobco Clandestine Heavy Fleece Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2299,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Jet Black / Emerald', hex: '#141414' }
    ],
    badges: ['New Arrival', 'Bestseller'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/hoodie-perrobco-black.jpg',
      'images/hoodie-vault-flatlay.jpg'
    ],
    description:
      'Sample heavyweight obsidian streetwear hoodie highlighted by bold chest script typography and emerald-green sleeve prints.',
    fabric: {
      material: '90% Combed Cotton / 10% Poly Fleece',
      weight: '400 GSM Heavy Loopback',
      fit: 'Drop-Shoulder Boxy Street Fit',
      care: 'Cold wash inside out'
    }
  },
  {
    id: 'tb-eyes-of-life-hoodie',
    name: 'Eyes of Life Cream Drop-Shoulder Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2149,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Ivory Cream', hex: '#EDE6D4' },
      { name: 'Jet Black', hex: '#171717' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/hoodie-eyes-cream.jpg',
      'images/hoodie-vault-flatlay.jpg'
    ],
    description:
      'Sample warm cream heavyweight fleece pullover featuring expressive distressed ink artwork across the chest and oversized kangaroo pocket.',
    fabric: {
      material: '100% Super-Combed French Terry',
      weight: '380 GSM Brushed Fleece',
      fit: 'Oversized Relaxed Cut',
      care: 'Gentle cold wash inside out'
    }
  },
  {
    id: 'tb-neon-cross-stencil-hoodie',
    name: 'Neon Cross Stencil Heather Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2199,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Heather Grey / Neon Pink', hex: '#B4B5B8' },
      { name: 'Cream / Teal Edition', hex: '#EAE1CE' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/hoodie-neon-cross-grey.jpg',
      'images/hoodie-nofear-grey.jpg',
      'images/hoodie-vault-flatlay.jpg'
    ],
    description:
      'Sample spray-stencil street graphic hoodie pairing soft ash-grey fleece with vivid neon-pink aura artwork and gothic chest typography.',
    fabric: {
      material: '85% Cotton / 15% Fleece Blend',
      weight: '380 GSM Soft Interior',
      fit: 'Relaxed Drop-Shoulder',
      care: 'Cold wash inside out'
    }
  },
  {
    id: 'tb-knit-denim-panel-hoodie',
    name: 'Rib-Knit & Washed Denim Panel Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2599,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Ivory Knit / Washed Indigo', hex: '#E5DDD0' },
      { name: 'Obsidian Black / Denim', hex: '#1B1D21' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/hoodie-knit-denim-cream.jpg',
      'images/hoodie-knit-denim-zip.jpg'
    ],
    description:
      'Sample hybrid textured knit-and-denim hooded layer combining chunky ribbed knit sleeves and hood with raw-frayed distressed denim chest pockets.',
    fabric: {
      material: 'Chunky Cotton Rib-Knit & Washed Denim Panels',
      weight: '440 GSM Heavyweight Hybrid',
      fit: 'Relaxed Layering Cut',
      care: 'Hand wash cold, dry flat'
    }
  },
  {
    id: 'tb-quilted-denim-sherpa-jacket',
    name: 'Quilted Denim Shearling Winter Bomber (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 3699,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colours: [
      { name: 'Acid Charcoal / Ivory Sherpa', hex: '#383B3E' }
    ],
    badges: ['New Arrival', 'Bestseller'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/jacket-denim-sherpa-1.jpg',
      'images/jacket-denim-sherpa-2.jpg',
      'images/jacket-sketch-sherpa.jpg'
    ],
    description:
      'Sample winter statement diamond-quilted acid-wash denim bomber lined throughout with plush cream sherpa fleece and bold crimson applique chest patches.',
    fabric: {
      material: 'Quilted Acid-Wash Denim / Plush Sherpa Lining',
      weight: '520 GSM Winter Thermal Weight',
      fit: 'Boxy Bomber Fit',
      care: 'Dry clean recommended'
    }
  },
  {
    id: 'tb-toggle-collar-sweatshirt',
    name: 'Three-Stripe Toggle-Knot Collar Sweatshirt (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 1999,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Jet Black', hex: '#171717' },
      { name: 'Ivory Cream', hex: '#EAE4D7' },
      { name: 'Heather Grey', hex: '#A8AAAD' },
      { name: 'Crimson Red', hex: '#D61E2C' },
      { name: 'Cobalt Blue', hex: '#115BA3' },
      { name: 'Warm Camel', hex: '#C7AD8B' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/jacket-toggle-black-solo.jpg',
      'images/hoodie-toggle-collar-pack.jpg',
      'images/jacket-toggle-cream-black.jpg',
      'images/jacket-toggle-blue-grey.jpg',
      'images/jacket-toggle-grey-focus.jpg'
    ],
    description:
      'Sample collar zip pullover distinguished by artisan knotted front frog closures and crisp contrast three-stripe sleeve piping across six versatile shades.',
    fabric: {
      material: '100% Heavyweight Combed Fleece',
      weight: '360 GSM Structured Knit',
      fit: 'Modern Relaxed Cut',
      care: 'Gentle cold wash'
    }
  },
  {
    id: 'tb-courage-doberman-zip-hoodie',
    name: 'Courage Doberman Oversized Zip Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2399,
    sizes: ['S', 'M', 'L', 'XL'],
    colours: [
      { name: 'Jet Black', hex: '#141414' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/hoodie-zip-courage.jpg',
      'images/hoodie-zip-vault-4pack.jpg'
    ],
    description:
      'Sample heavyweight black full-zip streetwear hoodie featuring fierce Doberman chest print, metal two-way zipper, and boxy drop-shoulder drape.',
    fabric: {
      material: '100% Super-Combed Heavy Fleece',
      weight: '410 GSM Loopback Cotton',
      fit: 'Cropped Boxy Zip Fit',
      care: 'Cold gentle wash inside out'
    }
  },
  {
    id: 'tb-graphic-zip-hoodie-vault',
    name: 'Nocturne Tiger & Phoenix Graphic Zip Hoodie (Sample)',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    price: 2349,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Obsidian Tiger Print', hex: '#171717' },
      { name: 'Blue Phoenix Print', hex: '#2B5B84' },
      { name: 'Freedom Eagle Print', hex: '#3B3B39' }
    ],
    badges: ['New Arrival'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: true,
    images: [
      'images/hoodie-zip-tiger.jpg',
      'images/hoodie-zip-vault-4pack.jpg'
    ],
    description:
      'Sample black full-zip hoodies showcase featuring intricate tiger-serpent, blue phoenix Salvation, and eagle artwork split cleanly across heavy metal zippers.',
    fabric: {
      material: '90% Cotton / 10% Poly Fleece',
      weight: '400 GSM Brushed Fleece',
      fit: 'Relaxed Streetwear Zip',
      care: 'Wash cold inside out'
    }
  },
  {
    id: 'tb-denim-rawhem-track-jacket',
    name: 'Raw-Hem Denim Colorblock Track Jacket (Sample)',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 2899,
    sizes: ['M', 'L', 'XL'],
    colours: [
      { name: 'Neon Volt / Black', hex: '#D8DF1F' },
      { name: 'Black / Indigo Denim', hex: '#1A1C20' },
      { name: 'White / Ice Denim', hex: '#EAECEF' }
    ],
    badges: ['New Arrival', 'Trending'],
    isNewArrival: true,
    isTrending: true,
    isBestseller: false,
    images: [
      'images/jacket-denim-esery-3pack.jpg',
      'images/jacket-denim-colorblock.webp'
    ],
    description:
      'Sample multi-panel zip track jacket fusing distressed raw-frayed washed denim chest overlays with athletic three-stripe sleeves and varsity patches.',
    fabric: {
      material: 'Washed Denim & Matte Track Shell',
      weight: '340 GSM Hybrid Outerwear',
      fit: 'Relaxed Boxy Track Fit',
      care: 'Spot clean or cold gentle wash'
    }
  }
];

/**
 * Curated 3D Hoodie Showcase Stack (Displayed in Interactive 3D Vault on index.html)
 */
const HOODIE_SHOWCASE_3D = [
  {
    productId: 'tb-perrobco-fleece-hoodie',
    title: 'Perrobco Clandestine Fleece Hoodie',
    subtitle: 'Drop 01 • Signature Black Edition',
    description: '400 GSM obsidian fleece cut in a clean boxy silhouette with crisp white chest script and emerald sleeve detailing.',
    fabric: '400 GSM Heavy Loopback Cotton',
    colour: 'Jet Black / Emerald',
    price: 2299,
    image: 'images/hoodie-perrobco-black.jpg'
  },
  {
    productId: 'tb-courage-doberman-zip-hoodie',
    title: 'Courage Doberman Zip-Up Hoodie',
    subtitle: 'Drop 02 • Heavyweight Full-Zip',
    description: 'Obsidian 410 GSM zip hoodie anchored by bold Doberman chest artwork and a sleek full-length metallic zipper.',
    fabric: '410 GSM Loopback Cotton',
    colour: 'Jet Black',
    price: 2399,
    image: 'images/hoodie-zip-courage.jpg'
  },
  {
    productId: 'tb-graphic-zip-hoodie-vault',
    title: 'Tiger & Serpent Graphic Zip Hoodie',
    subtitle: 'Drop 03 • Detailed Split-Print',
    description: 'Intricate monochrome tiger-and-serpent graphic aligned cleanly across a heavy full-zip black fleece body.',
    fabric: '400 GSM Brushed Fleece',
    colour: 'Obsidian Tiger Print',
    price: 2349,
    image: 'images/hoodie-zip-tiger.jpg'
  },
  {
    productId: 'tb-graphic-zip-hoodie-vault',
    title: 'Black Graphic Zip Hoodie Vault',
    subtitle: 'Drop 04 • Four-Design Capsule',
    description: 'Four statement black zip hoodies featuring Courage, Salvation Phoenix, Freedom Eagle, and Hunter graphics.',
    fabric: '400 GSM Heavy Street Fleece',
    colour: 'Black Multi-Graphic',
    price: 2349,
    image: 'images/hoodie-zip-vault-4pack.jpg'
  },
  {
    productId: 'tb-eyes-of-life-hoodie',
    title: 'Eyes of Life Heavyweight Hoodie',
    subtitle: 'Drop 05 • Warm Ivory Graphic',
    description: 'Plush cream French terry pullover anchored by bold distressed monochrome artwork and structured ribbed cuffs.',
    fabric: '380 GSM Combed French Terry',
    colour: 'Ivory Cream / Ink Black',
    price: 2149,
    image: 'images/hoodie-eyes-cream.jpg'
  },
  {
    productId: 'tb-neon-cross-stencil-hoodie',
    title: 'Neon Cross Stencil Street Hoodie',
    subtitle: 'Drop 06 • Heather Neon Edition',
    description: 'Ash-grey heavyweight fleece layered with spray-painted neon pink stencil graphics for standout after-hours layering.',
    fabric: '380 GSM Brushed Cotton Fleece',
    colour: 'Heather Grey / Neon Pink',
    price: 2199,
    image: 'images/hoodie-neon-cross-grey.jpg'
  },
  {
    productId: 'tb-neon-cross-stencil-hoodie',
    title: 'NO FEAR & Raspberry Graphic Trio',
    subtitle: 'Drop 07 • Curated Graphic Capsule',
    description: 'Multi-graphic street fleece drop uniting spray-accented ash grey, charcoal script, and cream stencil colourways.',
    fabric: '400 GSM Heavy Street Fleece',
    colour: 'Ash Grey / Charcoal / Cream',
    price: 2199,
    image: 'images/hoodie-nofear-grey.jpg'
  },
  {
    productId: 'tb-knit-denim-panel-hoodie',
    title: 'Rib-Knit & Denim Panel Hoodie',
    subtitle: 'Drop 08 • Hybrid Craft Edition',
    description: 'Chunky ivory fisherman-knit sleeves fused with distressed indigo denim chest panels and raw frayed shoulder seams.',
    fabric: '440 GSM Rib-Knit & Denim',
    colour: 'Ivory Knit / Indigo Wash',
    price: 2599,
    image: 'images/hoodie-knit-denim-cream.jpg'
  },
  {
    productId: 'tb-knit-denim-panel-hoodie',
    title: 'Two-Tone Knit & Denim Zip Hoodie',
    subtitle: 'Drop 09 • Obsidian & Ivory Duo',
    description: 'Full-zip textured knit hooded outerwear accented with twin utility denim chest pockets and contrast drawcords.',
    fabric: '440 GSM Ribbed Knit Hybrid',
    colour: 'Obsidian Black / Cream',
    price: 2599,
    image: 'images/hoodie-knit-denim-zip.jpg'
  },
  {
    productId: 'tb-toggle-collar-sweatshirt',
    title: 'Three-Stripe Toggle Collar Jacket',
    subtitle: 'Drop 10 • Solo Black & 6 Shades',
    description: 'Architectural zip-collar pullover finished with knotted front toggle closures and crisp three-stripe sleeve piping.',
    fabric: '360 GSM Structured Fleece',
    colour: 'Black, Cream, Grey, Blue, Red, Sand',
    price: 1999,
    image: 'images/jacket-toggle-black-solo.jpg'
  },
  {
    productId: 'tb-quilted-denim-sherpa-jacket',
    title: 'Quilted Denim Shearling Bomber',
    subtitle: 'Drop 11 • Heavy Winter Edition',
    description: 'Diamond-quilted acid-wash charcoal denim with crimson applique lettering and thick ivory shearling collar & lining.',
    fabric: '520 GSM Quilted Denim & Sherpa',
    colour: 'Acid Charcoal / Ivory Fleece',
    price: 3699,
    image: 'images/jacket-denim-sherpa-1.jpg'
  },
  {
    productId: 'tb-denim-rawhem-track-jacket',
    title: 'Raw-Hem Denim Colorblock Jacket',
    subtitle: 'Drop 12 • Street Track Capsule',
    description: 'Frayed-denim chest overlays paired with three-stripe athletic sleeves across neon volt, stealth black, and white.',
    fabric: '340 GSM Denim & Matte Shell',
    colour: 'Volt, Black & White',
    price: 2899,
    image: 'images/jacket-denim-esery-3pack.jpg'
  }
];

/* --------------------------------------------------------------------------
   Admin Catalog Override & Live Photo/Rate Sync Engine
   -------------------------------------------------------------------------- */
(function initTB22CatalogStore() {
  const ADMIN_STORAGE_KEY = 'tb22_admin_catalog_v1';
  const clone = (v) => JSON.parse(JSON.stringify(v));

  const BASE_PRODUCTS_SNAPSHOT = clone(SAMPLE_PRODUCTS);
  const BASE_HOODIE_LAYERS_SNAPSHOT = typeof HOODIE_SHOWCASE_3D !== 'undefined' ? clone(HOODIE_SHOWCASE_3D) : [];

  const normalizeOverrides = (raw) => ({
    updatedAt: Number(raw && raw.updatedAt) || 0,
    updates: raw && typeof raw.updates === 'object' && !Array.isArray(raw.updates) ? raw.updates : {},
    added: raw && Array.isArray(raw.added) ? raw.added : [],
    deleted: raw && Array.isArray(raw.deleted) ? raw.deleted : []
  });

  const readOverrides = () => {
    const disk = normalizeOverrides(typeof window !== 'undefined' ? window.__TB22_ADMIN_OVERRIDES__ : null);
    let local = { updatedAt: 0, updates: {}, added: [], deleted: [] };
    try {
      const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (stored) local = normalizeOverrides(JSON.parse(stored));
    } catch {
      // ignore storage restrictions
    }
    return local.updatedAt >= disk.updatedAt ? local : disk;
  };

  const applyOverrides = (overridesInput) => {
    const ov = normalizeOverrides(overridesInput || readOverrides());
    const deletedSet = new Set(ov.deleted);

    const mergedBase = BASE_PRODUCTS_SNAPSHOT.filter((p) => !deletedSet.has(p.id)).map((p) => {
      const patch = ov.updates[p.id];
      return patch ? { ...clone(p), ...clone(patch) } : clone(p);
    });

    const addedItems = ov.added
      .filter((p) => p && p.id && !deletedSet.has(p.id))
      .map((p) => clone(p));

    SAMPLE_PRODUCTS.length = 0;
    SAMPLE_PRODUCTS.push(...addedItems, ...mergedBase);

    const byId = new Map(SAMPLE_PRODUCTS.map((p) => [p.id, p]));
    if (typeof HOODIE_SHOWCASE_3D !== 'undefined') {
      HOODIE_SHOWCASE_3D.length = 0;
      BASE_HOODIE_LAYERS_SNAPSHOT.forEach((layer) => {
        if (deletedSet.has(layer.productId)) return;
        const linked = byId.get(layer.productId);
        if (!linked) {
          HOODIE_SHOWCASE_3D.push(clone(layer));
          return;
        }
        HOODIE_SHOWCASE_3D.push({
          ...clone(layer),
          price: typeof linked.price === 'number' ? linked.price : layer.price,
          image: linked.images && linked.images[0] ? linked.images[0] : layer.image
        });
      });
    }
  };

  applyOverrides();

  if (typeof window !== 'undefined') {
    window.TB22CatalogStore = {
      ADMIN_STORAGE_KEY,
      getBaseProducts: () => clone(BASE_PRODUCTS_SNAPSHOT),
      readOverrides,
      applyOverrides,
      writeLocalOverrides: (ov) => {
        const clean = normalizeOverrides(ov);
        try {
          localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(clean));
        } catch {
          // ignore storage quota errors
        }
        window.__TB22_ADMIN_OVERRIDES__ = clean;
        applyOverrides(clean);
        return clean;
      }
    };
  }
})();
