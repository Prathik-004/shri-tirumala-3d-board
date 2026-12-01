export interface PhoneContact {
  number: string;
  display: string;
  tel: string;
  whatsapp: string;
  role: string;
}

export interface CraftItem {
  id: string;
  index: string;
  category: '3D & LED' | 'Metal Letters' | 'Name Plates';
  title: string;
  summary: string;
  specs: string;
  turnaround: string;
  featured?: boolean;
}

export interface CustomerReview {
  id: string;
  reviewer: string;
  timeframe: string;
  projectType: string;
  quote: string;
  ownerReply?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export const BUSINESS_INFO = {
  name: 'Sree Thirumala 3D Boards',
  shortLocation: 'Hosabasavanapura, Krishnarajapuram, Bengaluru',
  fullAddress: 'Hosabasavanapura, Krishnarajapuram, Bengaluru, Karnataka 560049',
  hoursLabel: 'Open daily · 9:00 AM to 9:00 PM IST',
  openHourIST: 9,
  closeHourIST: 21,
  mapEmbedUrl: 'https://www.google.com/maps?q=13.0189999,77.7071643&output=embed',
  mapDirectUrl: 'https://www.google.com/maps?q=13.0189999,77.7071643',
  shopBoardImage: '/shop-board.jpg',
  shopBoardFallback: '/assets/aistudio/Screenshot_1-12-2026_152212_www.google.com_5848ac05.jpeg',
  googleRating: '5.0',
  reviewCount: 99,
};

export const PHONE_NUMBERS: PhoneContact[] = [
  {
    number: '9980161612',
    display: '99801 61612',
    tel: 'tel:+919980161612',
    whatsapp: '919980161612',
    role: 'Primary Workshop & Quotes',
  },
  {
    number: '6303774265',
    display: '63037 74265',
    tel: 'tel:+916303774265',
    whatsapp: '916303774265',
    role: 'Custom Design & Proofs',
  },
  {
    number: '9964416163',
    display: '99644 16163',
    tel: 'tel:+919964416163',
    whatsapp: '919964416163',
    role: 'Site Fitting & Support',
  },
];

export const CRAFT_CATEGORIES = ['All Crafts', '3D & LED', 'Metal Letters', 'Name Plates'] as const;
export type CraftFilter = (typeof CRAFT_CATEGORIES)[number];

export const CRAFTS: CraftItem[] = [
  {
    id: '3d-led-boards',
    index: '01.',
    category: '3D & LED',
    title: '3D LED & Acrylic Fascia Boards',
    summary:
      'High-brightness front-lit and backlit halo channel letters built on weatherproof ACP panels for Bengaluru retail storefronts, clinics, and commercial complexes.',
    specs: 'Laser-cut cast acrylic · Waterproof IP67 LED modules · Powder-coated aluminium frame',
    turnaround: '4–6 days installation',
    featured: true,
  },
  {
    id: 'metal-letters',
    index: '02.',
    category: 'Metal Letters',
    title: 'Gold Titanium, Brass & Steel Letters',
    summary:
      'Mirror-finish gold titanium, brushed brass, and 304-grade stainless steel architectural lettering crafted for offices, showrooms, and temple facades.',
    specs: 'CNC & laser fabricated · Concealed stud or warm halo LED mounting',
    turnaround: '5–7 days fabrication',
  },
  {
    id: 'house-name-plates',
    index: '03.',
    category: 'Name Plates',
    title: 'Custom House Name Plates',
    summary:
      'Bespoke Kannada and English residential name plates in layered acrylic, wood-grain laminate, brass motifs, and soft evening LED illumination.',
    specs: 'Kannada & English typography · Custom deity/floral laser inlays · Weather-sealed',
    turnaround: '2–4 days delivery',
  },
  {
    id: 'moving-led-video-wall',
    index: '04.',
    category: '3D & LED',
    title: 'Moving LED Displays & Video Walls',
    summary:
      'Programmable scrolling LED message boards and high-contrast outdoor video wall displays engineered for high-traffic Krishnarajapuram roads.',
    specs: 'Wi-Fi / USB content updates · Daylight-readable SMD LEDs · Surge protected',
    turnaround: '3–5 days setup',
  },
  {
    id: '2d-commercial-boards',
    index: '05.',
    category: '3D & LED',
    title: '2D Boards & Outdoor Arena Signage',
    summary:
      'Crisp flat-profile 2D acrylic signs and large-format heavy-duty outdoor banners for sports arenas, gyms, warehouses, and retail outlets.',
    specs: 'UV-stabilized print · Steel truss mounting · Full site installation',
    turnaround: '2–3 days turnaround',
    featured: true,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'koduru-gnanendra',
    reviewer: 'Koduru Gnanendra',
    timeframe: '3 months ago',
    projectType: 'Custom House Name Plate',
    quote:
      'Excellent service from Sri Tirumala 3D Boards! I got a custom house name plate made by them, and I am very happy with the overall experience. The design and finishing were excellent, the quality was good, and they understood exactly what I wanted.',
    ownerReply:
      'Thank you so much, Koduru Gnanendra, for choosing Sree Thirumala 3D Boards in Krishnarajapuram and for your wonderful feedback about our custom name plates.',
  },
  {
    id: 'rakshith-s',
    reviewer: 'Rakshith. S',
    timeframe: '1 month ago',
    projectType: 'Kannada LED House Name Plate',
    quote:
      'Really not expected this much quality — very good quality and high-grade finishing.',
    image: '/assets/aistudio/Screenshot_1-12-2026_15202_www.google.com_e9069da4.jpeg',
    imageAlt: 'Illuminated Kannada LED house name plate crafted by Sree Thirumala 3D Boards',
    imagePosition: 'object-[50%_76%]',
  },
  {
    id: 'sonunayik',
    reviewer: 'Sonunayik',
    timeframe: '5 months ago',
    projectType: 'Gold Mirror Ganesha Plaque',
    quote:
      'Thank you dear Suresh — great service and dependable build quality.',
    image: '/assets/aistudio/Screenshot_1-12-2026_152050_www.google.com_37e452a7.jpeg',
    imageAlt: 'Custom gold mirror acrylic Ganesha wall plaque on dark timber panel',
    imagePosition: 'object-[50%_78%]',
  },
  {
    id: 'dilli-2051',
    reviewer: 'Dilli 2051',
    timeframe: '1 month ago',
    projectType: 'MAC Sports Arena Board',
    quote:
      'Got good service from Suresh Bhai, thank you very much for the prompt delivery and installation.',
    image: '/assets/aistudio/Screenshot_1-12-2026_151931_www.google.com_19b3707d.jpeg',
    imageAlt: 'Large outdoor sports arena signboard installed for MAC Sports Arena',
    imagePosition: 'object-[50%_54%]',
  },
];

export const GOOGLE_REVIEW_SUMMARY =
  'Rated 5.0 across 99 Google reviews — customers consistently highlight custom 2D and 3D name plates, elegant lettering finishes, on-time delivery, and responsive workshop support.';
