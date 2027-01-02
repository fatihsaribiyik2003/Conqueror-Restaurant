export type DishTag =
  | "popular"
  | "chef"
  | "new"
  | "vegetarian"
  | "spicy"
  | "gluten-free";

export type ReviewCategory = "Akşam Yemeği" | "Kahvaltı" | "Özel Davet";

export type StaffRole = "admin" | "editor";

export type ReservationStatus = "beklemede" | "onaylandi" | "iptal";

export interface DishPortion {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
}

export interface DishShowcaseStage {
  kicker: string;
  backdropWord: string;
  moodMode: "light" | "dark";
  pairingNote: string;
}

export interface DishItem {
  id: string;
  categoryId: string;
  name: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  price: number;
  currency: string;
  prepTimeMinutes: number;
  calories: number;
  imageUrl: string;
  tags: DishTag[];
  inStock: boolean;
  isChefDailySpecial?: boolean;
  featuredOnHome?: boolean;
  showcaseStage?: DishShowcaseStage;
  chefRecommendationNote?: string;
  portions: DishPortion[];
}

export interface KitchenProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  durationOrTemp: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  guestName: string;
  guestTitle: string;
  category: ReviewCategory;
  visitDate: string;
  quote: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
}

export interface OpeningScheduleRow {
  id: string;
  days: string;
  hours: string;
  note: string;
}

export interface AtmospherePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ChefProfile {
  name: string;
  role: string;
  portraitUrl: string;
  quote: string;
  biography: string[];
  credentials: string[];
}

export interface RestaurantBrand {
  name: string;
  shortName: string;
  slogan: string;
  heroSubheadline: string;
  heroImageUrl: string;
  introHeadline: string;
  introParagraphs: string[];
  address: string;
  district: string;
  phone: string;
  email: string;
  coordinatesLabel: string;
  googleMapsUrl: string;
  dressCode: string;
  valetInfo: string;
}

export interface ReservationInput {
  date: string;
  time: string;
  guests: string;
  seatingArea: string;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface ReservationRecord extends ReservationInput {
  id: string;
  referenceCode: string;
  status: ReservationStatus;
  submittedAt: string;
}

export interface ReservationConfirmation {
  referenceCode: string;
  submittedAt: string;
  isMockMode: boolean;
  input: ReservationInput;
}

export interface ContactFormInput {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface ContactRecord extends ContactFormInput {
  id: string;
  ticketId: string;
  isResolved: boolean;
  submittedAt: string;
}

export interface ContactSubmissionResult {
  ticketId: string;
  submittedAt: string;
  isMockMode: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  title: string;
  role: StaffRole;
}
