export type ServiceCategory =
  | 'All'
  | 'Hair Color & Highlights'
  | 'Hair Botox & Treatments'
  | 'Makeup'
  | 'Hydra Facial'
  | 'Mani-Pedi';

export interface StudioService {
  id: string;
  code: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  priceUsd: number;
  durationMinutes: number;
  durationLabel: string;
  summary: string;
  detail: string;
  stylistTag?: string;
  featured?: boolean;
}

export interface TransformationTab {
  id: string;
  label: string;
  shortLabel: string;
  index: string;
  headline: string;
  description: string;
  techniquePoints: string[];
  aftercarePoints: string[];
  durationLabel: string;
  startingPriceUsd: number;
  recommendedStylist: string;
  linkedServiceId: string;
  imageUrl: string;
  imageAlt: string;
  plateCaption: string;
  fallbackIcon: 'sparkles' | 'droplets' | 'scissors' | 'palette';
  clientProof: {
    name: string;
    service: string;
    quote: string;
  };
}

export interface ClientReview {
  id: string;
  author: string;
  serviceLabel: string;
  linkedServiceId: string;
  rating: number;
  quote: string;
  highlightPhrase: string;
  verifiedSource: string;
  stylistMention?: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  period: 'Daytime' | 'Evening' | 'Late Evening';
  isLateEvening?: boolean;
}

export const STUDIO_INFO = {
  name: "Ashley's Hair and Makeup Studio",
  shortName: "ASHLEY'S",
  ownership: 'Women-Owned Studio',
  rating: '4.9',
  reviewCount: 85,
  neighborhood: 'SoHo, New York',
  addressLine1: 'SoHo, New York, NY 10012',
  addressLine2: 'Downtown Manhattan · By Appointment',
  fullAddress: 'SoHo, New York, NY 10012',
  phoneDisplay: '(212) 555-0148',
  phoneHref: 'tel:+12125550148',
  email: 'hello@ashleyssohostudio.com',
  emailHref: 'mailto:hello@ashleyssohostudio.com',
  instagramHandle: '@ashleyssohostudio',
  hoursShort: 'Open Daily Until 10:00 PM',
  hoursRange: '11:00 AM to 10:00 PM · 7 Days a Week',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SoHo+New+York+NY+10012',
} as const;

export const MARQUEE_ITEMS = [
  'HAIR BOTOX',
  'MONEY-PIECE COLOR',
  'DIMENSIONAL BALAYAGE',
  'HYDRA FACIAL',
  'EDITORIAL MAKEUP',
  'MANI-PEDI',
  'OPEN DAILY UNTIL 10 PM',
  'SOHO, NEW YORK NY 10012',
];

export const STUDIO_IMAGES = {
  heroColor: {
    url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Editorial portrait showcasing luminous face-framing money-piece highlights and dimensional brunette waves',
  },
  heroInterior: {
    url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    alt: 'Bright modern SoHo hair and makeup studio floor with mirrors and minimalist styling stations',
  },
  hairBotox: {
    url: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Mirror-shine sleek brunette hair after a deep-smoothing Hair Botox repair treatment',
  },
  hydraFacial: {
    url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    alt: 'Client receiving a radiant Hydra Facial skincare treatment in a calm minimalist studio room',
  },
  makeupMani: {
    url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
    alt: 'Event-ready editorial makeup finish with luminous skin and refined studio lip color',
  },
  stylists: {
    url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80',
    alt: 'Senior hair stylist performing bespoke precision styling and highlight finishing in studio daylight',
  },
} as const;

export const TRANSFORMATION_TABS: TransformationTab[] = [
  {
    id: 'money-piece',
    label: 'Money-Piece & Custom Color',
    shortLabel: 'Money-Piece Color',
    index: '01',
    headline: 'Face-framing brightness engineered for effortless grow-out.',
    description:
      'Custom hand-painted money-piece ribbons and tonal highlights calibrated to your skin undertone, delivering an immediate full-look transformation without harsh root lines.',
    techniquePoints: [
      'Custom undertone mapping around cheekbones and jawline for natural illumination',
      'Bond-protecting lightening and bespoke gloss toning for zero brassiness',
      'Seamless soft-root melt so color grows out cleanly over 10 to 14 weeks',
    ],
    aftercarePoints: [
      'Wait 48 hours before first wash to lock in the gloss toner seal',
      'Use sulfate-free color shampoo and cool-water rinses to preserve tone',
      'Refresh shine with a quick 30-minute studio gloss every 8 weeks',
    ],
    durationLabel: '120 to 150 min',
    startingPriceUsd: 240,
    recommendedStylist: 'Ashley Carter or Megan Brooks',
    linkedServiceId: 'srv-moneypiece',
    imageUrl: STUDIO_IMAGES.heroColor.url,
    imageAlt: STUDIO_IMAGES.heroColor.alt,
    plateCaption: 'Plate 01 · Custom Money-Piece & Face-Framing Color',
    fallbackIcon: 'scissors',
    clientProof: {
      name: 'Rachel Alvarez',
      service: 'Money-Piece Color',
      quote:
        'I came in for a money-piece color refresh and it completely transformed my whole look. The placement and gloss turned out amazing and I highly recommend Ashley’s.',
    },
  },
  {
    id: 'hair-botox',
    label: 'Hair Botox & Repair',
    shortLabel: 'Hair Botox',
    index: '02',
    headline: 'Liquid-silk smoothing and structural repair without heaviness.',
    description:
      'Our most-booked restorative therapy infuses amino acids, lipids, and collagen-rich smoothing agents deep into parched or color-treated cuticles, taming New York humidity while preserving natural movement.',
    techniquePoints: [
      'Clarifying scalp & cuticle prep to maximize nutrient absorption',
      'Intensive Hair Botox infusion sealed with calibrated low-stress thermal passes',
      'Pairs seamlessly with balayage highlights for high-gloss, frizz-free dimensionality',
    ],
    aftercarePoints: [
      'Sulfate-free and sodium-chloride-free cleansing extends smoothness 3 to 4 months',
      'Air-dry or light blow-dry activates the mirror-gloss finish in half the time',
      'Safe to combine with color glossing under Senior Stylists Ashley Carter & Megan Brooks',
    ],
    durationLabel: '150 to 180 min',
    startingPriceUsd: 320,
    recommendedStylist: 'Ashley Carter & Megan Brooks (Senior Specialists)',
    linkedServiceId: 'srv-hair-botox',
    imageUrl: STUDIO_IMAGES.hairBotox.url,
    imageAlt: STUDIO_IMAGES.hairBotox.alt,
    plateCaption: 'Plate 02 · Deep-Smoothing Hair Botox & Shine Repair',
    fallbackIcon: 'sparkles',
    clientProof: {
      name: 'Claire Bennett',
      service: 'Hair Botox & Balayage',
      quote:
        'Visited for a Hair Botox and highlight treatment. Senior Hair Stylists Ashley Carter and Megan Brooks delivered exceptional service and results I couldn’t be happier with.',
    },
  },
  {
    id: 'hydra-facial',
    label: 'Signature Hydra Facial',
    shortLabel: 'Hydra Facial',
    index: '03',
    headline: 'Deep pore clarity and dewy glass-skin radiance with zero downtime.',
    description:
      'A multi-stage hydro-dermabrasion protocol combining gentle exfoliation, painless vortex extraction, and concentrated peptide hydration inside our calm, light-filled SoHo treatment suite.',
    techniquePoints: [
      'Gentle enzyme resurfacing and vortex extraction to clear congestion cleanly',
      'Custom hyaluronic, niacinamide, and antioxidant serum infusion',
      'Soothing lymphatic cooling finish for immediate pre-event camera glow',
    ],
    aftercarePoints: [
      'Skin is immediately calm and makeup-ready for dinners or events the same evening',
      'Apply broad-spectrum SPF the next morning and avoid harsh exfoliants for 72 hours',
      'Book monthly to maintain refined pores and balanced hydration year-round',
    ],
    durationLabel: '60 to 75 min',
    startingPriceUsd: 195,
    recommendedStylist: 'Studio Skincare Team',
    linkedServiceId: 'srv-hydra-facial',
    imageUrl: STUDIO_IMAGES.hydraFacial.url,
    imageAlt: STUDIO_IMAGES.hydraFacial.alt,
    plateCaption: 'Plate 03 · 6-Step Signature Hydra Facial Suite',
    fallbackIcon: 'droplets',
    clientProof: {
      name: 'Lauren Mitchell',
      service: 'Signature Hydra Facial',
      quote:
        'The best Hydra Facial experience I’ve had in Manhattan. I loved the warm environment and genuinely kind staff even more than the glowing results.',
    },
  },
  {
    id: 'makeup-manipedi',
    label: 'Makeup & Mani-Pedi',
    shortLabel: 'Makeup & Nails',
    index: '04',
    headline: 'Editorial soft-glam artistry and crisp, polished nail care.',
    description:
      'From skin-first luminous evening glam and bridal looks to precision cuticle work and glossy mani-pedi finishes, designed for New York gallery openings, weddings, and late-evening schedules.',
    techniquePoints: [
      'Skin-prep-first complexion work that photographs seamlessly in flash and daylight',
      'Tailored eye architecture and custom rose-berry or neutral satin lip blending',
      'Hygienic studio manicure & pedicure finishing with long-wear glossy polish',
    ],
    aftercarePoints: [
      'Evening slots available up to 9:00 PM so your glam stays fresh straight to your event',
      'Pair Soft Glam Makeup with a Signature SoHo Mani-Pedi in one coordinated visit',
      'Include outfit notes in your booking request for tailored shade prep',
    ],
    durationLabel: '60 to 120 min',
    startingPriceUsd: 175,
    recommendedStylist: 'Makeup & Nail Specialists',
    linkedServiceId: 'srv-soft-glam',
    imageUrl: STUDIO_IMAGES.makeupMani.url,
    imageAlt: STUDIO_IMAGES.makeupMani.alt,
    plateCaption: 'Plate 04 · Event-Ready Makeup & Precision Nail Care',
    fallbackIcon: 'palette',
    clientProof: {
      name: 'Verified SoHo Clients',
      service: 'Makeup & Mani-Pedi',
      quote:
        'Consistently rated 4.9★ across 85 client reviews for event-ready makeup, crisp mani-pedi care, and attentive hospitality until 10:00 PM.',
    },
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Hair Color & Highlights',
  'Hair Botox & Treatments',
  'Makeup',
  'Hydra Facial',
  'Mani-Pedi',
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'srv-moneypiece',
    code: '01',
    name: 'Money-Piece Face-Framing Color',
    category: 'Hair Color & Highlights',
    priceUsd: 240,
    durationMinutes: 120,
    durationLabel: '120 min',
    summary: 'Signature front face-framing ribbons with bespoke gloss toning.',
    detail: 'Instant facial brightening tailored to your complexion with a soft, seamless root blend.',
    stylistTag: 'Ashley Carter or Megan Brooks',
    featured: true,
  },
  {
    id: 'srv-highlights',
    code: '02',
    name: 'Dimensional Balayage & Highlights',
    category: 'Hair Color & Highlights',
    priceUsd: 340,
    durationMinutes: 165,
    durationLabel: '165 min',
    summary: 'Hand-painted balayage or fine woven highlights for luminous depth.',
    detail: 'Includes bond-building protection, custom toning gloss, and architectural blowout.',
    stylistTag: 'Ashley Carter or Megan Brooks',
    featured: true,
  },
  {
    id: 'srv-global-color',
    code: '03',
    name: 'Full Custom Hair Color & Gloss',
    category: 'Hair Color & Highlights',
    priceUsd: 220,
    durationMinutes: 105,
    durationLabel: '105 min',
    summary: 'Rich root-to-end pigment refresh with mirror-shine conditioning glaze.',
    detail: 'Formulated for seamless grey blending or multi-tonal espresso, chestnut, and mocha finishes.',
    stylistTag: 'Ashley Carter or Megan Brooks',
  },
  {
    id: 'srv-hair-botox',
    code: '04',
    name: 'Signature Hair Botox Therapy',
    category: 'Hair Botox & Treatments',
    priceUsd: 320,
    durationMinutes: 150,
    durationLabel: '150 min',
    summary: 'Deep-smoothing, frizz-eliminating repair for glass-like shine and bounce.',
    detail: 'Restores dry, heat-stressed, or lightened strands without weighing down volume.',
    stylistTag: 'Ashley Carter & Megan Brooks',
    featured: true,
  },
  {
    id: 'srv-botox-highlights',
    code: '05',
    name: 'Hair Botox & Balayage Duo',
    category: 'Hair Botox & Treatments',
    priceUsd: 380,
    durationMinutes: 210,
    durationLabel: '210 min',
    summary: 'Our client-favorite pairing: custom dimensional highlights sealed with Hair Botox.',
    detail: 'Praised by clients for silk-smooth texture and vibrant, protected color in one studio session.',
    stylistTag: 'Ashley Carter & Megan Brooks',
    featured: true,
  },
  {
    id: 'srv-keratin-repair',
    code: '06',
    name: 'Signature Haircut, Silk Repair & Blowout',
    category: 'Hair Botox & Treatments',
    priceUsd: 145,
    durationMinutes: 75,
    durationLabel: '75 min',
    summary: 'Tailored precision haircut paired with protein-moisture steam repair and blowout.',
    detail: 'Revives elasticity, refines shape, and leaves hair weightlessly smooth.',
    stylistTag: 'Senior Hair Team',
  },
  {
    id: 'srv-soft-glam',
    code: '07',
    name: 'Signature Soft-Glam Makeup',
    category: 'Makeup',
    priceUsd: 175,
    durationMinutes: 75,
    durationLabel: '75 min',
    summary: 'Skin-first luminous evening makeup for dinners, galas, and formal events.',
    detail: 'Balanced complexion work, custom eye definition, lashes, and long-wear lip finish.',
    stylistTag: 'Makeup Studio',
    featured: true,
  },
  {
    id: 'srv-party-makeup',
    code: '08',
    name: 'Editorial Event Glam & Hair Styling',
    category: 'Makeup',
    priceUsd: 225,
    durationMinutes: 105,
    durationLabel: '105 min',
    summary: 'Complete event look pairing camera-ready makeup with waves or sleek styling.',
    detail: 'Late-evening slots available so you leave the studio ready for your evening.',
    stylistTag: 'Makeup & Hair Team',
  },
  {
    id: 'srv-bridal-glam',
    code: '09',
    name: 'Bridal & Engagement Makeup',
    category: 'Makeup',
    priceUsd: 250,
    durationMinutes: 150,
    durationLabel: '150 min',
    summary: 'Bespoke luxury bridal artistry with personalized skin prep and veil setting.',
    detail: 'Crafted to look timeless both in person and under high-resolution photography.',
    stylistTag: 'Lead Makeup Artists',
  },
  {
    id: 'srv-hydra-facial',
    code: '10',
    name: 'Signature 6-Step Hydra Facial',
    category: 'Hydra Facial',
    priceUsd: 195,
    durationMinutes: 60,
    durationLabel: '60 min',
    summary: 'Deep hydro-cleansing, gentle extraction, and luminous hydration infusion.',
    detail: 'Our top-reviewed skincare ritual in a calm, warm, and welcoming treatment room.',
    stylistTag: 'Skincare Specialists',
    featured: true,
  },
  {
    id: 'srv-glow-detox',
    code: '11',
    name: 'Deep Pore Detox & Radiance Hydra Facial',
    category: 'Hydra Facial',
    priceUsd: 245,
    durationMinutes: 75,
    durationLabel: '75 min',
    summary: 'Extended vortex purification with soothing peptide mask and lymphatic massage.',
    detail: 'Targets dullness, city congestion, and uneven texture with immediate glass-skin glow.',
    stylistTag: 'Skincare Specialists',
  },
  {
    id: 'srv-express-hydra',
    code: '12',
    name: 'Pre-Event Express Glow Facial',
    category: 'Hydra Facial',
    priceUsd: 135,
    durationMinutes: 45,
    durationLabel: '45 min',
    summary: 'Rapid exfoliation and intense moisture boost for flawless makeup grip.',
    detail: 'Ideal 24 hours before weddings, shoots, or evening celebrations.',
    stylistTag: 'Skincare Specialists',
  },
  {
    id: 'srv-classic-manipedi',
    code: '13',
    name: 'Signature SoHo Mani-Pedi',
    category: 'Mani-Pedi',
    priceUsd: 110,
    durationMinutes: 75,
    durationLabel: '75 min',
    summary: 'Precision cuticle grooming, exfoliation, massage, and crisp studio polish.',
    detail: 'Clean, meticulous nail care designed for polished hands and relaxed feet.',
    stylistTag: 'Nail Bar Team',
    featured: true,
  },
  {
    id: 'srv-gel-manicure',
    code: '14',
    name: 'Architectural Gel Manicure',
    category: 'Mani-Pedi',
    priceUsd: 75,
    durationMinutes: 50,
    durationLabel: '50 min',
    summary: 'High-gloss chip-resistant gel finish in curated neutrals, nudes, and rose-berry.',
    detail: 'Includes meticulous cuticle prep and strengthening base coat.',
    stylistTag: 'Nail Bar Team',
  },
  {
    id: 'srv-spa-pedicure',
    code: '15',
    name: 'Restorative Spa Pedicure',
    category: 'Mani-Pedi',
    priceUsd: 95,
    durationMinutes: 60,
    durationLabel: '60 min',
    summary: 'Warm mineral soak, gentle heel refinement, hydrating mask, and flawless polish.',
    detail: 'An ideal evening unwind session, bookable up to 9:00 PM.',
    stylistTag: 'Nail Bar Team',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-rachel',
    author: 'Rachel Alvarez',
    serviceLabel: 'Money-Piece Face-Framing Color',
    linkedServiceId: 'srv-moneypiece',
    rating: 5,
    highlightPhrase: 'Completely transformed my whole look',
    quote:
      'I came in for a money-piece color refresh and it completely transformed my whole look. The placement and gloss turned out amazing, truly one of the best hair appointments I have had in New York. Highly recommend Ashley’s.',
    verifiedSource: 'Verified Client Review',
  },
  {
    id: 'rev-claire',
    author: 'Claire Bennett',
    serviceLabel: 'Hair Botox & Balayage Duo',
    linkedServiceId: 'srv-botox-highlights',
    rating: 5,
    highlightPhrase: 'Exceptional service from Ashley & Megan',
    quote:
      'Visited for a Hair Botox and highlight treatment and I couldn’t be happier with the results. Senior Hair Stylists Ashley Carter and Megan Brooks were so attentive and skilled. My hair feels silky, healthy, and luminous.',
    verifiedSource: 'Verified Client Review',
    stylistMention: 'Ashley Carter & Megan Brooks',
  },
  {
    id: 'rev-lauren',
    author: 'Lauren Mitchell',
    serviceLabel: 'Signature 6-Step Hydra Facial',
    linkedServiceId: 'srv-hydra-facial',
    rating: 5,
    highlightPhrase: 'Best Hydra Facial & warmest studio vibe',
    quote:
      'Hands down the best Hydra Facial experience I’ve had in SoHo. My skin glowed immediately, and I loved the calm studio atmosphere and genuinely friendly, kind team even more than the services themselves.',
    verifiedSource: 'Verified Client Review',
  },
];

export const STYLIST_OPTIONS = [
  'No Preference (First Available)',
  'Ashley Carter or Megan Brooks (Senior Hair Stylists)',
  'Ashley Carter (Senior Hair Stylist)',
  'Megan Brooks (Senior Hair Stylist)',
  'Skincare & Hydra Facial Team',
  'Makeup & Mani-Pedi Team',
] as const;

export const TIME_SLOTS: TimeSlot[] = [
  { id: '1200', label: '12:00 PM', period: 'Daytime' },
  { id: '1400', label: '2:00 PM', period: 'Daytime' },
  { id: '1600', label: '4:00 PM', period: 'Daytime' },
  { id: '1800', label: '6:00 PM', period: 'Evening' },
  { id: '1930', label: '7:30 PM', period: 'Late Evening', isLateEvening: true },
  { id: '2030', label: '8:30 PM', period: 'Late Evening', isLateEvening: true },
  { id: '2100', label: '9:00 PM', period: 'Late Evening', isLateEvening: true },
];

export type InstagramCategory = 'All' | 'Color & Highlights' | 'Hair Botox' | 'Makeup & Skin';

export interface InstagramPost {
  id: string;
  handle: string;
  category: Exclude<InstagramCategory, 'All'>;
  trendTitle: string;
  caption: string;
  stylistCredit: string;
  preferredStylistOption?: string;
  linkedServiceId: string;
  priceUsd: number;
  durationLabel: string;
  postedAgo: string;
  initialLikes: number;
  imageUrl: string;
  imageAlt: string;
  fallbackIcon: 'sparkles' | 'droplets' | 'scissors' | 'palette';
}

export const INSTAGRAM_CATEGORIES: InstagramCategory[] = [
  'All',
  'Color & Highlights',
  'Hair Botox',
  'Makeup & Skin',
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-01',
    handle: '@ashleyssohostudio',
    category: 'Color & Highlights',
    trendTitle: 'Warm Caramel Money-Piece Framing',
    caption:
      'Hand-painted face-framing ribbons toned to a sunlit caramel gloss. Designed to brighten the cheekbones immediately while keeping a seamless root melt for months.',
    stylistCredit: 'Ashley Carter & Megan Brooks',
    preferredStylistOption: 'Ashley Carter or Megan Brooks (Senior Hair Stylists)',
    linkedServiceId: 'srv-moneypiece',
    priceUsd: 240,
    durationLabel: 'Est. 2h',
    postedAgo: '2 days ago',
    initialLikes: 184,
    imageUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Face-framing caramel money-piece highlights with soft brunette waves',
    fallbackIcon: 'scissors',
  },
  {
    id: 'ig-02',
    handle: '@ashleyssohostudio',
    category: 'Hair Botox',
    trendTitle: 'Liquid-Silk Hair Botox Finish',
    caption:
      'Zero frizz and mirror reflection without losing natural bounce. Deep amino smoothing repairs dryness from past color and leaves hair effortlessly sleek in Manhattan weather.',
    stylistCredit: 'Ashley Carter & Megan Brooks',
    preferredStylistOption: 'Ashley Carter or Megan Brooks (Senior Hair Stylists)',
    linkedServiceId: 'srv-hair-botox',
    priceUsd: 320,
    durationLabel: 'Est. 2h 30m',
    postedAgo: '4 days ago',
    initialLikes: 246,
    imageUrl:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Ultra-glossy dark brunette hair after a smoothing Hair Botox repair session',
    fallbackIcon: 'sparkles',
  },
  {
    id: 'ig-03',
    handle: '@ashleyssohostudio',
    category: 'Color & Highlights',
    trendTitle: 'Dimensional Espresso & Honey Balayage',
    caption:
      'Micro-woven dimensional highlights finished with a bond-sealing gloss and bouncy studio blowout. Soft contrast that moves naturally under daylight and evening flash.',
    stylistCredit: 'Senior Stylist Ashley Carter',
    preferredStylistOption: 'Ashley Carter (Senior Hair Stylist)',
    linkedServiceId: 'srv-highlights',
    priceUsd: 340,
    durationLabel: 'Est. 2h 45m',
    postedAgo: '6 days ago',
    initialLikes: 162,
    imageUrl:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Layered dimensional hair color with honey ribbons and voluminous blowout',
    fallbackIcon: 'scissors',
  },
  {
    id: 'ig-04',
    handle: '@ashleyssohostudio',
    category: 'Makeup & Skin',
    trendTitle: 'Glass-Skin 6-Step Hydra Facial',
    caption:
      'Fresh out of our quiet SoHo skincare suite after gentle hydro-exfoliation, painless pore clearing, and peptide infusion. Zero redness and ready for dinner plans right away.',
    stylistCredit: 'Studio Skincare Team',
    preferredStylistOption: 'Skincare & Hydra Facial Team',
    linkedServiceId: 'srv-hydra-facial',
    priceUsd: 195,
    durationLabel: 'Est. 1h',
    postedAgo: '1 week ago',
    initialLikes: 198,
    imageUrl:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Radiant dewy skin following a Signature 6-Step Hydra Facial treatment',
    fallbackIcon: 'droplets',
  },
  {
    id: 'ig-05',
    handle: '@ashleyssohostudio',
    category: 'Makeup & Skin',
    trendTitle: 'Soft-Glam Rose-Berry Evening Look',
    caption:
      'Skin-first complexion work paired with feathery lashes and a satin rose-berry lip. Bookable during our late evening hours so your glam stays crisp straight to your event.',
    stylistCredit: 'Makeup Studio Team',
    preferredStylistOption: 'Makeup & Mani-Pedi Team',
    linkedServiceId: 'srv-soft-glam',
    priceUsd: 175,
    durationLabel: 'Est. 1h 15m',
    postedAgo: '1 week ago',
    initialLikes: 215,
    imageUrl:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Editorial soft-glam evening makeup with luminous skin and satin lip finish',
    fallbackIcon: 'palette',
  },
  {
    id: 'ig-06',
    handle: '@ashleyssohostudio',
    category: 'Hair Botox',
    trendTitle: 'Botox + Balayage Chairside Finish',
    caption:
      'Behind the mirror in SoHo as Megan Brooks seals fresh dimensional highlights with our signature Hair Botox therapy for long-lasting silkiness and vibrant tone.',
    stylistCredit: 'Senior Stylist Megan Brooks',
    preferredStylistOption: 'Megan Brooks (Senior Hair Stylist)',
    linkedServiceId: 'srv-botox-highlights',
    priceUsd: 380,
    durationLabel: 'Est. 3h 30m',
    postedAgo: '2 weeks ago',
    initialLikes: 231,
    imageUrl:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Senior hair stylist finishing glossy highlights and Hair Botox in daylight',
    fallbackIcon: 'sparkles',
  },
];
