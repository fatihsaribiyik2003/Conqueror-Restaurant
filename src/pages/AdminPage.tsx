import { type FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "@astryxdesign/core/AppShell";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Drawer } from "@astryxdesign/core/Drawer";
import { FormLayout } from "@astryxdesign/core/FormLayout";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { List, ListItem } from "@astryxdesign/core/List";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { Section } from "@astryxdesign/core/Section";
import { Selector } from "@astryxdesign/core/Selector";
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav";
import { StackItem } from "@astryxdesign/core/Stack";
import { Switch } from "@astryxdesign/core/Switch";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Theme } from "@astryxdesign/core/theme";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import {
  CalendarCheck,
  Download,
  ExternalLink,
  Layers,
  Mail,
  Menu,
  Plus,
  QrCode,
  RotateCcw,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import QRCode from "qrcode";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { DISH_TAG_LABEL, formatLira } from "@/components/DishCard";
import { RESTAURANT_BRAND } from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
import type {
  DishItem,
  DishTag,
  MenuCategory,
  ReservationStatus,
  StaffRole,
} from "@/types/restaurant";

type AdminSectionId =
  | "dishes"
  | "categories"
  | "qr"
  | "reservations"
  | "contacts"
  | "staff";

const ROLE_OPTIONS = [
  {
    value: "admin",
    label: "Restoran Sahibi (admin)",
    description: "Menü, stok, QR, rezervasyon ve personel yetkisi",
  },
  {
    value: "editor",
    label: "Mutfak / Menü Editörü (editor)",
    description: "Kategori, yemek, fiyat, stok ve masa QR yetkisi",
  },
];

const EDITABLE_TAGS: DishTag[] = [
  "popular",
  "chef",
  "new",
  "spicy",
  "vegetarian",
  "gluten-free",
];

const QUICK_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const DEFAULT_FOOD_PHOTO =
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85";

function triggerDownload(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function AdminPage() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const {
    categories,
    dishes,
    reservations,
    contacts,
    staff,
    activeRole,
    canManageOperations,
    setActiveRole,
    saveCategory,
    deleteCategory,
    saveDish,
    deleteDish,
    toggleDishStock,
    toggleChefSpecial,
    updateReservationStatus,
    toggleContactResolved,
    saveStaffMember,
    updateStaffRole,
    removeStaffMember,
    resetDemoStore,
  } = useRestaurantStore();

  const [activeSection, setActiveSection] = useState<AdminSectionId>("dishes");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Yemek Filtreleri
  const [dishSearch, setDishSearch] = useState<string>("");
  const [dishCategoryFilter, setDishCategoryFilter] = useState<string>("all");

  // Yemek Ekleme / Düzenleme Çekmecesi
  const [isDishDrawerOpen, setIsDishDrawerOpen] = useState<boolean>(false);
  const [editingDishId, setEditingDishId] = useState<string | null>(null);
  const [dishName, setDishName] = useState<string>("");
  const [dishCategoryId, setDishCategoryId] = useState<string>(
    categories[0]?.id ?? "baslangiclar"
  );
  const [dishPrice, setDishPrice] = useState<number>(650);
  const [dishImageUrl, setDishImageUrl] = useState<string>(DEFAULT_FOOD_PHOTO);
  const [dishShortDesc, setDishShortDesc] = useState<string>("");
  const [dishFullDesc, setDishFullDesc] = useState<string>("");
  const [dishIngredientsText, setDishIngredientsText] = useState<string>("");
  const [dishAllergensText, setDishAllergensText] = useState<string>("");
  const [dishTags, setDishTags] = useState<DishTag[]>([]);
  const [dishInStock, setDishInStock] = useState<boolean>(true);
  const [dishChefSpecial, setDishChefSpecial] = useState<boolean>(false);
  const [dishFormError, setDishFormError] = useState<string | null>(null);

  // Kategori Çekmecesi
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] =
    useState<boolean>(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null
  );
  const [categoryName, setCategoryName] = useState<string>("");
  const [categoryDescription, setCategoryDescription] = useState<string>("");
  const [categoryFormError, setCategoryFormError] = useState<string | null>(
    null
  );

  // Masa QR Kod Üretici
  const [qrTableNumber, setQrTableNumber] = useState<number>(5);
  const [qrBaseUrl, setQrBaseUrl] = useState<string>(() =>
    typeof window !== "undefined"
      ? window.location.origin
      : "https://conqueror-restaurant.vercel.app"
  );
  const [qrPngDataUrl, setQrPngDataUrl] = useState<string>("");
  const [qrSvgMarkup, setQrSvgMarkup] = useState<string>("");

  // Rezervasyon Filtresi
  const [reservationFilter, setReservationFilter] = useState<
    "all" | ReservationStatus
  >("all");

  // Yeni Personel Çekmecesi
  const [isStaffDrawerOpen, setIsStaffDrawerOpen] = useState<boolean>(false);
  const [staffName, setStaffName] = useState<string>("");
  const [staffEmail, setStaffEmail] = useState<string>("");
  const [staffTitle, setStaffTitle] = useState<string>("");
  const [staffRole, setStaffRole] = useState<StaffRole>("editor");
  const [staffFormError, setStaffFormError] = useState<string | null>(null);

  const normalizedBaseUrl = qrBaseUrl.trim().replace(/\/+$/, "");
  const safeTableNo = Math.max(1, Math.min(99, Math.round(qrTableNumber || 1)));
  const qrTargetUrl = `${normalizedBaseUrl}/qr-menu?masa=${safeTableNo}`;

  useEffect(() => {
    let cancelled = false;

    const generateQrAssets = async () => {
      try {
        const [pngUrl, svgText] = await Promise.all([
          QRCode.toDataURL(qrTargetUrl, {
            width: 1024,
            margin: 2,
            color: {
              dark: "#18211B",
              light: "#FAF7F0",
            },
          }),
          QRCode.toString(qrTargetUrl, {
            type: "svg",
            margin: 2,
            color: {
              dark: "#18211B",
              light: "#FAF7F0",
            },
          }),
        ]);

        if (!cancelled) {
          setQrPngDataUrl(pngUrl);
          setQrSvgMarkup(svgText);
        }
      } catch {
        // Geçersiz metin girilirse son geçerli QR korunur
      }
    };

    void generateQrAssets();

    return () => {
      cancelled = true;
    };
  }, [qrTargetUrl]);

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  const filteredAdminDishes = useMemo(() => {
    const q = dishSearch.trim().toLocaleLowerCase("tr-TR");
    return dishes.filter((d) => {
      if (
        dishCategoryFilter !== "all" &&
        d.categoryId !== dishCategoryFilter
      ) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        d.name.toLocaleLowerCase("tr-TR").includes(q) ||
        d.shortDescription.toLocaleLowerCase("tr-TR").includes(q)
      );
    });
  }, [dishes, dishCategoryFilter, dishSearch]);

  const inStockCount = useMemo(
    () => dishes.filter((d) => d.inStock).length,
    [dishes]
  );
  const outOfStockCount = dishes.length - inStockCount;
  const pendingReservationsCount = useMemo(
    () => reservations.filter((r) => r.status === "beklemede").length,
    [reservations]
  );
  const unresolvedContactsCount = useMemo(
    () => contacts.filter((c) => !c.isResolved).length,
    [contacts]
  );

  const filteredReservations = useMemo(() => {
    if (reservationFilter === "all") {
      return reservations;
    }
    return reservations.filter((r) => r.status === reservationFilter);
  }, [reservations, reservationFilter]);

  const selectSection = (section: AdminSectionId) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  const openNewDishDrawer = () => {
    setEditingDishId(null);
    setDishName("");
    setDishCategoryId(categories[0]?.id ?? "baslangiclar");
    setDishPrice(680);
    setDishImageUrl(DEFAULT_FOOD_PHOTO);
    setDishShortDesc("");
    setDishFullDesc("");
    setDishIngredientsText("");
    setDishAllergensText("");
    setDishTags([]);
    setDishInStock(true);
    setDishChefSpecial(false);
    setDishFormError(null);
    setIsDishDrawerOpen(true);
  };

  const openEditDishDrawer = (dish: DishItem) => {
    setEditingDishId(dish.id);
    setDishName(dish.name);
    setDishCategoryId(dish.categoryId);
    setDishPrice(dish.price);
    setDishImageUrl(dish.imageUrl);
    setDishShortDesc(dish.shortDescription);
    setDishFullDesc(dish.description);
    setDishIngredientsText(dish.ingredients.join(", "));
    setDishAllergensText(dish.allergens.join(", "));
    setDishTags(dish.tags);
    setDishInStock(dish.inStock);
    setDishChefSpecial(Boolean(dish.isChefDailySpecial));
    setDishFormError(null);
    setIsDishDrawerOpen(true);
  };

  const toggleDishTagSelection = (tag: DishTag) => {
    setDishTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSaveDish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (dishName.trim().length < 2) {
      setDishFormError("Lütfen en az 2 karakterli bir ürün adı giriniz.");
      return;
    }
    if (!dishCategoryId) {
      setDishFormError("Lütfen bir menü kategorisi seçiniz.");
      return;
    }
    if (!dishPrice || dishPrice <= 0) {
      setDishFormError("Lütfen geçerli bir satış fiyatı giriniz.");
      return;
    }

    const existing = editingDishId
      ? dishes.find((d) => d.id === editingDishId)
      : undefined;

    const parsedIngredients = dishIngredientsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const parsedAllergens = dishAllergensText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const id =
      editingDishId ??
      `dish-${dishName
        .trim()
        .toLocaleLowerCase("tr-TR")
        .replace(/[^a-z0-9ğüşıöç]+/g, "-")}-${Date.now().toString().slice(-4)}`;

    const nextShort =
      dishShortDesc.trim() ||
      dishFullDesc.trim().slice(0, 120) ||
      "Günlük taze tedarikle odun ateşinde hazırlanan tabak.";

    const nextDish: DishItem = {
      id,
      categoryId: dishCategoryId,
      name: dishName.trim(),
      shortDescription: nextShort,
      description: dishFullDesc.trim() || nextShort,
      ingredients:
        parsedIngredients.length > 0
          ? parsedIngredients
          : ["Günlük taze mutfak tedariki"],
      allergens: parsedAllergens,
      price: Math.round(dishPrice),
      currency: "₺",
      prepTimeMinutes: existing?.prepTimeMinutes ?? 16,
      calories: existing?.calories ?? 480,
      imageUrl: dishImageUrl.trim() || DEFAULT_FOOD_PHOTO,
      tags: dishTags,
      inStock: dishInStock,
      isChefDailySpecial: dishChefSpecial,
      featuredOnHome: existing?.featuredOnHome,
      showcaseStage: existing?.showcaseStage,
      chefRecommendationNote: existing?.chefRecommendationNote,
      portions:
        existing && existing.portions.length > 0
          ? existing.portions.map((p, index) =>
              index === 0 ? { ...p, price: Math.round(dishPrice) } : p
            )
          : [
              {
                id: `${id}-std`,
                label: "Standart Porsiyon",
                description: "Tek kişilik alakart servis",
                price: Math.round(dishPrice),
              },
            ],
    };

    saveDish(nextDish);
    setIsDishDrawerOpen(false);
  };

  const openNewCategoryDrawer = () => {
    setEditingCategoryId(null);
    setCategoryName("");
    setCategoryDescription("");
    setCategoryFormError(null);
    setIsCategoryDrawerOpen(true);
  };

  const openEditCategoryDrawer = (cat: MenuCategory) => {
    setEditingCategoryId(cat.id);
    setCategoryName(cat.name);
    setCategoryDescription(cat.description);
    setCategoryFormError(null);
    setIsCategoryDrawerOpen(true);
  };

  const handleSaveCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (categoryName.trim().length < 2) {
      setCategoryFormError("Kategori adı en az 2 karakter olmalıdır.");
      return;
    }

    const id =
      editingCategoryId ??
      `cat-${categoryName
        .trim()
        .toLocaleLowerCase("tr-TR")
        .replace(/[^a-z0-9ğüşıöç]+/g, "-")}-${Date.now().toString().slice(-3)}`;

    saveCategory({
      id,
      name: categoryName.trim(),
      description:
        categoryDescription.trim() ||
        `${categoryName.trim()} seçkisi için günlük hazırlanan tabaklar.`,
    });
    setIsCategoryDrawerOpen(false);
  };

  const handleDownloadPng = () => {
    if (!qrPngDataUrl) {
      return;
    }
    triggerDownload(qrPngDataUrl, `conqueror-masa-${safeTableNo}-qr.png`);
  };

  const handleDownloadSvg = () => {
    if (!qrSvgMarkup) {
      return;
    }
    const blob = new Blob([qrSvgMarkup], {
      type: "image/svg+xml;charset=utf-8",
    });
    const blobUrl = URL.createObjectURL(blob);
    triggerDownload(blobUrl, `conqueror-masa-${safeTableNo}-qr.svg`);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  };

  const handleSaveStaff = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (staffName.trim().length < 3) {
      setStaffFormError("Ad soyad en az 3 karakter olmalıdır.");
      return;
    }
    if (!staffEmail.includes("@")) {
      setStaffFormError("Geçerli bir e-posta adresi giriniz.");
      return;
    }

    saveStaffMember({
      id: `stf-${Date.now()}`,
      name: staffName.trim(),
      email: staffEmail.trim(),
      title:
        staffTitle.trim() ||
        (staffRole === "admin" ? "Salon & Operasyon Yönetimi" : "Mutfak Ekibi"),
      role: staffRole,
    });
    setStaffName("");
    setStaffEmail("");
    setStaffTitle("");
    setStaffRole("editor");
    setStaffFormError(null);
    setIsStaffDrawerOpen(false);
  };

  const renderNavSections = () => (
    <>
      <SideNavSection title="Mutfak & QR Menü">
        <SideNavItem
          label="Yemek & Stok Yönetimi"
          icon={<Icon icon={UtensilsCrossed} size="sm" />}
          isSelected={activeSection === "dishes"}
          onClick={() => selectSection("dishes")}
          endContent={
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {dishes.length}
            </Text>
          }
        />
        <SideNavItem
          label="Menü Kategorileri"
          icon={<Icon icon={Layers} size="sm" />}
          isSelected={activeSection === "categories"}
          onClick={() => selectSection("categories")}
          endContent={
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {categories.length}
            </Text>
          }
        />
        <SideNavItem
          label="Masa QR Kod Üretici"
          icon={<Icon icon={QrCode} size="sm" />}
          isSelected={activeSection === "qr"}
          onClick={() => selectSection("qr")}
        />
      </SideNavSection>

      <SideNavSection title="Salon & Yetkiler">
        <SideNavItem
          label="Masa Rezervasyonları"
          icon={<Icon icon={CalendarCheck} size="sm" />}
          isSelected={activeSection === "reservations"}
          onClick={() => selectSection("reservations")}
          endContent={
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {pendingReservationsCount}
            </Text>
          }
        />
        <SideNavItem
          label="İletişim Talepleri"
          icon={<Icon icon={Mail} size="sm" />}
          isSelected={activeSection === "contacts"}
          onClick={() => selectSection("contacts")}
          endContent={
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {unresolvedContactsCount}
            </Text>
          }
        />
        <SideNavItem
          label="Kullanıcı & Rol Atama"
          icon={<Icon icon={ShieldCheck} size="sm" />}
          isSelected={activeSection === "staff"}
          onClick={() => selectSection("staff")}
          endContent={
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {staff.length}
            </Text>
          }
        />
      </SideNavSection>
    </>
  );

  return (
    <>
      <AppShell
        height="fill"
        variant="surface"
        contentPadding={0}
        topNav={
          <Theme theme={themes[defaultThemeSlug]} mode="dark">
            <TopNav
              label="Conqueror yönetim paneli üst barı"
              heading={
                <TopNavHeading
                  heading="Conqueror Yönetim"
                  subheading="Restaurant · Mutfak &amp; Salon Paneli"
                  headingHref="/"
                />
              }
              endContent={
                <HStack gap={2} vAlign="center" wrap="wrap">
                  {!isDesktop && (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Icon icon={Menu} size="sm" />}
                      label="Menü Çekmecesi"
                      onClick={() => setIsMobileMenuOpen(true)}
                    />
                  )}

                  <Selector
                    label="Aktif rol simülasyonu"
                    isLabelHidden
                    size="sm"
                    variant="secondary"
                    options={ROLE_OPTIONS}
                    value={activeRole}
                    onChange={(val) => {
                      if (val === "admin" || val === "editor") {
                        setActiveRole(val);
                      }
                    }}
                  />

                  <Button
                    variant="secondary"
                    size="sm"
                    label="QR Menü"
                    onClick={() => navigate(`/qr-menu?masa=${safeTableNo}`)}
                  />

                  <Button
                    variant="ghost"
                    size="sm"
                    label="Siteye Dön"
                    onClick={() => navigate("/")}
                  />
                </HStack>
              }
            />
          </Theme>
        }
        sideNav={
          <SideNav
            collapsible={{
              hasButton: true,
              buttonLabel: "Yan menüyü daralt veya genişlet",
            }}
            header={
              <SideNavHeading
                heading={RESTAURANT_BRAND.shortName}
                subheading={
                  activeRole === "admin"
                    ? "Yetki: Restoran Sahibi (admin)"
                    : "Yetki: Mutfak Editörü (editor)"
                }
                headingHref="/"
              />
            }
            footer={
              <VStack gap={2}>
                <Button
                  variant="ghost"
                  size="sm"
                  width="100%"
                  icon={<Icon icon={RotateCcw} size="sm" />}
                  label="Demo Verilerini Sıfırla"
                  onClick={resetDemoStore}
                />
              </VStack>
            }
          >
            {renderNavSections()}
          </SideNav>
        }
      >
        <Section
          variant="transparent"
          paddingInline={isDesktop ? 6 : 3}
          paddingBlock={6}
          width="100%"
        >
          <Center axis="horizontal">
            <VStack gap={6} width="100%" maxWidth={1120}>
              {/* 1. YEMEKLER & STOK YÖNETİMİ */}
              {activeSection === "dishes" && (
                <VStack gap={6}>
                  <HStack gap={4} justify="between" vAlign="end" wrap="wrap">
                    <VStack gap={1}>
                      <Text type="supporting" color="accent" weight="semibold">
                        MUTFAK &amp; CANLI QR MENÜ
                      </Text>
                      <Heading level={1}>Yemek, Fiyat &amp; Stok Yönetimi</Heading>
                      <Text type="supporting" color="secondary">
                        Burada yaptığınız her fiyat, stok ve şef önerisi
                        değişikliği anında hem web menüsüne hem de masalardaki
                        QR menüye yansır.
                      </Text>
                    </VStack>

                    <Button
                      variant="primary"
                      icon={<Icon icon={Plus} size="sm" />}
                      label="Yeni Yemek / İçecek Ekle"
                      onClick={openNewDishDrawer}
                    />
                  </HStack>

                  <Grid columns={{ minWidth: 220, max: 3 }} gap={4}>
                    <Card variant="muted" padding={4}>
                      <VStack gap={0.5}>
                        <Text type="supporting" color="secondary">
                          Toplam Menü Kalemi
                        </Text>
                        <Heading level={2}>{dishes.length} Ürün</Heading>
                      </VStack>
                    </Card>

                    <Card variant="muted" padding={4}>
                      <VStack gap={0.5}>
                        <Text type="supporting" color="secondary">
                          Bugün Stokta Olan
                        </Text>
                        <Heading level={2}>{inStockCount} Ürün</Heading>
                      </VStack>
                    </Card>

                    <Card variant="muted" padding={4}>
                      <VStack gap={0.5}>
                        <Text type="supporting" color="secondary">
                          Bugün Tükenen
                        </Text>
                        <Heading level={2}>{outOfStockCount} Ürün</Heading>
                      </VStack>
                    </Card>
                  </Grid>

                  <VStack gap={3}>
                    <TextInput
                      type="search"
                      label="Ürün ara"
                      isLabelHidden
                      placeholder="Yemek veya içecek adı ile filtrele..."
                      value={dishSearch}
                      onChange={setDishSearch}
                      startIcon="search"
                      hasClear
                      width="100%"
                    />

                    <TabList
                      value={dishCategoryFilter}
                      onChange={setDishCategoryFilter}
                      overflow="auto"
                    >
                      <Tab value="all" label="Tüm Kategoriler" />
                      {categories.map((cat) => (
                        <Tab key={cat.id} value={cat.id} label={cat.name} />
                      ))}
                    </TabList>
                  </VStack>

                  <Divider />

                  {filteredAdminDishes.length === 0 ? (
                    <Center padding={8}>
                      <VStack gap={2} hAlign="center">
                        <Heading level={3}>Eşleşen Ürün Bulunamadı</Heading>
                        <Button
                          variant="secondary"
                          size="sm"
                          label="Filtreyi Temizle"
                          onClick={() => {
                            setDishSearch("");
                            setDishCategoryFilter("all");
                          }}
                        />
                      </VStack>
                    </Center>
                  ) : (
                    <List hasDividers density="spacious" edge="flush">
                      {filteredAdminDishes.map((dish) => (
                        <ListItem
                          key={dish.id}
                          itemKey={dish.id}
                          align="start"
                          startContent={
                            <Card padding={0} width={64}>
                              <AspectRatio ratio={1} fit="cover">
                                <img
                                  src={dish.imageUrl}
                                  alt={dish.name}
                                  loading="lazy"
                                />
                              </AspectRatio>
                            </Card>
                          }
                          label={
                            <HStack gap={2} vAlign="center" wrap="wrap">
                              <Text type="body" weight="semibold">
                                {dish.name}
                              </Text>
                              <Text
                                type="body"
                                weight="bold"
                                color="accent"
                                hasTabularNumbers
                              >
                                · {formatLira(dish.price, dish.currency)}
                              </Text>
                            </HStack>
                          }
                          description={
                            <VStack gap={0.5}>
                              <Text type="supporting" color="secondary">
                                {categoryNameMap.get(dish.categoryId) ??
                                  "Kategori"}{" "}
                                ·{" "}
                                {dish.inStock
                                  ? "Bugün Stokta"
                                  : "Bugün Tükendi"}
                                {dish.isChefDailySpecial
                                  ? " · Günün Şef Önerisi"
                                  : ""}
                              </Text>
                              <Text type="supporting" color="secondary">
                                {dish.shortDescription}
                              </Text>
                            </VStack>
                          }
                          endContent={
                            <HStack gap={3} vAlign="center" wrap="wrap">
                              <Switch
                                size="sm"
                                label="Bugün Stokta"
                                value={dish.inStock}
                                onChange={(checked) =>
                                  toggleDishStock(dish.id, checked)
                                }
                              />
                              <Switch
                                size="sm"
                                label="Şef Önerisi"
                                value={Boolean(dish.isChefDailySpecial)}
                                onChange={(checked) =>
                                  toggleChefSpecial(dish.id, checked)
                                }
                              />
                              <Button
                                size="sm"
                                variant="secondary"
                                label="Düzenle"
                                onClick={() => openEditDishDrawer(dish)}
                              />
                            </HStack>
                          }
                        />
                      ))}
                    </List>
                  )}
                </VStack>
              )}

              {/* 2. MENÜ KATEGORİLERİ */}
              {activeSection === "categories" && (
                <VStack gap={6}>
                  <HStack gap={4} justify="between" vAlign="end" wrap="wrap">
                    <VStack gap={1}>
                      <Text type="supporting" color="accent" weight="semibold">
                        MENÜ MİMARİSİ
                      </Text>
                      <Heading level={1}>Menü Kategorileri</Heading>
                      <Text type="supporting" color="secondary">
                        QR menüdeki sabit kategori haplarını ve alakart menü
                        bölümlerini buradan düzenleyebilirsiniz.
                      </Text>
                    </VStack>

                    <Button
                      variant="primary"
                      icon={<Icon icon={Plus} size="sm" />}
                      label="Yeni Kategori Ekle"
                      onClick={openNewCategoryDrawer}
                    />
                  </HStack>

                  <Divider />

                  <List hasDividers density="spacious" edge="flush">
                    {categories.map((cat) => {
                      const count = dishes.filter(
                        (d) => d.categoryId === cat.id
                      ).length;

                      return (
                        <ListItem
                          key={cat.id}
                          itemKey={cat.id}
                          label={cat.name}
                          description={
                            <Text type="supporting" color="secondary">
                              {cat.description} · {count} kayıtlı ürün
                            </Text>
                          }
                          endContent={
                            <HStack gap={2} vAlign="center">
                              <Button
                                size="sm"
                                variant="secondary"
                                label="Düzenle"
                                onClick={() => openEditCategoryDrawer(cat)}
                              />
                              <Button
                                size="sm"
                                variant="ghost"
                                label="Sil"
                                isDisabled={count > 0}
                                tooltip={
                                  count > 0
                                    ? "İçinde ürün bulunan kategori silinemez"
                                    : undefined
                                }
                                onClick={() => deleteCategory(cat.id)}
                              />
                            </HStack>
                          }
                        />
                      );
                    })}
                  </List>
                </VStack>
              )}

              {/* 3. MASA QR KOD ÜRETİCİ (PNG & SVG İNDİRME) */}
              {activeSection === "qr" && (
                <VStack gap={6}>
                  <VStack gap={1}>
                    <Text type="supporting" color="accent" weight="semibold">
                      MASA BASKI STÜDYOSU
                    </Text>
                    <Heading level={1}>
                      Masa QR Kod Üretme &amp; İndirme Aracı
                    </Heading>
                    <Text type="supporting" color="secondary">
                      Her masa numarası için doğrudan telefon kamerasıyla
                      okutulabilir QR kod üretin; matbaa baskısı için vektörel
                      SVG veya dijital kullanım için yüksek çözünürlüklü PNG
                      olarak indirin.
                    </Text>
                  </VStack>

                  <Grid columns={isDesktop ? 12 : 1} gap={6} align="start">
                    <GridSpan columns={isDesktop ? 7 : 1}>
                      <Card padding={6}>
                        <VStack gap={5}>
                          <Heading level={3}>Hızlı Masa Seçimi</Heading>

                          <HStack gap={2} wrap="wrap">
                            {QUICK_TABLES.map((num) => (
                              <Button
                                key={num}
                                size="sm"
                                variant={
                                  safeTableNo === num ? "primary" : "secondary"
                                }
                                label={`Masa ${num}`}
                                onClick={() => setQrTableNumber(num)}
                              />
                            ))}
                          </HStack>

                          <Grid columns={{ minWidth: 200, max: 2 }} gap={4}>
                            <NumberInput
                              label="Özel Masa Numarası"
                              description="1 ile 99 arasında masa numarası"
                              value={qrTableNumber}
                              onChange={setQrTableNumber}
                              min={1}
                              max={99}
                              isIntegerOnly
                              hasNumberSteppers
                              width="100%"
                            />

                            <TextInput
                              label="Yayın Alan Adı (Domain)"
                              description="Canlıya aldığınız site adresi"
                              value={qrBaseUrl}
                              onChange={setQrBaseUrl}
                              placeholder="https://conqueror.com.tr"
                              width="100%"
                            />
                          </Grid>

                          <Divider />

                          <VStack gap={1}>
                            <Text type="label" weight="semibold">
                              Oluşturulan Hedef Bağlantı
                            </Text>
                            <Text type="supporting" color="accent">
                              {qrTargetUrl}
                            </Text>
                          </VStack>
                        </VStack>
                      </Card>
                    </GridSpan>

                    <GridSpan columns={isDesktop ? 5 : 1}>
                      <Card padding={6}>
                        <VStack gap={4} hAlign="center">
                          <VStack gap={0.5} hAlign="center">
                            <Text
                              type="supporting"
                              color="accent"
                              weight="semibold"
                            >
                              {RESTAURANT_BRAND.name.toLocaleUpperCase("tr-TR")}
                            </Text>
                            <Heading level={2} justify="center">
                              Masa {safeTableNo} · QR Menü
                            </Heading>
                          </VStack>

                          <Card padding={3} width={240}>
                            <AspectRatio ratio={1} fit="contain">
                              {qrPngDataUrl ? (
                                <img
                                  src={qrPngDataUrl}
                                  alt={`Masa ${safeTableNo} QR kodu`}
                                />
                              ) : (
                                <Center>
                                  <Text type="supporting">Hazırlanıyor...</Text>
                                </Center>
                              )}
                            </AspectRatio>
                          </Card>

                          <Text
                            type="supporting"
                            color="secondary"
                            justify="center"
                          >
                            Menüyü görüntülemek için telefonunuzun kamerasını
                            okutunuz.
                          </Text>

                          <VStack gap={2} width="100%">
                            <Button
                              variant="primary"
                              width="100%"
                              icon={<Icon icon={Download} size="sm" />}
                              label={`Masa ${safeTableNo} PNG İndir (1024px)`}
                              onClick={handleDownloadPng}
                            />
                            <Button
                              variant="secondary"
                              width="100%"
                              icon={<Icon icon={Download} size="sm" />}
                              label={`Masa ${safeTableNo} SVG İndir (Vektörel)`}
                              onClick={handleDownloadSvg}
                            />
                            <Button
                              variant="ghost"
                              width="100%"
                              endContent={<Icon icon={ExternalLink} size="sm" />}
                              label={`Masa ${safeTableNo} QR Menüsünü Test Et`}
                              onClick={() =>
                                navigate(`/qr-menu?masa=${safeTableNo}`)
                              }
                            />
                          </VStack>
                        </VStack>
                      </Card>
                    </GridSpan>
                  </Grid>
                </VStack>
              )}

              {/* 4. MASA REZERVASYONLARI */}
              {activeSection === "reservations" && (
                <VStack gap={6}>
                  <VStack gap={1}>
                    <Text type="supporting" color="accent" weight="semibold">
                      SALON DEFTERİ
                    </Text>
                    <Heading level={1}>Masa Rezervasyonları</Heading>
                    <Text type="supporting" color="secondary">
                      Web sitesinden gelen rezervasyon kayıtlarını buradan
                      onaylayabilir veya iptal edebilirsiniz.
                    </Text>
                  </VStack>

                  {!canManageOperations && (
                    <Banner
                      status="warning"
                      title="Salt Okunur Görünüm (Mutfak / Menü Editörü)"
                      description="Rezervasyon durumu değiştirme yetkisi yalnızca Restoran Sahibi (admin) rolüne tanımlıdır. Test etmek için sağ üstteki rol seçiciden Restoran Sahibi rolüne geçebilirsiniz."
                      collapsible={false}
                    />
                  )}

                  <TabList
                    value={reservationFilter}
                    onChange={(val) =>
                      setReservationFilter(val as "all" | ReservationStatus)
                    }
                    overflow="auto"
                  >
                    <Tab value="all" label="Tüm Kayıtlar" />
                    <Tab value="beklemede" label="Beklemede" />
                    <Tab value="onaylandi" label="Onaylananlar" />
                    <Tab value="iptal" label="İptal Edilenler" />
                  </TabList>

                  <Divider />

                  {filteredReservations.length === 0 ? (
                    <Center padding={8}>
                      <Text type="body" color="secondary">
                        Bu filtrede rezervasyon kaydı bulunmuyor.
                      </Text>
                    </Center>
                  ) : (
                    <List hasDividers density="spacious" edge="flush">
                      {filteredReservations.map((res) => (
                        <ListItem
                          key={res.id}
                          itemKey={res.id}
                          align="start"
                          label={`${res.fullName} · ${res.date} Saat ${res.time} (${res.guests} Kişi)`}
                          description={
                            <VStack gap={0.5}>
                              <Text type="supporting" color="accent">
                                Kod: {res.referenceCode} · Durum:{" "}
                                {res.status === "onaylandi"
                                  ? "Onaylandı"
                                  : res.status === "iptal"
                                    ? "İptal Edildi"
                                    : "Onay Bekliyor"}
                              </Text>
                              <Text type="supporting" color="secondary">
                                Tel: {res.phone} · {res.email}
                                {res.specialRequests
                                  ? ` · Not: ${res.specialRequests}`
                                  : ""}
                              </Text>
                            </VStack>
                          }
                          endContent={
                            <HStack gap={2} vAlign="center" wrap="wrap">
                              <Button
                                size="sm"
                                variant={
                                  res.status === "onaylandi"
                                    ? "primary"
                                    : "secondary"
                                }
                                label="Onayla"
                                isDisabled={
                                  !canManageOperations ||
                                  res.status === "onaylandi"
                                }
                                tooltip={
                                  !canManageOperations
                                    ? "Restoran Sahibi (admin) yetkisi gerekir"
                                    : undefined
                                }
                                onClick={() =>
                                  updateReservationStatus(res.id, "onaylandi")
                                }
                              />
                              <Button
                                size="sm"
                                variant="ghost"
                                label="İptal Et"
                                isDisabled={
                                  !canManageOperations || res.status === "iptal"
                                }
                                tooltip={
                                  !canManageOperations
                                    ? "Restoran Sahibi (admin) yetkisi gerekir"
                                    : undefined
                                }
                                onClick={() =>
                                  updateReservationStatus(res.id, "iptal")
                                }
                              />
                            </HStack>
                          }
                        />
                      ))}
                    </List>
                  )}
                </VStack>
              )}

              {/* 5. İLETİŞİM TALEPLERİ */}
              {activeSection === "contacts" && (
                <VStack gap={6}>
                  <VStack gap={1}>
                    <Text type="supporting" color="accent" weight="semibold">
                      MİSAFİR İLİŞKİLERİ
                    </Text>
                    <Heading level={1}>İletişim &amp; Özel Davet Talepleri</Heading>
                    <Text type="supporting" color="secondary">
                      İletişim formundan gelen özel davet, basın ve grup yemeği
                      mesajlarını takip edin.
                    </Text>
                  </VStack>

                  {!canManageOperations && (
                    <Banner
                      status="warning"
                      title="Salt Okunur Görünüm (Mutfak / Menü Editörü)"
                      description="İletişim taleplerini yanıtlama yetkisi Restoran Sahibi (admin) rolüne aittir."
                      collapsible={false}
                    />
                  )}

                  <Divider />

                  <List hasDividers density="spacious" edge="flush">
                    {contacts.map((cnt) => (
                      <ListItem
                        key={cnt.id}
                        itemKey={cnt.id}
                        align="start"
                        label={`${cnt.fullName} · ${cnt.ticketId}`}
                        description={
                          <VStack gap={0.5}>
                            <Text type="supporting" color="accent">
                              {cnt.isResolved
                                ? "Durum: Yanıtlandı"
                                : "Durum: Yanıt Bekliyor"}{" "}
                              · {cnt.email} · {cnt.phone || "Telefon yok"}
                            </Text>
                            <Text type="supporting" color="secondary">
                              {cnt.message}
                            </Text>
                          </VStack>
                        }
                        endContent={
                          <Button
                            size="sm"
                            variant={cnt.isResolved ? "ghost" : "primary"}
                            label={
                              cnt.isResolved
                                ? "Yeniden Aç"
                                : "Yanıtlandı İşaretle"
                            }
                            isDisabled={!canManageOperations}
                            tooltip={
                              !canManageOperations
                                ? "Restoran Sahibi (admin) yetkisi gerekir"
                                : undefined
                            }
                            onClick={() => toggleContactResolved(cnt.id)}
                          />
                        }
                      />
                    ))}
                  </List>
                </VStack>
              )}

              {/* 6. KULLANICILAR & ROL ATAMA */}
              {activeSection === "staff" && (
                <VStack gap={6}>
                  <HStack gap={4} justify="between" vAlign="end" wrap="wrap">
                    <VStack gap={1}>
                      <Text type="supporting" color="accent" weight="semibold">
                        ROL &amp; YETKİ YÖNETİMİ
                      </Text>
                      <Heading level={1}>Kullanıcılar &amp; Rol Atama</Heading>
                      <Text type="supporting" color="secondary">
                        Restoran Sahibi (admin) tüm operasyon ve personel
                        ayarlarını yönetir; Mutfak / Menü Editörü (editor)
                        yalnızca kategori, yemek, stok ve QR kod araçlarını
                        yönetir.
                      </Text>
                    </VStack>

                    <Button
                      variant="primary"
                      icon={<Icon icon={Plus} size="sm" />}
                      label="Yeni Kullanıcı Ekle"
                      isDisabled={!canManageOperations}
                      tooltip={
                        !canManageOperations
                          ? "Kullanıcı eklemek için Restoran Sahibi (admin) rolü gerekir"
                          : undefined
                      }
                      onClick={() => {
                        setStaffFormError(null);
                        setIsStaffDrawerOpen(true);
                      }}
                    />
                  </HStack>

                  {!canManageOperations && (
                    <Banner
                      status="warning"
                      title="Yetki Kısıtlaması Aktif"
                      description="Şu anda Mutfak / Menü Editörü (editor) rolündesiniz. Rol atamalarını değiştirmek için üst bardan Restoran Sahibi (admin) rolüne geçiniz."
                      collapsible={false}
                    />
                  )}

                  <Divider />

                  <List hasDividers density="spacious" edge="flush">
                    {staff.map((member) => {
                      const adminCount = staff.filter(
                        (s) => s.role === "admin"
                      ).length;
                      const isSoleAdmin =
                        member.role === "admin" && adminCount <= 1;

                      return (
                        <ListItem
                          key={member.id}
                          itemKey={member.id}
                          label={`${member.name} · ${member.title}`}
                          description={`${member.email} · Yetki: ${
                            member.role === "admin"
                              ? "Restoran Sahibi (admin)"
                              : "Mutfak / Menü Editörü (editor)"
                          }`}
                          endContent={
                            <HStack gap={2} vAlign="center" wrap="wrap">
                              <Selector
                                label={`${member.name} için rol seçimi`}
                                isLabelHidden
                                size="sm"
                                options={ROLE_OPTIONS}
                                value={member.role}
                                isDisabled={!canManageOperations || isSoleAdmin}
                                disabledMessage={
                                  !canManageOperations
                                    ? "Restoran Sahibi yetkisi gerekir"
                                    : "Sistemde en az bir Restoran Sahibi kalmalıdır"
                                }
                                onChange={(val) => {
                                  if (val === "admin" || val === "editor") {
                                    updateStaffRole(member.id, val);
                                  }
                                }}
                              />
                              <Button
                                size="sm"
                                variant="ghost"
                                label="Kaldır"
                                isDisabled={!canManageOperations || isSoleAdmin}
                                tooltip={
                                  !canManageOperations
                                    ? "Restoran Sahibi yetkisi gerekir"
                                    : isSoleAdmin
                                      ? "Son yönetici hesabı silinemez"
                                      : undefined
                                }
                                onClick={() => removeStaffMember(member.id)}
                              />
                            </HStack>
                          }
                        />
                      );
                    })}
                  </List>
                </VStack>
              )}
            </VStack>
          </Center>
        </Section>
      </AppShell>

      {/* MOBİL YÖNETİM BÖLÜM ÇEKMECESİ */}
      <Drawer
        isOpen={isMobileMenuOpen}
        onOpenChange={setIsMobileMenuOpen}
        side="start"
        width={320}
        padding={4}
        label="Yönetim paneli gezinti çekmecesi"
      >
        <VStack gap={4}>
          <VStack gap={0.5}>
            <Heading level={3}>Conqueror Yönetim</Heading>
            <Text type="supporting" color="secondary">
              {activeRole === "admin"
                ? "Aktif Rol: Restoran Sahibi"
                : "Aktif Rol: Mutfak Editörü"}
            </Text>
          </VStack>

          <Divider />

          <List hasDividers density="balanced" edge="flush">
            <ListItem
              label="Yemek & Stok Yönetimi"
              isSelected={activeSection === "dishes"}
              onClick={() => selectSection("dishes")}
            />
            <ListItem
              label="Menü Kategorileri"
              isSelected={activeSection === "categories"}
              onClick={() => selectSection("categories")}
            />
            <ListItem
              label="Masa QR Kod Üretici"
              isSelected={activeSection === "qr"}
              onClick={() => selectSection("qr")}
            />
            <ListItem
              label="Masa Rezervasyonları"
              isSelected={activeSection === "reservations"}
              onClick={() => selectSection("reservations")}
            />
            <ListItem
              label="İletişim Talepleri"
              isSelected={activeSection === "contacts"}
              onClick={() => selectSection("contacts")}
            />
            <ListItem
              label="Kullanıcı & Rol Atama"
              isSelected={activeSection === "staff"}
              onClick={() => selectSection("staff")}
            />
          </List>

          <Divider />

          <Button
            variant="ghost"
            size="sm"
            width="100%"
            label="Demo Verilerini Sıfırla"
            onClick={() => {
              resetDemoStore();
              setIsMobileMenuOpen(false);
            }}
          />
        </VStack>
      </Drawer>

      {/* YEMEK EKLEME / DÜZENLEME ÇEKMECESİ */}
      <Drawer
        isOpen={isDishDrawerOpen}
        onOpenChange={setIsDishDrawerOpen}
        side="end"
        width={480}
        padding={5}
        purpose="form"
        label={editingDishId ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
      >
        <form onSubmit={handleSaveDish} noValidate>
          <FormLayout defaultOptionality="optional">
            <VStack gap={4}>
              <HStack gap={2} justify="between" vAlign="center">
                <Heading level={2}>
                  {editingDishId ? "Ürünü Düzenle" : "Yeni Yemek / İçecek"}
                </Heading>
                <Button
                  variant="ghost"
                  size="sm"
                  label="Kapat"
                  onClick={() => setIsDishDrawerOpen(false)}
                />
              </HStack>

              {dishFormError && (
                <Banner
                  status="error"
                  title="Eksik Bilgi"
                  description={dishFormError}
                  collapsible={false}
                />
              )}

              <Card padding={0}>
                <AspectRatio ratio={16 / 9} fit="cover">
                  <img
                    src={dishImageUrl || DEFAULT_FOOD_PHOTO}
                    alt={dishName || "Ürün görsel önizlemesi"}
                  />
                </AspectRatio>
              </Card>

              <TextInput
                label="Yemek / İçecek Adı"
                isRequired
                placeholder="Örn: Odun Fırınında Kuzu İncik"
                value={dishName}
                onChange={setDishName}
                width="100%"
              />

              <Grid columns={{ minWidth: 180, max: 2 }} gap={3}>
                <Selector
                  label="Kategori"
                  isRequired
                  options={categories.map((c) => ({
                    value: c.id,
                    label: c.name,
                  }))}
                  value={dishCategoryId}
                  onChange={(val) => {
                    if (val) {
                      setDishCategoryId(val);
                    }
                  }}
                  width="100%"
                />

                <NumberInput
                  label="Satış Fiyatı"
                  isRequired
                  value={dishPrice}
                  onChange={setDishPrice}
                  min={10}
                  step={10}
                  units="₺"
                  width="100%"
                />
              </Grid>

              <TextInput
                label="Fotoğraf Adresi (URL)"
                placeholder="https://images.unsplash.com/..."
                value={dishImageUrl}
                onChange={setDishImageUrl}
                width="100%"
              />

              <TextInput
                label="Kısa Menü Özeti"
                placeholder="Kart üzerinde görünecek tek cümlelik özet"
                value={dishShortDesc}
                onChange={setDishShortDesc}
                width="100%"
              />

              <TextArea
                label="Detaylı Tabak Hikayesi"
                rows={3}
                placeholder="Pişirme tekniği, yöre ve servis detayları..."
                value={dishFullDesc}
                onChange={setDishFullDesc}
                width="100%"
              />

              <TextInput
                label="İçindekiler (Virgülle ayırın)"
                placeholder="Örn: Kuzu incik, firik bulguru, arpacık soğan"
                value={dishIngredientsText}
                onChange={setDishIngredientsText}
                width="100%"
              />

              <TextInput
                label="Alerjen Uyarıları (Virgülle ayırın)"
                placeholder="Örn: Süt Ürünü, Gluten, Kuruyemiş"
                value={dishAllergensText}
                onChange={setDishAllergensText}
                width="100%"
              />

              <VStack gap={1.5}>
                <Text type="label" weight="semibold">
                  Diyet &amp; Menü Etiketleri
                </Text>
                <HStack gap={1.5} wrap="wrap">
                  {EDITABLE_TAGS.map((tag) => (
                    <Button
                      key={tag}
                      size="sm"
                      variant={dishTags.includes(tag) ? "primary" : "secondary"}
                      label={DISH_TAG_LABEL[tag]}
                      onClick={() => toggleDishTagSelection(tag)}
                    />
                  ))}
                </HStack>
              </VStack>

              <Divider />

              <Switch
                label="Bugün Stokta (Kapatıldığında QR Menüde Tükendi görünür)"
                value={dishInStock}
                onChange={setDishInStock}
              />

              <Switch
                label="Günün Şef Önerisi Olarak Öne Çıkar"
                value={dishChefSpecial}
                onChange={setDishChefSpecial}
              />

              <HStack gap={2}>
                {editingDishId && (
                  <Button
                    variant="ghost"
                    label="Ürünü Sil"
                    onClick={() => {
                      deleteDish(editingDishId);
                      setIsDishDrawerOpen(false);
                    }}
                  />
                )}
                <StackItem size="fill">
                  <Button
                    type="submit"
                    variant="primary"
                    width="100%"
                    label={editingDishId ? "Değişiklikleri Kaydet" : "Menüye Ekle"}
                  />
                </StackItem>
              </HStack>
            </VStack>
          </FormLayout>
        </form>
      </Drawer>

      {/* KATEGORİ EKLEME / DÜZENLEME ÇEKMECESİ */}
      <Drawer
        isOpen={isCategoryDrawerOpen}
        onOpenChange={setIsCategoryDrawerOpen}
        side="end"
        width={420}
        padding={5}
        purpose="form"
        label={editingCategoryId ? "Kategoriyi Düzenle" : "Yeni Kategori Ekle"}
      >
        <form onSubmit={handleSaveCategory} noValidate>
          <FormLayout defaultOptionality="required">
            <VStack gap={4}>
              <HStack gap={2} justify="between" vAlign="center">
                <Heading level={2}>
                  {editingCategoryId ? "Kategoriyi Düzenle" : "Yeni Kategori"}
                </Heading>
                <Button
                  variant="ghost"
                  size="sm"
                  label="Kapat"
                  onClick={() => setIsCategoryDrawerOpen(false)}
                />
              </HStack>

              {categoryFormError && (
                <Banner
                  status="error"
                  title="Doğrulama Hatası"
                  description={categoryFormError}
                  collapsible={false}
                />
              )}

              <TextInput
                label="Kategori Adı"
                placeholder="Örn: Taş Fırın"
                value={categoryName}
                onChange={setCategoryName}
                width="100%"
              />

              <TextArea
                label="Kategori Açıklaması"
                isOptional
                rows={3}
                placeholder="Bu bölümdeki tabakların mutfak yaklaşımı..."
                value={categoryDescription}
                onChange={setCategoryDescription}
                width="100%"
              />

              <Button
                type="submit"
                variant="primary"
                width="100%"
                label="Kategoriyi Kaydet"
              />
            </VStack>
          </FormLayout>
        </form>
      </Drawer>

      {/* KULLANICI & ROL EKLEME ÇEKMECESİ */}
      <Drawer
        isOpen={isStaffDrawerOpen}
        onOpenChange={setIsStaffDrawerOpen}
        side="end"
        width={420}
        padding={5}
        purpose="form"
        label="Yeni Kullanıcı ve Rol Tanımla"
      >
        <form onSubmit={handleSaveStaff} noValidate>
          <FormLayout defaultOptionality="required">
            <VStack gap={4}>
              <HStack gap={2} justify="between" vAlign="center">
                <Heading level={2}>Yeni Ekip Üyesi</Heading>
                <Button
                  variant="ghost"
                  size="sm"
                  label="Kapat"
                  onClick={() => setIsStaffDrawerOpen(false)}
                />
              </HStack>

              {staffFormError && (
                <Banner
                  status="error"
                  title="Doğrulama Hatası"
                  description={staffFormError}
                  collapsible={false}
                />
              )}

              <TextInput
                label="Ad Soyad"
                placeholder="Örn: Deniz Aksoy"
                value={staffName}
                onChange={setStaffName}
                width="100%"
              />

              <TextInput
                type="email"
                label="Kurumsal E-posta"
                placeholder="deniz@conquerorrestaurant.com"
                value={staffEmail}
                onChange={setStaffEmail}
                width="100%"
              />

              <TextInput
                label="Görev Unvanı"
                isOptional
                placeholder="Örn: Sous Chef / Salon Müdürü"
                value={staffTitle}
                onChange={setStaffTitle}
                width="100%"
              />

              <Selector
                label="Sistem Rolü"
                options={ROLE_OPTIONS}
                value={staffRole}
                onChange={(val) => {
                  if (val === "admin" || val === "editor") {
                    setStaffRole(val);
                  }
                }}
                width="100%"
              />

              <Button
                type="submit"
                variant="primary"
                width="100%"
                label="Kullanıcıyı Kaydet"
              />
            </VStack>
          </FormLayout>
        </form>
      </Drawer>
    </>
  );
}
