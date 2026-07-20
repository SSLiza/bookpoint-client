export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  createdAt?: string;
}

export interface Book {
  _id: string;

  title: string;
  author: string;
  category: string;

  price: number;
  condition: string;
  description: string;

  coverImage: string;
  images?: string[];

  language: string;
  publisher: string;
  year: number;

  sellerName: string;
  sellerEmail: string;
  sellerId: string;

  stock: number;

  rating: number;
  reviewCount: number;

  status: "available" | "sold";

  createdAt?: string;
}

export interface PricingTier {
  condition: string;
  averagePrice: number;
}

export interface PricingAnalysis {
  suggestedPrice: number;
  pricingTiers: PricingTier[];
  valuationFactors: string[];
  demandRating: string;
  score: number;
}

export interface ReaderGuide {
  synopsis: string;
  keyTakeaways: string[];
  targetAudience: string;
  recommendedFor: string[];
}

export interface ListingEnhancement {
  seoTitle: string;
  enhancedDescription: string;
  sellingPoints: string[];
  tags: string[];
}

export interface PromoKit {
  strategy: string;
  socialPosts: Array<{ platform: string; content: string }>;
  promoAngles: string[];
}

export interface BookSalesKit {
  _id: string;
  bookId: string;
  pricing?: PricingAnalysis;
  guide?: ReaderGuide;
  enhancement?: ListingEnhancement;
  promo?: PromoKit;
  createdAt: string;
}

export interface Order {
  _id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  price: number;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  createdAt: string;
}

export interface ChatMessage {
  sender: "user" | "ai";
  text: string;
  createdAt: string;
}

export interface ChatSession {
  _id: string;
  bookId: string;
  messages: ChatMessage[];
  updatedAt: string;
}
