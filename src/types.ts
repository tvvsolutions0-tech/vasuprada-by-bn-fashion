export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number; // Retail price in INR (₹)
  wholesalePrice: number; // Wholesale price in INR (₹)
  image: string;
  images: string[]; // multi-image view
  category: "Ethnic Wear" | "Designer Kurtis" | "Premium Dresses" | "Festive Collection" | "Party Wear" | "Accessories";
  description: string;
  details: string[];
  sizes: string[];
  rating: number;
  reviewsCount: number;
  badge?: string; // e.g. "Best Seller", "New Arrival", "Jaipur Handblock"
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  isWholesaleOrder: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  role: "Retail Buyer" | "Reseller Partner" | "Boutique Owner";
  text: string;
  avatar: string;
  socialHandle?: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  image: string;
  category: string;
  likes: number;
}
