export type Locale = 'en' | 'ru' | 'uz';

export type ServiceId =
  | 'wet-cleaning'
  | 'post-disinfection'
  | 'kitchen-deep'
  | 'upholstery-carpet'
  | 'steam-sanitary';

export type PropertyType = 'apartment' | 'house' | 'office';

export type AddonId =
  | 'windows'
  | 'kitchen-deep'
  | 'ironing'
  | 'laundry'
  | 'bed-linen'
  | 'range-hood'
  | 'appliances-inside'
  | 'carpet-upholstery'
  | 'balcony'
  | 'tile-grout'
  | 'full-steam'
  | 'bathroom-wash';

export interface ServiceConfig {
  id: ServiceId;
  index: string;
  ratePerSqmUZS: number;
  minAreaSqm: number;
  minTotalUZS: number;
  image?: string;
  featuredSpan: 'wide' | 'standard';
  baseTeamSize: number;
}

export interface AddonConfig {
  id: AddonId;
  priceUZS: number;
  extraMinutes: number;
}

export interface EstimateInput {
  serviceId: ServiceId;
  propertyType: PropertyType;
  areaSqm: number;
  bathrooms: number;
  addons: AddonId[];
}

export interface EstimateResult {
  baseTotalUZS: number;
  bathroomFeeUZS: number;
  addonsTotalUZS: number;
  totalLowUZS: number;
  totalHighUZS: number;
  estimatedHoursLow: number;
  estimatedHoursHigh: number;
  teamSize: number;
}
