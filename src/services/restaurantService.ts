import {
  MENU_CATEGORIES,
  MENU_DISHES,
} from "@/data/restaurantData";
import type {
  ContactFormInput,
  ContactSubmissionResult,
  DishItem,
  MenuCategory,
  ReservationConfirmation,
  ReservationInput,
} from "@/types/restaurant";

/**
 * Backend Bağlantı Notu:
 * `VITE_API_BASE_URL` ortam değişkeni tanımlandığında bu katman gerçek REST / Google Cloud Run
 * veya Firestore destekli API uçlarına (`GET /api/menu`, `POST /api/reservations`, `POST /api/contact`)
 * bağlanır. Tanımlı olmadığında sahte/gizli veritabanı kaydı taklidi yapmaz; açıkça ayrılmış
 * örnek katalog (`src/data/restaurantData.ts`) ile çalışır ve arayüzde entegrasyon durumunu şeffafça bildirir.
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

export function isLiveBackendConfigured(): boolean {
  return Boolean(API_BASE_URL);
}

export async function fetchMenuCatalog(options?: {
  simulateError?: boolean;
}): Promise<{
  categories: MenuCategory[];
  dishes: DishItem[];
  isMockMode: boolean;
}> {
  if (options?.simulateError) {
    throw new Error("Menü kataloğu yüklenirken bağlantı zaman aşımına uğradı.");
  }

  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/menu`);
    if (!response.ok) {
      throw new Error(`Sunucu yanıt hatası (HTTP ${response.status})`);
    }
    const data = (await response.json()) as {
      categories: MenuCategory[];
      dishes: DishItem[];
    };
    return {
      categories: data.categories,
      dishes: data.dishes,
      isMockMode: false,
    };
  }

  // Ağ yükleme durumunun (Skeleton) pürüzsüz görsel geçişi için kısa okuma gecikmesi
  await new Promise((resolve) => setTimeout(resolve, 240));

  return {
    categories: MENU_CATEGORIES,
    dishes: MENU_DISHES,
    isMockMode: true,
  };
}

export async function submitReservationRequest(
  input: ReservationInput
): Promise<ReservationConfirmation> {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error("Rezervasyon sunucusuna ulaşılamadı. Lütfen tekrar deneyin.");
    }
    return (await response.json()) as ReservationConfirmation;
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  const datePart = input.date.replace(/-/g, "").slice(4);
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);

  return {
    referenceCode: `CNQ-${datePart}-${randomSuffix}`,
    submittedAt: new Date().toISOString(),
    isMockMode: true,
    input,
  };
}

export async function submitContactInquiry(
  input: ContactFormInput
): Promise<ContactSubmissionResult> {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error("Mesajınız iletilemedi. Lütfen daha sonra tekrar deneyin.");
    }
    return (await response.json()) as ContactSubmissionResult;
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    ticketId: `MSG-${Math.floor(10000 + Math.random() * 90000)}`,
    submittedAt: new Date().toISOString(),
    isMockMode: true,
  };
}
