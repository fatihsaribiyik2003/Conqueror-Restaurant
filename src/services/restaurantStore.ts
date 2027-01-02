import {
  createContext,
  createElement,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  INITIAL_CONTACTS,
  INITIAL_RESERVATIONS,
  INITIAL_STAFF,
  MENU_CATEGORIES,
  MENU_DISHES,
} from "@/data/restaurantData";
import type {
  ContactFormInput,
  ContactRecord,
  ContactSubmissionResult,
  DishItem,
  MenuCategory,
  ReservationConfirmation,
  ReservationInput,
  ReservationRecord,
  ReservationStatus,
  StaffMember,
  StaffRole,
} from "@/types/restaurant";

const STORAGE_KEY = "conqueror_restaurant_store_v5";

interface PersistedState {
  categories: MenuCategory[];
  dishes: DishItem[];
  reservations: ReservationRecord[];
  contacts: ContactRecord[];
  staff: StaffMember[];
  activeRole: StaffRole;
}

function loadInitialState(): PersistedState {
  if (typeof window === "undefined") {
    return {
      categories: MENU_CATEGORIES,
      dishes: MENU_DISHES,
      reservations: INITIAL_RESERVATIONS,
      contacts: INITIAL_CONTACTS,
      staff: INITIAL_STAFF,
      activeRole: "admin",
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        categories: MENU_CATEGORIES,
        dishes: MENU_DISHES,
        reservations: INITIAL_RESERVATIONS,
        contacts: INITIAL_CONTACTS,
        staff: INITIAL_STAFF,
        activeRole: "admin",
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      categories:
        parsed.categories && parsed.categories.length > 0
          ? parsed.categories
          : MENU_CATEGORIES,
      dishes:
        parsed.dishes && parsed.dishes.length > 0 ? parsed.dishes : MENU_DISHES,
      reservations: parsed.reservations ?? INITIAL_RESERVATIONS,
      contacts: parsed.contacts ?? INITIAL_CONTACTS,
      staff:
        parsed.staff && parsed.staff.length > 0 ? parsed.staff : INITIAL_STAFF,
      activeRole: parsed.activeRole ?? "admin",
    };
  } catch {
    return {
      categories: MENU_CATEGORIES,
      dishes: MENU_DISHES,
      reservations: INITIAL_RESERVATIONS,
      contacts: INITIAL_CONTACTS,
      staff: INITIAL_STAFF,
      activeRole: "admin",
    };
  }
}

interface RestaurantStoreValue extends PersistedState {
  canManageOperations: boolean;
  setActiveRole: (role: StaffRole) => void;
  saveCategory: (category: MenuCategory) => void;
  deleteCategory: (categoryId: string) => void;
  saveDish: (dish: DishItem) => void;
  deleteDish: (dishId: string) => void;
  toggleDishStock: (dishId: string, nextInStock?: boolean) => void;
  toggleChefSpecial: (dishId: string, nextSpecial?: boolean) => void;
  createReservation: (input: ReservationInput) => Promise<ReservationConfirmation>;
  updateReservationStatus: (id: string, status: ReservationStatus) => void;
  createContact: (input: ContactFormInput) => Promise<ContactSubmissionResult>;
  toggleContactResolved: (id: string) => void;
  saveStaffMember: (member: StaffMember) => void;
  updateStaffRole: (staffId: string, role: StaffRole) => void;
  removeStaffMember: (staffId: string) => void;
  resetDemoStore: () => void;
}

const RestaurantStoreContext = createContext<RestaurantStoreValue | null>(null);

export function RestaurantStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Gizli sekme kota sınırı aşılırsa bellek içi çalışmaya devam et
    }
  }, [state]);

  const setActiveRole = useCallback((role: StaffRole) => {
    setState((prev) => ({ ...prev, activeRole: role }));
  }, []);

  const saveCategory = useCallback((category: MenuCategory) => {
    setState((prev) => {
      const exists = prev.categories.some((c) => c.id === category.id);
      const categories = exists
        ? prev.categories.map((c) => (c.id === category.id ? category : c))
        : [...prev.categories, category];
      return { ...prev, categories };
    });
  }, []);

  const deleteCategory = useCallback((categoryId: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== categoryId),
    }));
  }, []);

  const saveDish = useCallback((dish: DishItem) => {
    setState((prev) => {
      const exists = prev.dishes.some((d) => d.id === dish.id);
      const dishes = exists
        ? prev.dishes.map((d) => (d.id === dish.id ? dish : d))
        : [dish, ...prev.dishes];
      return { ...prev, dishes };
    });
  }, []);

  const deleteDish = useCallback((dishId: string) => {
    setState((prev) => ({
      ...prev,
      dishes: prev.dishes.filter((d) => d.id !== dishId),
    }));
  }, []);

  const toggleDishStock = useCallback(
    (dishId: string, nextInStock?: boolean) => {
      setState((prev) => ({
        ...prev,
        dishes: prev.dishes.map((d) =>
          d.id === dishId
            ? { ...d, inStock: nextInStock ?? !d.inStock }
            : d
        ),
      }));
    },
    []
  );

  const toggleChefSpecial = useCallback(
    (dishId: string, nextSpecial?: boolean) => {
      setState((prev) => ({
        ...prev,
        dishes: prev.dishes.map((d) =>
          d.id === dishId
            ? {
                ...d,
                isChefDailySpecial: nextSpecial ?? !d.isChefDailySpecial,
              }
            : d
        ),
      }));
    },
    []
  );

  const createReservation = useCallback(
    async (input: ReservationInput): Promise<ReservationConfirmation> => {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const datePart = input.date.replace(/-/g, "").slice(4);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const referenceCode = `CNQ-${datePart}-${randomSuffix}`;
      const submittedAt = new Date().toISOString();

      const record: ReservationRecord = {
        ...input,
        id: `res-${Date.now()}`,
        referenceCode,
        status: "beklemede",
        submittedAt,
      };

      setState((prev) => ({
        ...prev,
        reservations: [record, ...prev.reservations],
      }));

      return {
        referenceCode,
        submittedAt,
        isMockMode: !import.meta.env.VITE_API_BASE_URL,
        input,
      };
    },
    []
  );

  const updateReservationStatus = useCallback(
    (id: string, status: ReservationStatus) => {
      setState((prev) => ({
        ...prev,
        reservations: prev.reservations.map((r) =>
          r.id === id ? { ...r, status } : r
        ),
      }));
    },
    []
  );

  const createContact = useCallback(
    async (input: ContactFormInput): Promise<ContactSubmissionResult> => {
      await new Promise((resolve) => setTimeout(resolve, 320));
      const ticketId = `MSG-${Math.floor(10000 + Math.random() * 90000)}`;
      const submittedAt = new Date().toISOString();

      const record: ContactRecord = {
        ...input,
        id: `cnt-${Date.now()}`,
        ticketId,
        isResolved: false,
        submittedAt,
      };

      setState((prev) => ({
        ...prev,
        contacts: [record, ...prev.contacts],
      }));

      return {
        ticketId,
        submittedAt,
        isMockMode: !import.meta.env.VITE_API_BASE_URL,
      };
    },
    []
  );

  const toggleContactResolved = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      contacts: prev.contacts.map((c) =>
        c.id === id ? { ...c, isResolved: !c.isResolved } : c
      ),
    }));
  }, []);

  const saveStaffMember = useCallback((member: StaffMember) => {
    setState((prev) => {
      const exists = prev.staff.some((s) => s.id === member.id);
      const staff = exists
        ? prev.staff.map((s) => (s.id === member.id ? member : s))
        : [...prev.staff, member];
      return { ...prev, staff };
    });
  }, []);

  const updateStaffRole = useCallback((staffId: string, role: StaffRole) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.map((s) => (s.id === staffId ? { ...s, role } : s)),
    }));
  }, []);

  const removeStaffMember = useCallback((staffId: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.filter((s) => s.id !== staffId),
    }));
  }, []);

  const resetDemoStore = useCallback(() => {
    const fresh: PersistedState = {
      categories: MENU_CATEGORIES,
      dishes: MENU_DISHES,
      reservations: INITIAL_RESERVATIONS,
      contacts: INITIAL_CONTACTS,
      staff: INITIAL_STAFF,
      activeRole: "admin",
    };
    setState(fresh);
  }, []);

  const value = useMemo<RestaurantStoreValue>(
    () => ({
      ...state,
      canManageOperations: state.activeRole === "admin",
      setActiveRole,
      saveCategory,
      deleteCategory,
      saveDish,
      deleteDish,
      toggleDishStock,
      toggleChefSpecial,
      createReservation,
      updateReservationStatus,
      createContact,
      toggleContactResolved,
      saveStaffMember,
      updateStaffRole,
      removeStaffMember,
      resetDemoStore,
    }),
    [
      state,
      setActiveRole,
      saveCategory,
      deleteCategory,
      saveDish,
      deleteDish,
      toggleDishStock,
      toggleChefSpecial,
      createReservation,
      updateReservationStatus,
      createContact,
      toggleContactResolved,
      saveStaffMember,
      updateStaffRole,
      removeStaffMember,
      resetDemoStore,
    ]
  );

  return createElement(
    RestaurantStoreContext.Provider,
    { value },
    children
  );
}

export function useRestaurantStore(): RestaurantStoreValue {
  const ctx = useContext(RestaurantStoreContext);
  if (!ctx) {
    throw new Error(
      "useRestaurantStore yalnızca RestaurantStoreProvider içinde kullanılabilir."
    );
  }
  return ctx;
}
