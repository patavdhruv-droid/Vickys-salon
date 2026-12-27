import heroSalonImg from '../assets/images/hero-salon.png';
import stylistVickyImg from '../assets/images/stylist-vicky.png';
import lookbookTexturedFlowImg from '../assets/images/lookbook-textured-flow.png';
import lookbookCurlTaperImg from '../assets/images/lookbook-curl-taper.png';
import lookbookFoilBalayageImg from '../assets/images/lookbook-foil-balayage.png';
import lookbookSkinFadeImg from '../assets/images/lookbook-skin-fade.png';
import lookbookFadeBeardImg from '../assets/images/lookbook-fade-beard.png';
import lookbookStudioCraftImg from '../assets/images/lookbook-studio-craft.png';

export type ServiceCategoryId = 'haircuts' | 'color' | 'grooming' | 'rituals';

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  duration: string;
  durationMinutes: number;
  description: string;
}

export interface EventPackage {
  id: string;
  kicker: string;
  name: string;
  basePrice: number;
  baseDurationMinutes: number;
  description: string;
  includes: string[];
  bookingCategory: string;
}

export interface PackageAddon {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
}

export interface ClientReview {
  id: string;
  name: string;
  service: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  mobileLabel: string;
  bookingValue: string;
  items: ServiceItem[];
}

export interface StudioPillar {
  index: string;
  label: string;
  title: string;
  description: string;
}

export interface LookbookItem {
  id: string;
  src: string;
  title: string;
  description: string;
  tag: string;
  serviceBookingValue: string;
  objectPosition?: string;
}

export const SALON_INFO = {
  brandShort: "VICKY'S",
  brandSub: 'Professional Salon',
  fullName: "Vicky's Professional Salon",
  heroLockup: ["Vicky's", 'Professionals'],
  locationLabel: 'Bhusawal • Unisex Hair & Grooming Atelier',
  locationShort: 'Bhusawal • Unisex Atelier',
  rating: '4.7',
  reviewCount: '436+ Google Reviews',
  reviewCountCompact: '(436+)',
  hoursShort: 'Tue–Sun • 9:30 AM – 10:00 PM',
  hoursCompact: 'Tue–Sun • 9:30 AM–10 PM',
  hoursFull: 'Tue–Sun: 9:30 AM – 10:00 PM',
  closedDay: 'Monday Closed',
  addressLine1: 'New Satara, Juna Satara, Bhusawal,',
  addressLine2: 'Maharashtra 425201',
  phoneDisplay: '+91 95954 30088',
  phoneHref: 'tel:+919595430088',
  whatsappNumber: '919595430088',
  mapsUrl: "https://maps.google.com/?q=Vicky's+Professional+New+Satara+Juna+Satara+Bhusawal",
  instagramUrl: 'https://instagram.com',
} as const;

export const HERO_IMAGE = heroSalonImg;
export const STYLIST_IMAGE = stylistVickyImg;

export const MARQUEE_ITEMS = [
  'Precision Haircuts',
  'Balayage & Dimensional Color',
  'Beard Architecture',
  'Keratin & Silk Smoothing',
  'Zero-Wait WhatsApp Booking',
  '4.7★ Rated in Bhusawal',
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'haircuts',
    label: 'Haircuts & Styling',
    mobileLabel: 'Haircuts',
    bookingValue: 'Haircuts & Styling',
    items: [
      {
        id: 'signature-haircut',
        name: 'Signature Haircut by Vicky Bhai',
        price: '₹250',
        priceValue: 250,
        duration: '35 min',
        durationMinutes: 35,
        description: 'Tailored scissor & clipper architecture mapped to your bone structure.',
      },
      {
        id: 'precision-skin-fade',
        name: 'Precision Skin Fade',
        price: '₹350',
        priceValue: 350,
        duration: '40 min',
        durationMinutes: 40,
        description: 'Seamless zero-fade transition with textured top styling.',
      },
      {
        id: 'womens-layered-cut',
        name: "Women's Layered Cut & Blowout",
        price: '₹599',
        priceValue: 599,
        duration: '50 min',
        durationMinutes: 50,
        description: 'Movement-rich layers finished with a voluminous round-brush blowout.',
      },
      {
        id: 'keratin-silk-smoothing',
        name: 'Keratin & Silk Smoothing',
        price: '₹2,499',
        priceValue: 2499,
        duration: '2–3 hrs',
        durationMinutes: 150,
        description: 'Frizz-taming amino keratin infusion for mirror-like shine.',
      },
    ],
  },
  {
    id: 'color',
    label: 'Color & Balayage',
    mobileLabel: 'Color',
    bookingValue: 'Color & Balayage',
    items: [
      {
        id: 'dimensional-balayage',
        name: 'Dimensional Balayage',
        price: '₹3,200',
        priceValue: 3200,
        duration: '2.5 hrs',
        durationMinutes: 150,
        description: 'Hand-painted sun-lit ribbons with ammonia-free gloss toner.',
      },
      {
        id: 'global-hair-color',
        name: 'Global Hair Color',
        price: '₹1,499',
        priceValue: 1499,
        duration: '75 min',
        durationMinutes: 75,
        description: 'Rich, even root-to-tip coverage with bond-protecting serum.',
      },
      {
        id: 'mens-crown-highlights',
        name: "Men's Crown Highlights",
        price: '₹899',
        priceValue: 899,
        duration: '60 min',
        durationMinutes: 60,
        description: 'Subtle espresso and caramel tones to accentuate textured cuts.',
      },
      {
        id: 'root-touchup-gloss',
        name: 'Root Touch-Up & Gloss',
        price: '₹799',
        priceValue: 799,
        duration: '45 min',
        durationMinutes: 45,
        description: 'Seamless grey blending and restorative shine treatment.',
      },
    ],
  },
  {
    id: 'grooming',
    label: 'Grooming & Beard',
    mobileLabel: 'Grooming',
    bookingValue: 'Grooming & Beard',
    items: [
      {
        id: 'beard-sculpting',
        name: 'Beard Sculpting & Line-Up',
        price: '₹150',
        priceValue: 150,
        duration: '20 min',
        durationMinutes: 20,
        description: 'Straight-razor cheek & neck definition with cedarwood beard balm.',
      },
      {
        id: 'royal-hot-towel-shave',
        name: 'Royal Hot-Towel Shave',
        price: '₹200',
        priceValue: 200,
        duration: '25 min',
        durationMinutes: 25,
        description: 'Eucalyptus steam towel, sandalwood lather, and cooling alum finish.',
      },
      {
        id: 'cut-beard-combo',
        name: 'Cut & Beard Atelier Combo',
        price: '₹350',
        priceValue: 350,
        duration: '50 min',
        durationMinutes: 50,
        description: 'Complete hair architecture paired with bespoke beard sculpting.',
      },
      {
        id: 'groom-makeover-package',
        name: 'Groom Makeover Package',
        price: '₹1,999',
        priceValue: 1999,
        duration: '2 hrs',
        durationMinutes: 120,
        description: 'Signature cut, beard sculpt, gold facial, D-tan & event styling.',
      },
    ],
  },
  {
    id: 'rituals',
    label: 'Scalp & Skin Rituals',
    mobileLabel: 'Rituals',
    bookingValue: 'Scalp & Skin Rituals',
    items: [
      {
        id: 'botanical-hair-spa',
        name: 'Botanical Hair Spa',
        price: '₹699',
        priceValue: 699,
        duration: '50 min',
        durationMinutes: 50,
        description: 'Deep moisture mask, ultrasonic mist, and 20-minute acupressure massage.',
      },
      {
        id: 'charcoal-cleanup',
        name: 'Activated Charcoal Cleanup',
        price: '₹499',
        priceValue: 499,
        duration: '35 min',
        durationMinutes: 35,
        description: 'Pore-refining bamboo charcoal detox and soothing aloe hydration.',
      },
      {
        id: 'radiance-gold-facial',
        name: 'Radiance Gold Facial',
        price: '₹1,199',
        priceValue: 1199,
        duration: '60 min',
        durationMinutes: 60,
        description: 'Lymphatic sculpting massage with 24K botanical glow serum.',
      },
      {
        id: 'detan-brightening',
        name: 'De-Tan & Brightening Therapy',
        price: '₹399',
        priceValue: 399,
        duration: '30 min',
        durationMinutes: 30,
        description: 'Gentle lactic & botanical pack to restore even, rested tone.',
      },
    ],
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    index: '01 • Master Stylist',
    label: 'Master Stylist',
    title: 'Personal Consultations with Vicky Bhai',
    description:
      'Every cut begins with face-shape mapping and tailored scissor-and-clipper precision.',
  },
  {
    index: '02 • Scheduling',
    label: 'Scheduling',
    title: 'Zero-Wait WhatsApp Slot Booking',
    description:
      'Reserve your preferred time ahead on WhatsApp so you walk straight into the chair.',
  },
  {
    index: '03 • Hospitality',
    label: 'Hospitality',
    title: 'Friendly Vibe & UPI / NFC Checkout',
    description:
      'Welcoming unisex studio atmosphere, reasonable prices, and effortless digital payments.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'textured-flow',
    src: lookbookTexturedFlowImg,
    title: 'Textured Flow & Layering',
    description: 'Medium-length layered scissor cut with natural volume',
    tag: 'Men',
    serviceBookingValue: 'Haircuts & Styling',
    objectPosition: 'object-top',
  },
  {
    id: 'curl-taper',
    src: lookbookCurlTaperImg,
    title: 'Curl Definition & Taper',
    description: 'Sculpted natural curls with clean side taper',
    tag: 'Men',
    serviceBookingValue: 'Haircuts & Styling',
    objectPosition: 'object-top',
  },
  {
    id: 'foil-balayage',
    src: lookbookFoilBalayageImg,
    title: 'Precision Foil Balayage',
    description: 'Hand-painted dimensional highlights & gloss',
    tag: 'Color',
    serviceBookingValue: 'Color & Balayage',
    objectPosition: 'object-center',
  },
  {
    id: 'skin-fade',
    src: lookbookSkinFadeImg,
    title: 'Sharp Skin Fade',
    description: 'Seamless zero-fade transition with textured top',
    tag: 'Men',
    serviceBookingValue: 'Haircuts & Styling',
    objectPosition: 'object-top',
  },
  {
    id: 'fade-beard-craft',
    src: lookbookFadeBeardImg,
    title: 'Fade & Beard Craft',
    description: 'Precision fade and sculpted beard with Vicky Bhai',
    tag: 'Grooming',
    serviceBookingValue: 'Grooming & Beard',
    objectPosition: 'object-top',
  },
  {
    id: 'studio-craft-vicky',
    src: lookbookStudioCraftImg,
    title: 'Studio Craft by Vicky',
    description: 'Vicky Bhai with a satisfied grooming client',
    tag: 'Bhusawal',
    serviceBookingValue: 'Haircuts & Styling',
    objectPosition: 'object-top',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-rohan',
    name: 'Rohan Deshmukh',
    service: 'Precision Skin Fade & Beard',
    rating: 5,
    quote:
      'Vicky Bhai takes his time with every blend. Best zero fade in Bhusawal, clean studio vibe, and booking ahead on WhatsApp meant zero waiting.',
    dateLabel: 'Google Review · 2 weeks ago',
  },
  {
    id: 'review-snehal',
    name: 'Snehal Kulkarni',
    service: 'Dimensional Balayage & Cut',
    rating: 5,
    quote:
      'Asked for subtle caramel movement without harsh bleaching. The consultation was honest, pricing was completely transparent, and the finish held beautifully.',
    dateLabel: 'Google Review · 1 month ago',
  },
  {
    id: 'review-pratik',
    name: 'Pratik Patil',
    service: 'Groom Makeover Package',
    rating: 5,
    quote:
      'Booked my wedding grooming session here—haircut, beard sculpt, and gold facial. Calm atmosphere, warm hospitality, and super sharp attention to detail.',
    dateLabel: 'Google Review · 1 month ago',
  },
  {
    id: 'review-aditya',
    name: 'Aditya Joshi',
    service: 'Signature Haircut & Hair Spa',
    rating: 5,
    quote:
      'Easily the most consistent salon in New Satara. They actually listen to your hair texture instead of rushing through a generic cut.',
    dateLabel: 'Google Review · 2 months ago',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'classic-groom',
    kicker: '01 · Wedding Signature',
    name: 'Classic Groom Suite',
    basePrice: 1999,
    baseDurationMinutes: 120,
    description:
      'Unhurried pre-wedding preparation led personally by Vicky Bhai for camera-ready confidence.',
    includes: [
      'Signature Haircut or Skin Fade',
      'Beard Sculpting & Razor Line-Up',
      'Radiance Gold Facial',
      'De-Tan & Event Styling Finish',
    ],
    bookingCategory: 'Grooming & Beard',
  },
  {
    id: 'duo-event',
    kicker: '02 · For Two',
    name: 'Groom & Best-Man Duo',
    basePrice: 3499,
    baseDurationMinutes: 150,
    description:
      'Side-by-side reserved chairs for wedding mornings, receptions, and family milestones.',
    includes: [
      'Two Precision Haircuts',
      'Two Beard Sculpt & Steam Finishes',
      'Activated Charcoal Cleanups',
      'Priority Zero-Wait Chair Booking',
    ],
    bookingCategory: 'Grooming & Beard',
  },
  {
    id: 'festive-radiance',
    kicker: '03 · Unisex Glow',
    name: 'Festive Hair & Glow Ritual',
    basePrice: 2799,
    baseDurationMinutes: 135,
    description:
      'Restorative hair shine paired with brightening skin care for Diwali, engagements, and celebrations.',
    includes: [
      'Tailored Cut & Blowout Styling',
      'Botanical Hair Spa Infusion',
      'Radiance Gold Facial',
      'Finishing Shine Serum',
    ],
    bookingCategory: 'Scalp & Skin Rituals',
  },
];

export const PACKAGE_ADDONS: PackageAddon[] = [
  { id: 'addon-highlights', name: "Men's Crown Highlights", price: 899, durationMinutes: 60 },
  { id: 'addon-hot-shave', name: 'Royal Hot-Towel Shave', price: 200, durationMinutes: 25 },
  { id: 'addon-hair-spa', name: 'Botanical Hair Spa', price: 699, durationMinutes: 50 },
  { id: 'addon-detan', name: 'Express De-Tan', price: 399, durationMinutes: 30 },
];

export const STUDIO_WEEKLY_HOURS = [
  { days: 'Tuesday', short: 'Tue', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Wednesday', short: 'Wed', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Thursday', short: 'Thu', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Friday', short: 'Fri', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Saturday', short: 'Sat', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Sunday', short: 'Sun', hours: '9:30 AM – 10:00 PM', closed: false },
  { days: 'Monday', short: 'Mon', hours: 'Closed', closed: true },
] as const;

export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
}

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}

export const TIME_SLOTS = [
  'Flexible / Any available slot',
  'Morning (9:30 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 10:00 PM)',
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
