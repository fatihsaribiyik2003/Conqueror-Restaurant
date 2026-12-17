export type MenuBadgeTag =
  | "popular"
  | "new"
  | "spicy"
  | "vegetarian"
  | "chef";

export interface PortionOption {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  order: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  price: number;
  currency: string;
  imageUrl: string;
  prepTimeMinutes: number;
  calories: number;
  tags: MenuBadgeTag[];
  allergens: string[];
  portions: PortionOption[];
  available: boolean;
  order: number;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  openingHours: string;
  serviceNote: string;
}

export interface MenuPayload {
  restaurant: RestaurantInfo;
  categories: MenuCategory[];
  items: MenuItem[];
  source: "google-cloud-firestore" | "built-in-catalog";
  fetchedAt: string;
}
