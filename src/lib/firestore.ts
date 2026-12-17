import { Firestore } from "@google-cloud/firestore";
import {
  DEFAULT_CATEGORIES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_RESTAURANT_INFO,
} from "@/data/defaultMenu";
import {
  MenuCategory,
  MenuItem,
  MenuPayload,
  RestaurantInfo,
} from "@/types/menu";

let firestoreInstance: Firestore | null = null;

const CATEGORIES_COLLECTION =
  process.env.FIRESTORE_COLLECTION_CATEGORIES || "menu_categories";
const ITEMS_COLLECTION =
  process.env.FIRESTORE_COLLECTION_MENU || "menu_items";
const SETTINGS_COLLECTION = "restaurant_settings";

/**
 * Checks whether Google Cloud Firestore querying is enabled.
 * Automatically activates when ENABLE_FIRESTORE="true" or when running on
 * Google Cloud Run (K_SERVICE is set) unless explicitly disabled.
 */
export function isFirestoreEnabled(): boolean {
  if (process.env.ENABLE_FIRESTORE === "false") {
    return false;
  }
  if (process.env.ENABLE_FIRESTORE === "true") {
    return true;
  }
  return Boolean(process.env.K_SERVICE);
}

/**
 * Lazily initializes the official @google-cloud/firestore client using
 * Google Cloud Application Default Credentials (zero key-file needed on Cloud Run).
 */
export function getFirestoreClient(): Firestore {
  if (!firestoreInstance) {
    const projectId =
      process.env.GOOGLE_CLOUD_PROJECT ||
      process.env.GCLOUD_PROJECT ||
      undefined;
    const databaseId = process.env.FIRESTORE_DATABASE_ID || "(default)";

    firestoreInstance = new Firestore({
      ...(projectId ? { projectId } : {}),
      databaseId,
      ignoreUndefinedProperties: true,
    });
  }

  return firestoreInstance;
}

/**
 * Fetches the live restaurant menu from Google Cloud Firestore.
 * Gracefully falls back to the built-in Conqueror Restaurant catalog if Firestore
 * has not yet been created or seeded in Google Cloud Console—preventing 500 errors on Cloud Run.
 */
export async function getRestaurantMenuPayload(): Promise<MenuPayload> {
  if (!isFirestoreEnabled()) {
    return {
      restaurant: DEFAULT_RESTAURANT_INFO,
      categories: DEFAULT_CATEGORIES,
      items: DEFAULT_MENU_ITEMS,
      source: "built-in-catalog",
      fetchedAt: new Date().toISOString(),
    };
  }

  try {
    const db = getFirestoreClient();

    const [categoriesSnap, itemsSnap, restaurantDoc] = await Promise.all([
      db.collection(CATEGORIES_COLLECTION).orderBy("order", "asc").get(),
      db.collection(ITEMS_COLLECTION).orderBy("order", "asc").get(),
      db.collection(SETTINGS_COLLECTION).doc("profile").get(),
    ]);

    if (categoriesSnap.empty || itemsSnap.empty) {
      return {
        restaurant: DEFAULT_RESTAURANT_INFO,
        categories: DEFAULT_CATEGORIES,
        items: DEFAULT_MENU_ITEMS,
        source: "built-in-catalog",
        fetchedAt: new Date().toISOString(),
      };
    }

    const categories = categoriesSnap.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as MenuCategory
    );
    const items = itemsSnap.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as MenuItem
    );
    const restaurant = restaurantDoc.exists
      ? (restaurantDoc.data() as RestaurantInfo)
      : DEFAULT_RESTAURANT_INFO;

    return {
      restaurant,
      categories,
      items,
      source: "google-cloud-firestore",
      fetchedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.warn(
      "[Conqueror Restaurant] Firestore okunamadı, yerleşik katalog kullanılıyor:",
      error instanceof Error ? error.message : error
    );

    return {
      restaurant: DEFAULT_RESTAURANT_INFO,
      categories: DEFAULT_CATEGORIES,
      items: DEFAULT_MENU_ITEMS,
      source: "built-in-catalog",
      fetchedAt: new Date().toISOString(),
    };
  }
}

/**
 * Seeds Google Cloud Firestore with the initial Conqueror Restaurant categories,
 * menu items, and restaurant profile using an atomic batch write.
 */
export async function seedFirestoreMenu(): Promise<{
  categoriesWritten: number;
  itemsWritten: number;
}> {
  const db = getFirestoreClient();
  const batch = db.batch();

  const profileRef = db.collection(SETTINGS_COLLECTION).doc("profile");
  batch.set(profileRef, DEFAULT_RESTAURANT_INFO, { merge: true });

  for (const category of DEFAULT_CATEGORIES) {
    const ref = db.collection(CATEGORIES_COLLECTION).doc(category.id);
    batch.set(ref, category, { merge: true });
  }

  for (const item of DEFAULT_MENU_ITEMS) {
    const ref = db.collection(ITEMS_COLLECTION).doc(item.id);
    batch.set(ref, item, { merge: true });
  }

  await batch.commit();

  return {
    categoriesWritten: DEFAULT_CATEGORIES.length,
    itemsWritten: DEFAULT_MENU_ITEMS.length,
  };
}
