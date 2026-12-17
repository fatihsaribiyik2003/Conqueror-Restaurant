export type DietaryTag =
  | "chef-signature"
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "spicy"
  | "popular";

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  order: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  ingredients: string[];
  price: number;
  currency: string;
  imageUrl: string;
  prepTimeMinutes: number;
  calories: number;
  tags: DietaryTag[];
  allergens: string[];
  available: boolean;
  featured?: boolean;
  order: number;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  story: string;
  openingHours: string;
  address: string;
  phone: string;
  wifiName: string;
  wifiNote: string;
  serviceNote: string;
}

export interface MenuPayload {
  restaurant: RestaurantInfo;
  categories: MenuCategory[];
  items: MenuItem[];
  source: "google-cloud-firestore" | "built-in-catalog";
  fetchedAt: string;
}
