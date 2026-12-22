import type { AddonConfig, EstimateInput, EstimateResult, ServiceConfig } from '../types';

/**
 * Verified Diamond Cleaning business details from Instagram (@diamond_cleaning.uz).
 */
export const BUSINESS_CONFIG = {
  brandName: 'Diamond Cleaning',
  phoneDisplay: '+998 95 022 99 11',
  phoneHref: 'tel:+998950229911',
  instagramHandle: '@diamond_cleaning.uz',
  instagramUrl: 'https://instagram.com/diamond_cleaning.uz',
  telegramHandle: '@diamond_cleaningg',
  telegramUrl: 'https://t.me/diamond_cleaningg',
  hoursDisplay: '08:00 – 21:00',
  instagramFollowers: '2,683',
  instagramPosts: '51',
};

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_spotless_living_1797922452916.jpg',
  postRenovation: '/src/assets/images/service_post_renovation_1797922453515.jpg',
  sofaSteam: '/src/assets/images/service_sofa_steam_1797922453850.jpg',
  beforeKitchen: '/src/assets/images/result_before_kitchen_1797922452670.jpg',
  afterKitchenExact: '/src/assets/images/result_after_exact_1797922469361.jpg',
  completedKitchenShowcase: '/src/assets/images/result_after_kitchen_1797922453254.jpg',
} as const;

export const SERVICES: ServiceConfig[] = [
  {
    id: 'wet-cleaning',
    index: '01',
    ratePerSqmUZS: 12000,
    minAreaSqm: 35,
    minTotalUZS: 450000,
    image: IMAGES.postRenovation,
    featuredSpan: 'wide',
    baseTeamSize: 2,
  },
  {
    id: 'post-disinfection',
    index: '02',
    ratePerSqmUZS: 18000,
    minAreaSqm: 35,
    minTotalUZS: 650000,
    featuredSpan: 'standard',
    baseTeamSize: 2,
  },
  {
    id: 'upholstery-carpet',
    index: '03',
    ratePerSqmUZS: 11000,
    minAreaSqm: 25,
    minTotalUZS: 380000,
    image: IMAGES.sofaSteam,
    featuredSpan: 'standard',
    baseTeamSize: 1,
  },
  {
    id: 'kitchen-deep',
    index: '04',
    ratePerSqmUZS: 16000,
    minAreaSqm: 25,
    minTotalUZS: 420000,
    featuredSpan: 'standard',
    baseTeamSize: 2,
  },
  {
    id: 'steam-sanitary',
    index: '05',
    ratePerSqmUZS: 15000,
    minAreaSqm: 35,
    minTotalUZS: 550000,
    featuredSpan: 'wide',
    baseTeamSize: 2,
  },
];

/**
 * All 12 extra services from Diamond Cleaning's official Qo'shimcha Xizmatlar list.
 */
export const ADDONS: AddonConfig[] = [
  { id: 'windows', priceUZS: 140000, extraMinutes: 45 },
  { id: 'kitchen-deep', priceUZS: 240000, extraMinutes: 75 },
  { id: 'ironing', priceUZS: 90000, extraMinutes: 40 },
  { id: 'laundry', priceUZS: 80000, extraMinutes: 30 },
  { id: 'bed-linen', priceUZS: 60000, extraMinutes: 20 },
  { id: 'range-hood', priceUZS: 110000, extraMinutes: 45 },
  { id: 'appliances-inside', priceUZS: 160000, extraMinutes: 50 },
  { id: 'carpet-upholstery', priceUZS: 260000, extraMinutes: 60 },
  { id: 'balcony', priceUZS: 110000, extraMinutes: 40 },
  { id: 'tile-grout', priceUZS: 130000, extraMinutes: 45 },
  { id: 'full-steam', priceUZS: 180000, extraMinutes: 55 },
  { id: 'bathroom-wash', priceUZS: 120000, extraMinutes: 40 },
];

export function formatUZS(amount: number): string {
  const rounded = Math.round(amount / 5000) * 5000;
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const service = SERVICES.find((s) => s.id === input.serviceId) ?? SERVICES[0];

  const propertyMultiplier =
    input.propertyType === 'house' ? 1.12 : input.propertyType === 'office' ? 0.96 : 1;

  const effectiveArea = Math.max(input.areaSqm, service.minAreaSqm);
  const rawBase = effectiveArea * service.ratePerSqmUZS * propertyMultiplier;
  const baseTotalUZS = Math.max(rawBase, service.minTotalUZS);

  const extraBathrooms = Math.max(0, input.bathrooms - 1);
  const bathroomFeeUZS = extraBathrooms * 85000;

  const addonsTotalUZS = input.addons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.priceUZS : 0);
  }, 0);

  const addonMinutes = input.addons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.extraMinutes : 0);
  }, 0);

  const subtotal = baseTotalUZS + bathroomFeeUZS + addonsTotalUZS;

  const teamSize =
    service.baseTeamSize +
    (input.areaSqm >= 170 ? 2 : input.areaSqm >= 100 ? 1 : 0);

  const complexityFactor =
    input.serviceId === 'post-disinfection' ? 0.04 : input.serviceId === 'steam-sanitary' ? 0.036 : 0.028;

  const rawHours = (effectiveArea * complexityFactor) / Math.max(1, teamSize * 0.65) + addonMinutes / 60;
  const estimatedHoursLow = Math.max(2, Math.round(rawHours * 2) / 2);
  const estimatedHoursHigh = Math.round((estimatedHoursLow + 1) * 2) / 2;

  return {
    baseTotalUZS,
    bathroomFeeUZS,
    addonsTotalUZS,
    totalLowUZS: subtotal,
    totalHighUZS: subtotal * 1.12,
    estimatedHoursLow,
    estimatedHoursHigh,
    teamSize,
  };
}
