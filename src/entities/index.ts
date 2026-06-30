/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: aidifferentiators
 * Interface for AIDifferentiators
 */
export interface AIDifferentiators {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  capabilityExplanation?: string;
  /** @wixFieldType text */
  userBenefit?: string;
  /** @wixFieldType boolean */
  isPersonalized?: boolean;
  /** @wixFieldType boolean */
  supportsNaturalLanguage?: boolean;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  visual?: string;
}


/**
 * Collection ID: airqualityinsights
 * Interface for AirQualityInsights
 */
export interface AirQualityInsights {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  insightTitle?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType text */
  airQualityMetric?: string;
  /** @wixFieldType text */
  recommendation?: string;
  /** @wixFieldType text */
  insightCategory?: string;
}


/**
 * Collection ID: customizationoptions
 * Interface for CustomizationOptions
 */
export interface CustomizationOptions {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  finishName?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  finishImage?: string;
  /** @wixFieldType text */
  materialDescription?: string;
  /** @wixFieldType text */
  colorHexCode?: string;
  /** @wixFieldType boolean */
  isAvailable?: boolean;
}


/**
 * Collection ID: healthtrackingfeatures
 * Interface for HealthTrackingFeatures
 */
export interface HealthTrackingFeatures {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  featureName?: string;
  /** @wixFieldType text */
  shortDescription?: string;
  /** @wixFieldType text */
  longDescription?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  featureImage?: string;
  /** @wixFieldType text */
  keyBenefit?: string;
  /** @wixFieldType text */
  trackingDataType?: string;
}


/**
 * Collection ID: membershipbenefits
 * Interface for MembershipBenefits
 */
export interface MembershipBenefits {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  benefitTitle?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  benefitIcon?: string;
  /** @wixFieldType text */
  pricingTier?: string;
  /** @wixFieldType number */
  price?: number;
  /** @wixFieldType text */
  aiInsightDescription?: string;
  /** @wixFieldType url */
  learnMoreUrl?: string;
}


/**
 * Collection ID: productcomparisons
 * Interface for ProductComparisons
 */
export interface ProductComparisons {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  featureName?: string;
  /** @wixFieldType text */
  anemosCapability?: string;
  /** @wixFieldType text */
  atmotubeCapability?: string;
  /** @wixFieldType text */
  plumeLabsFlow2Capability?: string;
  /** @wixFieldType text */
  airBeamCapability?: string;
}


/**
 * Collection ID: producthighlights
 * Interface for ProductHighlights
 */
export interface ProductHighlights {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  batteryInfo?: string;
  /** @wixFieldType text */
  design?: string;
  /** @wixFieldType text */
  sensorDetails?: string;
  /** @wixFieldType text */
  particleTracking?: string;
  /** @wixFieldType text */
  connectivity?: string;
  /** @wixFieldType text */
  highlightTitle?: string;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  highlightImage?: string;
  /** @wixFieldType text */
  material?: string;
  /** @wixFieldType text */
  sensorType?: string;
}


/**
 * Collection ID: techspecifications
 * Interface for TechSpecifications
 */
export interface TechSpecifications {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  specificationCategory?: string;
  /** @wixFieldType text */
  details?: string;
  /** @wixFieldType text */
  sensorType?: string;
  /** @wixFieldType text */
  batteryLife?: string;
  /** @wixFieldType text */
  compatibility?: string;
  /** @wixFieldType text */
  supportedLanguages?: string;
}


/**
 * Collection ID: usecases
 * Interface for UseCases
 */
export interface UseCases {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  personaName?: string;
  /** @wixFieldType number */
  personaAge?: number;
  /** @wixFieldType text */
  healthCondition?: string;
  /** @wixFieldType text */
  personaDescription?: string;
  /** @wixFieldType text */
  useCaseScenario?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  personaImage?: string;
}
