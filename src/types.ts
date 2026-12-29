export type BrandId = 'kuroda' | 'hanasoft' | 'polyform' | 'taipei';

export type CategoryId =
  | 'all'
  | 'silicone'
  | 'smart'
  | 'evogel'
  | 'tpe'
  | 'inserts'
  | 'busts'
  | 'wholesale'
  | 'care';

export type MarketMode = 'b2c' | 'b2b';

export interface BrandInfo {
  id: BrandId;
  name: string;
  shortName: string;
  country: string;
  city: string;
  countryCode: 'JP' | 'KR' | 'CN' | 'TW';
  founded: number;
  specialty: string;
  tagline: string;
  description: string;
  certifications: string[];
  leadTime: string;
  accentColor: string;
  heroImage: string;
}

export interface PriceTier {
  minQty: number;
  label: string;
  unitNetPrice: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  brandId: BrandId;
  category: Exclude<CategoryId, 'all'>;
  image: string;
  gallery: string[];
  badge?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  retailGrossPrice: number;
  wholesaleNetPrice: number;
  suggestedRetailGross: number;
  moq: number;
  stockCount: number;
  warehouseZone: string;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  variants: ProductVariant[];
  tiers: PriceTier[];
  specs: {
    material: string;
    shoreHardness: string;
    weightKg: number;
    heightCm: number;
    skeleton: string;
    warrantyMonths: number;
    hsCode: string;
    packaging: string;
    bustOptions?: string;
    insertSpec?: string;
    depthOptions?: string;
    dramaLevel?: string;
    powerSupply?: string;
    thermalControl?: string;
  };
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  variantName: string;
  quantity: number;
  customSummary?: string;
  customRetailGross?: number;
  customWholesaleNet?: number;
}

export interface FaqItem {
  id: string;
  category: 'Dyskrecja' | 'Części i Moduły' | 'Hurt B2B' | 'Materiały';
  question: string;
  answer: string;
}
