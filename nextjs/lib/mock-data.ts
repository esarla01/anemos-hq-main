/**
 * Local content for the CMS-driven pages.
 *
 * In the original Wix/Astro site these records came from Wix CMS collections
 * via `BaseCrudService.getAll(...)`. To keep this Next.js frontend fully
 * standalone (same visuals + functionality, no Wix backend) we serve the same
 * shapes from static data here. Swap these arrays for a real data source
 * (Wix SDK, a headless CMS, an API route, etc.) without touching the pages.
 */

export interface ProductHighlights {
  _id: string;
  highlightTitle?: string;
  description?: string;
  highlightImage?: string;
  material?: string;
  sensorType?: string;
}

export interface TechSpecifications {
  _id: string;
  specificationCategory?: string;
  details?: string;
  sensorType?: string;
  batteryLife?: string;
  compatibility?: string;
  supportedLanguages?: string;
}

export interface MembershipBenefits {
  _id: string;
  benefitTitle?: string;
  description?: string;
  benefitIcon?: string;
  pricingTier?: string;
  price?: number;
  aiInsightDescription?: string;
  learnMoreUrl?: string;
}

export interface CustomizationOptions {
  _id: string;
  colorName?: string;
  colorImage?: string;
  colorDescription?: string;
  colorHexCode?: string;
  isAvailable?: boolean;
}

export const productHighlights: ProductHighlights[] = [
  {
    _id: 'ph-1',
    highlightTitle: 'Wearable, Everywhere',
    description:
      'A 45mm sensor that clips to your bag, bike or belt. Weighing just 12g, ANEMOS goes wherever you go and tracks your air all day.',
    highlightImage: '/anemos-lifestyle.jpg',
    material: 'Aerospace-grade aluminium & premium polymers',
    sensorType: 'Bosch particulate matter sensor (PM1.0 / PM2.5 / PM10)',
  },
  {
    _id: 'ph-2',
    highlightTitle: 'Professional-Grade Accuracy',
    description:
      'Powered by Bosch sensor technology and supercharged by our proprietary AI, ANEMOS delivers lab-grade particle readings in real time.',
    highlightImage: '/anemos-device.jpg',
    material: 'Sealed IP67 housing',
    sensorType: 'Laser scattering photometer array',
  },
];

export const techSpecifications: TechSpecifications[] = [
  {
    _id: 'ts-1',
    specificationCategory: 'Sensing',
    details: 'Real-time particulate matter tracking across three particle sizes.',
    sensorType: 'PM1.0, PM2.5, PM10 (Bosch)',
    supportedLanguages: 'English, French, German, Spanish',
  },
  {
    _id: 'ts-2',
    specificationCategory: 'Power & Connectivity',
    details: 'All-day tracking with fast top-ups.',
    batteryLife: 'Up to 72 hours per charge',
    compatibility: 'iOS 15+, Android 11+, USB-C & wireless charging',
  },
  {
    _id: 'ts-3',
    specificationCategory: 'Build',
    details: '45mm diameter, 12g weight, IP67 water and dust resistant.',
    sensorType: 'Aerospace-grade aluminium body',
    compatibility: 'Clip, lanyard and belt mounts included',
  },
];

export const membershipBenefits: MembershipBenefits[] = [
  {
    _id: 'mb-1',
    benefitTitle: 'Basic',
    description: 'Everything you need to start measuring the air you breathe.',
    pricingTier: 'Basic',
    price: 4.99,
    aiInsightDescription: 'Daily exposure score with plain-English summaries.',
  },
  {
    _id: 'mb-2',
    benefitTitle: 'Premium',
    description: 'Full AI insights, source attribution and cleaner-route guidance.',
    pricingTier: 'Premium',
    price: 9.99,
    aiInsightDescription:
      'Aero AI assistant identifies pollution sources and recommends how to reduce exposure.',
  },
  {
    _id: 'mb-3',
    benefitTitle: 'Family',
    description: 'Premium features across up to five ANEMOS devices.',
    pricingTier: 'Family',
    price: 19.99,
    aiInsightDescription: 'Shared household insights and per-member exposure tracking.',
  },
];

export const customizationOptions: CustomizationOptions[] = [
  {
    _id: 'co-1',
    colorName: 'Storm Grey',
    colorDescription: 'A stealthy matte grey that disappears into everyday carry.',
    colorHexCode: '#4A4A4F',
    colorImage: '/anemos-device.jpg',
    isAvailable: true,
  },
  {
    _id: 'co-2',
    colorName: 'Arctic White',
    colorDescription: 'A clean, minimalist white finish with a soft-touch coating.',
    colorHexCode: '#F5F5F5',
    colorImage: '/anemos-lifestyle.jpg',
    isAvailable: true,
  },
  {
    _id: 'co-3',
    colorName: 'Signal Cyan',
    colorDescription: 'Our signature ANEMOS cyan for those who like to stand out.',
    colorHexCode: '#00C2FF',
    colorImage: '/anemos-device.jpg',
    isAvailable: true,
  },
];
