"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Bookmark,
  CakeSlice,
  ChefHat,
  Clock,
  Crown,
  Flame,
  Info,
  Leaf,
  MapPin,
  Minus,
  Phone,
  Plus,
  QrCode,
  Search,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  Wine,
  X,
} from "lucide-react";
import { DietaryTag, MenuCategory, MenuItem, MenuPayload } from "@/types/menu";

interface MenuExperienceProps {
  payload: MenuPayload;
  tableNumber?: string;
}

const TAG_META: Record<
  DietaryTag,
  { label: string; badgeClass: string }
> = {
  "chef-signature": {
    label: "Şefin İmzası",
    badgeClass:
      "bg-amber-500/15 text-amber-300 border border-amber-400/30",
  },
  popular: {
    label: "Çok Tercih Edilen",
    badgeClass:
      "bg-orange-500/15 text-orange-300 border border-orange-400/30",
  },
  vegetarian: {
    label: "Vejetaryen",
    badgeClass:
      "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30",
  },
  vegan: {
    label: "Vegan",
    badgeClass:
      "bg-teal-500/15 text-teal-300 border border-teal-400/30",
  },
  "gluten-free": {
    label: "Glutensiz",
    badgeClass:
      "bg-sky-500/15 text-sky-300 border border-sky-400/30",
  },
  spicy: {
    label: "Acılı",
    badgeClass:
      "bg-rose-500/15 text-rose-300 border border-rose-400/30",
  },
};

const FILTER_OPTIONS: { id: "all" | DietaryTag; label: string }[] = [
  { id: "all", label: "Tüm Menü" },
  { id: "chef-signature", label: "Şefin İmzası" },
  { id: "popular", label: "Popüler" },
  { id: "vegetarian", label: "Vejetaryen" },
  { id: "vegan", label: "Vegan" },
  { id: "gluten-free", label: "Glutensiz" },
  { id: "spicy", label: "Acılı" },
];

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Crown":
      return <Crown className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "UtensilsCrossed":
      return <UtensilsCrossed className={className} />;
    case "CakeSlice":
      return <CakeSlice className={className} />;
    case "Wine":
      return <Wine className={className} />;
    default:
      return <ChefHat className={className} />;
  }
}

export default function MenuExperience({
  payload,
  tableNumber,
}: MenuExperienceProps) {
  const { restaurant, categories, items, source } = payload;

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<"all" | DietaryTag>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  const [showSelectionDrawer, setShowSelectionDrawer] = useState<boolean>(false);
  const [savedQuantities, setSavedQuantities] = useState<Record<string, number>>(
    {}
  );

  const featuredItems = useMemo(
    () => items.filter((item) => item.featured && item.available),
    [items]
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr-TR");

    return items.filter((item) => {
      if (activeCategory !== "all" && item.categoryId !== activeCategory) {
        return false;
      }
      if (activeTag !== "all" && !item.tags.includes(activeTag)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const inName = item.name
        .toLocaleLowerCase("tr-TR")
        .includes(normalizedQuery);
      const inDesc = item.description
        .toLocaleLowerCase("tr-TR")
        .includes(normalizedQuery);
      const inIngredients = item.ingredients.some((ing) =>
        ing.toLocaleLowerCase("tr-TR").includes(normalizedQuery)
      );

      return inName || inDesc || inIngredients;
    });
  }, [items, activeCategory, activeTag, searchQuery]);

  const groupedSections = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.categoryId === category.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [categories, filteredItems]);

  const savedEntries = useMemo(() => {
    return Object.entries(savedQuantities)
      .filter(([, qty]) => qty > 0)
      .map(([itemId, qty]) => {
        const found = items.find((i) => i.id === itemId);
        return found ? { item: found, qty } : null;
      })
      .filter(
        (entry): entry is { item: MenuItem; qty: number } => entry !== null
      );
  }, [savedQuantities, items]);

  const totalSavedCount = useMemo(
    () => savedEntries.reduce((acc, curr) => acc + curr.qty, 0),
    [savedEntries]
  );

  const totalSavedPrice = useMemo(
    () =>
      savedEntries.reduce(
        (acc, curr) => acc + curr.item.price * curr.qty,
        0
      ),
    [savedEntries]
  );

  const updateSavedQuantity = (itemId: string, delta: number) => {
    setSavedQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta);
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = nextQty;
      }
      return updated;
    });
  };

  const formatPrice = (price: number, currency = "₺") =>
    `${price.toLocaleString("tr-TR")} ${currency}`;

  return (
    <div className="min-h-screen bg-stone-950 pb-28 text-stone-100">
      {/* Üst Karşılama ve Mobil Başlık Alanı */}
      <header className="relative overflow-hidden border-b border-stone-800/80 bg-gradient-to-b from-amber-950/35 via-stone-950 to-stone-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.14),_transparent_65%)]" />

        <div className="relative mx-auto max-w-3xl px-4 pt-5 pb-6 sm:px-6">
          {/* Üst Bilgi Çubuğu */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <QrCode className="h-3.5 w-3.5 text-amber-400" />
              {tableNumber ? (
                <span>Masa {tableNumber} • QR Menü Aktif</span>
              ) : (
                <span>Dijital QR Menü</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowInfoModal(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-stone-800 bg-stone-900/80 px-3.5 py-1.5 text-xs font-medium text-stone-300 transition hover:border-amber-500/40 hover:text-amber-200"
            >
              <Info className="h-3.5 w-3.5 text-amber-400" />
              <span>Restoran & Wi-Fi</span>
            </button>
          </div>

          {/* Marka Başlığı */}
          <div className="mt-5">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-amber-400/90 uppercase">
              Fine Dining & Artisan Kitchen
            </p>
            <h1 className="mt-1.5 font-[family-name:var(--font-serif)] text-3xl font-bold tracking-tight text-stone-50 sm:text-4xl">
              {restaurant.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-400">
              {restaurant.tagline}. {restaurant.story}
            </p>
          </div>

          {/* Hızlı Bilgiler */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-400">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400/90" />
              {restaurant.openingHours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-amber-400/90" />
              {restaurant.wifiName}
            </span>
          </div>

          {/* Mobil Arama Kutusu */}
          <div className="mt-5 relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Yemek, malzeme veya lezzet ara... (örn. trüf, kaburga, vegan)"
              aria-label="Menüde ara"
              className="h-12 w-full rounded-2xl border border-stone-800 bg-stone-900/90 pr-10 pl-10 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Aramayı temizle"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Yapışkan (Sticky) Mobil Kategori ve Diyet Filtre Çubuğu */}
      <div className="sticky top-0 z-30 border-b border-stone-800/90 bg-stone-950/90 backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-4 py-3 sm:px-6">
          {/* Kategori Sekmeleri */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeCategory === "all"
                  ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20"
                  : "border border-stone-800 bg-stone-900/90 text-stone-300 hover:border-stone-700"
              }`}
            >
              <ChefHat className="h-3.5 w-3.5" />
              <span>Tümü ({items.length})</span>
            </button>

            {categories.map((category: MenuCategory) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20"
                      : "border border-stone-800 bg-stone-900/90 text-stone-300 hover:border-stone-700"
                  }`}
                >
                  <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          {/* Diyet & Etiket Filtreleri */}
          <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto">
            {FILTER_OPTIONS.map((filter) => {
              const active = activeTag === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveTag(filter.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                    active
                      ? "bg-stone-100 text-stone-950"
                      : "bg-stone-900 text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ana Menü İçeriği */}
      <main className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        {/* Şefin Öne Çıkanları Yatay Vitrin (Arama/Filtre yokken gösterilir) */}
        {activeCategory === "all" &&
          activeTag === "all" &&
          !searchQuery &&
          featuredItems.length > 0 && (
            <section className="mb-8" aria-label="Şefin Öne Çıkan Seçkisi">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-amber-400" />
                  <h2 className="font-[family-name:var(--font-serif)] text-lg font-semibold text-stone-100">
                    Şefin Öne Çıkan Seçkisi
                  </h2>
                </div>
                <span className="text-xs text-stone-500">Kaydırın →</span>
              </div>

              <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                {featuredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setSelectedItem(item);
                      }
                    }}
                    className="group relative w-64 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-stone-800/90 bg-stone-900/70 transition hover:border-amber-500/40"
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-stone-800">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-stone-950/80 px-2.5 py-1 text-[10px] font-semibold text-amber-300 backdrop-blur-sm">
                        Şefin Tavsiyesi
                      </span>
                      <span className="absolute right-2.5 bottom-2.5 rounded-xl bg-amber-500 px-2.5 py-1 text-xs font-bold text-stone-950 shadow">
                        {formatPrice(item.price, item.currency)}
                      </span>
                    </div>

                    <div className="p-3.5">
                      <h3 className="line-clamp-1 text-sm font-semibold text-stone-100 group-hover:text-amber-300">
                        {item.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        {/* Sonuç Bulunamadı Durumu */}
        {groupedSections.length === 0 ? (
          <div className="my-12 rounded-3xl border border-stone-800 bg-stone-900/50 p-8 text-center">
            <Leaf className="mx-auto h-8 w-8 text-amber-400/80" />
            <h3 className="mt-3 text-base font-semibold text-stone-200">
              Aramanızla eşleşen lezzet bulunamadı
            </h3>
            <p className="mt-1 text-xs text-stone-400">
              Farklı bir anahtar kelime deneyebilir veya filtreleri sıfırlayabilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setActiveTag("all");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex items-center rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              Tüm Menüyü Göster
            </button>
          </div>
        ) : (
          /* Kategorilere Göre Menü Listesi */
          <div className="space-y-9">
            {groupedSections.map(({ category, items: sectionItems }) => (
              <section key={category.id} id={category.slug}>
                <div className="mb-4 border-b border-stone-800/80 pb-2.5">
                  <div className="flex items-center gap-2">
                    <CategoryIcon
                      name={category.icon}
                      className="h-4 w-4 text-amber-400"
                    />
                    <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-stone-50">
                      {category.name}
                    </h2>
                  </div>
                  <p className="mt-0.5 text-xs text-stone-400">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {sectionItems.map((item) => {
                    const savedQty = savedQuantities[item.id] || 0;
                    return (
                      <article
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setSelectedItem(item);
                          }
                        }}
                        className="group flex cursor-pointer gap-3.5 rounded-2xl border border-stone-800/80 bg-stone-900/60 p-3 transition hover:border-amber-500/40 hover:bg-stone-900 sm:gap-4 sm:p-4"
                      >
                        {/* Ürün Görseli */}
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-800 sm:h-28 sm:w-28">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          {!item.available && (
                            <div className="absolute inset-0 flex items-center justify-center bg-stone-950/75 text-[11px] font-bold text-stone-300">
                              Tükendi
                            </div>
                          )}
                        </div>

                        {/* Ürün Bilgileri */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold leading-snug text-stone-100 group-hover:text-amber-300 sm:text-base">
                                {item.name}
                              </h3>
                              <span className="shrink-0 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300 sm:text-sm">
                                {formatPrice(item.price, item.currency)}
                              </span>
                            </div>

                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-400">
                              {item.description}
                            </p>
                          </div>

                          {/* Alt Etiketler ve Masam Listesine Hızlı Ekleme */}
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {item.tags.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${TAG_META[tag].badgeClass}`}
                                >
                                  {TAG_META[tag].label}
                                </span>
                              ))}
                              <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
                                <Clock className="h-3 w-3" />
                                {item.prepTimeMinutes} dk
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateSavedQuantity(item.id, 1);
                              }}
                              aria-label={`${item.name} ürününü masa listeme ekle`}
                              className={`inline-flex min-h-8 items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold transition ${
                                savedQty > 0
                                  ? "bg-amber-500 text-stone-950"
                                  : "border border-stone-700 bg-stone-800/90 text-stone-200 hover:border-amber-500/50 hover:text-amber-300"
                              }`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>
                                {savedQty > 0 ? `Seçildi (${savedQty})` : "Seç"}
                              </span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Alt Servis ve Altyapı Notu */}
        <footer className="mt-12 border-t border-stone-800/80 pt-6 pb-8 text-center text-xs text-stone-500">
          <p>{restaurant.serviceNote}</p>
          <p className="mt-2 text-[11px] text-stone-600">
            {restaurant.name} • Google Cloud Serverless Altyapısı (
            {source === "google-cloud-firestore"
              ? "Canlı Firestore Veritabanı"
              : "Yerleşik Katalog Modu"}
            )
          </p>
        </footer>
      </main>

      {/* Yüzen "Masa Seçim Listem" Çubuğu (Müşteri garsona sipariş verirken kolaylık sağlar) */}
      {totalSavedCount > 0 && (
        <div className="fixed right-0 bottom-4 left-0 z-40 mx-auto max-w-md px-4">
          <button
            type="button"
            onClick={() => setShowSelectionDrawer(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-amber-500 px-4 py-3.5 text-stone-950 shadow-xl shadow-amber-500/20 transition hover:bg-amber-400"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-stone-950 text-xs font-bold text-amber-400">
                {totalSavedCount}
              </span>
              <div className="text-left">
                <p className="text-xs font-bold">Masa Seçim Listem</p>
                <p className="text-[11px] font-medium text-stone-900/80">
                  Servis ekibine göstermek için dokunun
                </p>
              </div>
            </div>
            <span className="text-sm font-extrabold">
              {formatPrice(totalSavedPrice)}
            </span>
          </button>
        </div>
      )}

      {/* Ürün Detay Mobil Çekmecesi (Bottom Sheet / Modal) */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-stone-800 bg-stone-950 pb-6 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-stone-900">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/30" />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Detayı kapat"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-stone-950/80 text-stone-200 backdrop-blur-md hover:bg-stone-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${TAG_META[tag].badgeClass}`}
                  >
                    {TAG_META[tag].label}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-start justify-between gap-3">
                <h3 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-stone-50">
                  {selectedItem.name}
                </h3>
                <span className="shrink-0 rounded-xl bg-amber-500/15 px-3 py-1.5 text-base font-bold text-amber-300">
                  {formatPrice(selectedItem.price, selectedItem.currency)}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                {selectedItem.description}
              </p>

              {/* Hazırlık & Kalori Özeti */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-3">
                  <p className="text-[11px] text-stone-400">Hazırlanma Süresi</p>
                  <p className="mt-0.5 text-sm font-semibold text-stone-100">
                    Yaklaşık {selectedItem.prepTimeMinutes} Dakika
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-3">
                  <p className="text-[11px] text-stone-400">Enerji Değeri</p>
                  <p className="mt-0.5 text-sm font-semibold text-stone-100">
                    {selectedItem.calories} kcal
                  </p>
                </div>
              </div>

              {/* İçindekiler */}
              <div className="mt-5">
                <h4 className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
                  Öne Çıkan İçerikler
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedItem.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="rounded-xl border border-stone-800 bg-stone-900 px-3 py-1 text-xs text-stone-200"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Alerjen Uyarısı */}
              {selectedItem.allergens.length > 0 && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-200/90">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <span className="font-semibold">Alerjen Bilgisi: </span>
                    {selectedItem.allergens.join(", ")} içerir.
                  </div>
                </div>
              )}

              {/* Masa Seçim Listesine Ekleme Aksiyonu */}
              <div className="mt-6 flex items-center gap-3">
                {savedQuantities[selectedItem.id] ? (
                  <div className="flex w-full items-center justify-between rounded-2xl border border-amber-500/40 bg-stone-900 px-4 py-2.5">
                    <span className="text-xs font-semibold text-stone-200">
                      Masa Listenizde
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateSavedQuantity(selectedItem.id, -1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-stone-200 hover:bg-stone-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-5 text-center text-sm font-bold text-amber-400">
                        {savedQuantities[selectedItem.id]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSavedQuantity(selectedItem.id, 1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-stone-950 hover:bg-amber-400"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateSavedQuantity(selectedItem.id, 1)}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 text-sm font-bold text-stone-950 transition hover:bg-amber-400"
                  >
                    <Bookmark className="h-4 w-4" />
                    <span>Masa Seçim Listeme Ekle</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Masa Seçim Listem Çekmecesi */}
      {showSelectionDrawer && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setShowSelectionDrawer(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-stone-800 bg-stone-950 p-5 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3.5">
              <div>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold text-stone-50">
                  Masa Seçim Listem
                </h3>
                <p className="text-xs text-stone-400">
                  {tableNumber
                    ? `Masa ${tableNumber} için işaretlediğiniz ürünler`
                    : "Sipariş verirken servis ekibimize gösterebilirsiniz"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSelectionDrawer(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-stone-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {savedEntries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-stone-100">
                      {item.name}
                    </p>
                    <p className="text-xs text-amber-300">
                      {formatPrice(item.price * qty, item.currency)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateSavedQuantity(item.id, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-800 text-stone-200"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-xs font-bold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateSavedQuantity(item.id, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-stone-950"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-stone-800 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-400">Tahmini Toplam</span>
                <span className="text-lg font-extrabold text-amber-300">
                  {formatPrice(totalSavedPrice)}
                </span>
              </div>

              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSavedQuantities({});
                    setShowSelectionDrawer(false);
                  }}
                  className="h-11 flex-1 rounded-xl border border-stone-800 bg-stone-900 text-xs font-semibold text-stone-300 hover:bg-stone-800"
                >
                  Listeyi Temizle
                </button>
                <button
                  type="button"
                  onClick={() => setShowSelectionDrawer(false)}
                  className="h-11 flex-1 rounded-xl bg-amber-500 text-xs font-bold text-stone-950 hover:bg-amber-400"
                >
                  Menüye Dön
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Restoran & Misafir Wi-Fi Bilgi Modalı */}
      {showInfoModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setShowInfoModal(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-stone-800 bg-stone-950 p-5 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold text-stone-50">
                Restoran Bilgileri
              </h3>
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-stone-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-stone-400">
                    Servis Saatleri
                  </p>
                  <p className="mt-0.5 text-stone-100">
                    {restaurant.openingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3.5">
                <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-stone-400">
                    Misafir Wi-Fi Ağı
                  </p>
                  <p className="mt-0.5 font-medium text-stone-100">
                    {restaurant.wifiName}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-400">
                    {restaurant.wifiNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-stone-400">Adres</p>
                  <p className="mt-0.5 text-stone-100">{restaurant.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-stone-400">
                    Rezervasyon & İletişim
                  </p>
                  <p className="mt-0.5 text-stone-100">{restaurant.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
