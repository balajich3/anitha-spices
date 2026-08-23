export interface WeightOption {
  label: string; // e.g., "1 kg", "1/4 kg (250g)", "100 g"
  shortLabel: string; // e.g., "1kg", "250g", "100g"
  price: number; // e.g., 300, 80, 35
}

export type SpiceCategory = 'all' | 'pure_ground' | 'chilli_powder' | 'blended_masala' | 'sacred';

export interface SpiceItem {
  id: string;
  name: string;
  teluguName?: string;
  category: 'pure_ground' | 'chilli_powder' | 'blended_masala' | 'sacred';
  tagline: string;
  description: string;
  weights: WeightOption[];
  defaultWeightIndex: number;
  image: string;
  badge?: string;
  benefits: string[];
  bestFor: string[];
  isPopular?: boolean;
}

export interface CartItem {
  cartId: string; // unique ID combining spiceId and weight label
  spice: SpiceItem;
  selectedWeight: WeightOption;
  quantity: number;
}
