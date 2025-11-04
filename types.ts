
export interface ProductRecommendation {
  productName: string;
  price: number;
  reason: string;
  features: string[];
}

export interface ApiResponse {
  identifiedItem: string;
  recommendations: ProductRecommendation[];
}
