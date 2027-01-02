import { useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { List, ListItem } from "@astryxdesign/core/List";
import { Overlay } from "@astryxdesign/core/Overlay";
import { StackItem } from "@astryxdesign/core/Stack";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Theme } from "@astryxdesign/core/theme";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import {
  ArrowLeft,
  Clock,
  Info,
  LayoutGrid,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { DISH_TAG_LABEL, formatLira } from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { OPENING_HOURS, RESTAURANT_BRAND } from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
import type { DishItem, DishPortion, DishTag } from "@/types/restaurant";

interface TableOrderEntry {
  key: string;
  dish: DishItem;
  portion: DishPortion;
  quantity: number;
}

const FALLBACK_CATEGORY_IMAGE =
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85";

const DIETARY_QUICK_FILTERS: Array<{ id: "all" | DishTag; label: string }> = [
  { id: "all", label: "Tümü" },
  { id: "chef", label: "Şef Önerisi" },
  { id: "spicy", label: "Acılı" },
  { id: "vegetarian", label: "Vejetaryen" },
  { id: "gluten-free", label: "Glutensiz" },
];

export function QrMenuPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isTablet = useMediaQuery("(min-width: 640px)");
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const rawTableParam = searchParams.get("masa") || searchParams.get("table");
  const hasTableNumber = Boolean(rawTableParam);
  const tableLabel = rawTableParam ? `Masa ${rawTableParam}` : "Restaurant";

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const { categories, dishes } = useRestaurantStore();

  // "grid" = Allzinapp tarzı resimli kategori vitrini, kategori id veya "all" = ürün listesi
  const [activeCategory, setActiveCategory] = useState<string>("grid");
  const [activeDietary, setActiveDietary] = useState<"all" | DishTag>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [orderList, setOrderList] = useState<TableOrderEntry[]>([]);
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState<boolean>(false);
  const [isInfoSheetOpen, setIsInfoSheetOpen] = useState<boolean>(false);

  const isSearching = searchQuery.trim().length > 0;
  const showCategoryGrid =
    activeCategory === "grid" && activeDietary === "all" && !isSearching;

  const categoryCountMap = useMemo(() => {
    const map = new Map<string, number>();
    dishes.forEach((dish) => {
      map.set(dish.categoryId, (map.get(dish.categoryId) ?? 0) + 1);
    });
    return map;
  }, [dishes]);

  const chefSpecials = useMemo(
    () => dishes.filter((d) => d.isChefDailySpecial && d.inStock),
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return dishes.filter((dish) => {
      if (
        activeCategory !== "grid" &&
        activeCategory !== "all" &&
        dish.categoryId !== activeCategory
      ) {
        return false;
      }
      if (activeDietary === "chef") {
        if (!dish.isChefDailySpecial && !dish.tags.includes("chef")) {
          return false;
        }
      } else if (
        activeDietary !== "all" &&
        !dish.tags.includes(activeDietary)
      ) {
        return false;
      }
      if (!q) {
        return true;
      }
      const inName = dish.name.toLocaleLowerCase("tr-TR").includes(q);
      const inDesc = dish.shortDescription
        .toLocaleLowerCase("tr-TR")
        .includes(q);
      const inIng = dish.ingredients.some((i) =>
        i.toLocaleLowerCase("tr-TR").includes(q)
      );
      return inName || inDesc || inIng;
    });
  }, [dishes, activeCategory, activeDietary, searchQuery]);

  const groupedSections = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        items: filteredDishes.filter((d) => d.categoryId === category.id),
      }))
      .filter((s) => s.items.length > 0);
  }, [categories, filteredDishes]);

  const addEntry = (dish: DishItem, portion: DishPortion) => {
    if (!dish.inStock) {
      return;
    }
    const key = `${dish.id}:${portion.id}`;
    setOrderList((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { key, dish, portion, quantity: 1 }];
    });
  };

  const totalCount = useMemo(
    () => orderList.reduce((acc, item) => acc + item.quantity, 0),
    [orderList]
  );

  const totalPrice = useMemo(
    () =>
      orderList.reduce(
        (acc, item) => acc + item.portion.price * item.quantity,
        0
      ),
    [orderList]
  );

  const resetToGrid = () => {
    setActiveCategory("grid");
    setActiveDietary("all");
    setSearchQuery("");
  };

  const handleFocusSearch = () => {
    if (showCategoryGrid) {
      setActiveCategory("all");
    }
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);
  };

  return (
    <>
      <Layout
        height="fill"
        contentWidth={isDesktop ? 1140 : isTablet ? 760 : 520}
        header={
          <Theme theme={themes[defaultThemeSlug]} mode="dark">
            <LayoutHeader hasDivider padding={isDesktop ? 4 : 3}>
              <VStack gap={isDesktop ? 3 : 2}>
                <HStack gap={2} justify="between" vAlign="center" wrap="wrap">
                  <HStack gap={2} vAlign="center">
                    <Icon icon={UtensilsCrossed} size="sm" />
                    <Heading level={3}>{RESTAURANT_BRAND.shortName}</Heading>
                    <Badge
                      label={tableLabel}
                      variant={hasTableNumber ? "warning" : "green"}
                    />
                  </HStack>

                  {isDesktop ? (
                    <HStack gap={2} vAlign="center">
                      <TextInput
                        ref={searchInputRef}
                        type="search"
                        enterKeyHint="search"
                        label="Menüde ürün ara"
                        isLabelHidden
                        placeholder="Adana kebap, şiş, kahve veya tatlı ara..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                        startIcon="search"
                        hasClear
                        size="sm"
                        width={320}
                      />
                      <Button
                        variant={totalCount > 0 ? "primary" : "secondary"}
                        size="sm"
                        icon={<Icon icon={ShoppingBag} size="sm" />}
                        label={
                          totalCount > 0 ? `Listem (${totalCount})` : "Listem"
                        }
                        onClick={() => setIsOrderDrawerOpen(true)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Icon icon={Info} size="sm" />}
                        label="Bilgi"
                        onClick={() => setIsInfoSheetOpen(true)}
                      />
                    </HStack>
                  ) : (
                    <HStack gap={1.5} vAlign="center">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Icon icon={Info} size="sm" />}
                        label="Bilgi"
                        onClick={() => setIsInfoSheetOpen(true)}
                      />
                    </HStack>
                  )}
                </HStack>

                {!isDesktop && (
                  <TextInput
                    ref={searchInputRef}
                    type="search"
                    enterKeyHint="search"
                    label="Menüde ürün ara"
                    isLabelHidden
                    placeholder="Adana kebap, şiş, kahve veya tatlı ara..."
                    value={searchQuery}
                    onChange={setSearchQuery}
                    startIcon="search"
                    hasClear
                    size="md"
                    width="100%"
                  />
                )}

                {!showCategoryGrid && (
                  <TabList
                    value={activeCategory === "grid" ? "all" : activeCategory}
                    onChange={(val) => setActiveCategory(val)}
                    overflow="auto"
                    size="sm"
                  >
                    <Tab value="all" label="Tümü" />
                    {categories.map((cat) => (
                      <Tab key={cat.id} value={cat.id} label={cat.name} />
                    ))}
                  </TabList>
                )}
              </VStack>
            </LayoutHeader>
          </Theme>
        }
        content={
          <LayoutContent padding={isDesktop ? 5 : 3}>
            <VStack gap={isDesktop ? 8 : 5}>
              {/* 1. ALLZINAPP TARZI RESİMLİ KATEGORİ VİTRİNİ */}
              {showCategoryGrid ? (
                <VStack gap={isDesktop ? 8 : 5}>
                  {/* Kapak Banner */}
                  <Card padding={0}>
                    <Overlay
                      scrim="dark"
                      position="fill"
                      align="end"
                      content={
                        <VStack
                          gap={isDesktop ? 2 : 1.5}
                          padding={isDesktop ? 6 : 4}
                          width="100%"
                          maxWidth={isDesktop ? 680 : undefined}
                        >
                          <HStack gap={2} vAlign="center" wrap="wrap">
                            <Badge label="Açık" variant="green" />
                            <Text type="supporting" color="primary">
                              {RESTAURANT_BRAND.district}
                            </Text>
                          </HStack>
                          <Heading level={1}>{RESTAURANT_BRAND.name}</Heading>
                          <Text type="body" color="secondary">
                            Adana usulü zırh kebapları, kuzu şiş, ciğer şiş,
                            taş fırın lezzetleri, tatlılar ve nitelikli
                            kahveler.
                          </Text>
                          <HStack gap={2} wrap="wrap">
                            <Button
                              variant="primary"
                              size={isDesktop ? "md" : "sm"}
                              label="Tüm Menüyü Gör"
                              onClick={() => setActiveCategory("all")}
                            />
                            <Button
                              variant="secondary"
                              size={isDesktop ? "md" : "sm"}
                              label="Mekan Bilgisi"
                              onClick={() => setIsInfoSheetOpen(true)}
                            />
                          </HStack>
                        </VStack>
                      }
                    >
                      <AspectRatio
                        ratio={isDesktop ? 21 / 8 : 16 / 10}
                        fit="cover"
                      >
                        <img
                          src={RESTAURANT_BRAND.heroImageUrl}
                          alt={RESTAURANT_BRAND.name}
                        />
                      </AspectRatio>
                    </Overlay>
                  </Card>

                  {/* Öne Çıkanlar — Adana Yöresi Kebap Seçkisi */}
                  {chefSpecials.length > 0 && (
                    <VStack gap={3}>
                      <HStack gap={2} justify="between" vAlign="center">
                        <VStack gap={0.5}>
                          <Heading level={2}>Öne Çıkanlar</Heading>
                          <Text type="supporting" color="secondary">
                            Adana yöresi ocakbaşı ve zırh kebap spesiyalleri
                          </Text>
                        </VStack>
                        <Badge label="Adana Spesiyal" variant="warning" />
                      </HStack>

                      <Grid columns={isDesktop ? 3 : 1} gap={isDesktop ? 4 : 2}>
                        {chefSpecials.slice(0, 3).map((special) => (
                          <ClickableCard
                            key={special.id}
                            padding={isDesktop ? 3 : 2}
                            elevation="none"
                            label={`${special.name} detaylarını aç`}
                            onClick={() => setSelectedDish(special)}
                          >
                            {isDesktop ? (
                              <VStack gap={3}>
                                <Card padding={0} width="100%">
                                  <AspectRatio ratio={16 / 10} fit="cover">
                                    <img
                                      src={special.imageUrl}
                                      alt={special.name}
                                      loading="lazy"
                                    />
                                  </AspectRatio>
                                </Card>
                                <VStack gap={1}>
                                  <Heading level={4}>{special.name}</Heading>
                                  <Text
                                    type="supporting"
                                    color="secondary"
                                    maxLines={2}
                                  >
                                    {special.shortDescription}
                                  </Text>
                                  <HStack
                                    gap={2}
                                    justify="between"
                                    vAlign="center"
                                  >
                                    <Text
                                      type="body"
                                      weight="bold"
                                      color="accent"
                                      hasTabularNumbers
                                    >
                                      {formatLira(
                                        special.price,
                                        special.currency
                                      )}
                                    </Text>
                                    <Badge label="Acılı" variant="red" />
                                  </HStack>
                                </VStack>
                              </VStack>
                            ) : (
                              <HStack gap={3} vAlign="center">
                                <StackItem>
                                  <Card padding={0} width={80}>
                                    <AspectRatio ratio={1} fit="cover">
                                      <img
                                        src={special.imageUrl}
                                        alt={special.name}
                                        loading="lazy"
                                      />
                                    </AspectRatio>
                                  </Card>
                                </StackItem>
                                <StackItem size="fill">
                                  <VStack gap={0.5}>
                                    <Heading level={4}>{special.name}</Heading>
                                    <Text
                                      type="supporting"
                                      color="secondary"
                                      maxLines={2}
                                    >
                                      {special.shortDescription}
                                    </Text>
                                    <Text
                                      type="body"
                                      weight="bold"
                                      color="accent"
                                      hasTabularNumbers
                                    >
                                      {formatLira(
                                        special.price,
                                        special.currency
                                      )}
                                    </Text>
                                  </VStack>
                                </StackItem>
                              </HStack>
                            )}
                          </ClickableCard>
                        ))}
                      </Grid>
                    </VStack>
                  )}

                  {/* Resimli Kategori Kartları: Mobilde 2, Tablette 3, Bilgisayarda 4 sütun */}
                  <VStack gap={3}>
                    <HStack gap={2} justify="between" vAlign="center">
                      <Heading level={2}>Menü Kategorileri</Heading>
                      <Text type="supporting" color="secondary">
                        {categories.length} kategori · {dishes.length} ürün
                      </Text>
                    </HStack>

                    <Grid
                      columns={isDesktop ? 4 : isTablet ? 3 : 2}
                      gap={isDesktop ? 4 : 3}
                    >
                      {categories.map((cat) => {
                        const itemCount = categoryCountMap.get(cat.id) ?? 0;
                        return (
                          <ClickableCard
                            key={cat.id}
                            padding={0}
                            elevation="none"
                            label={`${cat.name} kategorisini aç`}
                            onClick={() => setActiveCategory(cat.id)}
                          >
                            <Overlay
                              scrim="dark"
                              position="bottom"
                              align="end"
                              content={
                                <VStack gap={0.5} padding={3} width="100%">
                                  <Heading level={4}>{cat.name}</Heading>
                                  <Text
                                    type="supporting"
                                    color="secondary"
                                    hasTabularNumbers
                                  >
                                    {itemCount} ürün
                                  </Text>
                                </VStack>
                              }
                            >
                              <AspectRatio ratio={4 / 3} fit="cover">
                                <img
                                  src={cat.imageUrl || FALLBACK_CATEGORY_IMAGE}
                                  alt={cat.name}
                                  loading="lazy"
                                />
                              </AspectRatio>
                            </Overlay>
                          </ClickableCard>
                        );
                      })}
                    </Grid>
                  </VStack>
                </VStack>
              ) : (
                /* 2. KATEGORİ İÇİ ÜRÜN LİSTESİ & ARAMA SONUÇLARI */
                <VStack gap={4}>
                  <HStack gap={2} justify="between" vAlign="center" wrap="wrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Icon icon={ArrowLeft} size="sm" />}
                      label="Kategorilere Dön"
                      onClick={resetToGrid}
                    />
                    <Text type="supporting" color="secondary">
                      {filteredDishes.length} ürün listeleniyor
                    </Text>
                  </HStack>

                  <HStack gap={1.5} wrap="wrap" vAlign="center">
                    {DIETARY_QUICK_FILTERS.map((f) => (
                      <Button
                        key={f.id}
                        size="sm"
                        variant={
                          activeDietary === f.id ? "primary" : "secondary"
                        }
                        label={f.label}
                        onClick={() => setActiveDietary(f.id)}
                      />
                    ))}
                  </HStack>

                  {groupedSections.length === 0 ? (
                    <Center padding={8}>
                      <VStack gap={3} hAlign="center">
                        <Heading level={3} justify="center">
                          Sonuç Bulunamadı
                        </Heading>
                        <Text
                          type="supporting"
                          color="secondary"
                          justify="center"
                        >
                          Arama veya filtreyi temizleyerek tüm kategorilere
                          dönebilirsiniz.
                        </Text>
                        <Button
                          variant="primary"
                          size="sm"
                          label="Kategorilere Dön"
                          onClick={resetToGrid}
                        />
                      </VStack>
                    </Center>
                  ) : (
                    <VStack gap={6}>
                      {groupedSections.map((section) => (
                        <VStack key={section.category.id} gap={3}>
                          <VStack gap={0.5}>
                            <Heading level={2}>{section.category.name}</Heading>
                            <Text type="supporting" color="secondary">
                              {section.category.description}
                            </Text>
                          </VStack>

                          <Grid columns={isDesktop ? 2 : 1} gap={isDesktop ? 3 : 2}>
                            {section.items.map((dish) => (
                              <ClickableCard
                                key={dish.id}
                                padding={3}
                                elevation="none"
                                label={`${dish.name} porsiyon ve alerjen detaylarını aç`}
                                onClick={() => setSelectedDish(dish)}
                              >
                                <HStack gap={3} vAlign="start">
                                  <StackItem>
                                    <Card padding={0} width={88}>
                                      <AspectRatio ratio={1} fit="cover">
                                        <img
                                          src={dish.imageUrl}
                                          alt={dish.name}
                                          loading="lazy"
                                        />
                                      </AspectRatio>
                                    </Card>
                                  </StackItem>

                                  <StackItem size="fill">
                                    <VStack gap={1}>
                                      <HStack
                                        gap={2}
                                        justify="between"
                                        vAlign="start"
                                      >
                                        <StackItem size="fill">
                                          <Heading level={4}>
                                            {dish.name}
                                          </Heading>
                                        </StackItem>
                                        <Text
                                          type="body"
                                          weight="bold"
                                          color={
                                            dish.inStock ? "accent" : "disabled"
                                          }
                                          hasTabularNumbers
                                        >
                                          {formatLira(
                                            dish.price,
                                            dish.currency
                                          )}
                                        </Text>
                                      </HStack>

                                      <Text
                                        type="supporting"
                                        color="secondary"
                                        maxLines={2}
                                      >
                                        {dish.shortDescription}
                                      </Text>

                                      <HStack
                                        gap={1.5}
                                        wrap="wrap"
                                        vAlign="center"
                                      >
                                        {!dish.inStock && (
                                          <Badge
                                            label="Bugün Tükendi"
                                            variant="neutral"
                                          />
                                        )}
                                        {dish.isChefDailySpecial &&
                                          dish.inStock && (
                                            <Badge
                                              label="Şef Önerisi"
                                              variant="warning"
                                            />
                                          )}
                                        {dish.tags
                                          .filter(
                                            (t) =>
                                              t === "spicy" ||
                                              t === "vegetarian" ||
                                              t === "gluten-free"
                                          )
                                          .map((tag) => (
                                            <Badge
                                              key={tag}
                                              label={DISH_TAG_LABEL[tag]}
                                              variant={
                                                tag === "spicy"
                                                  ? "red"
                                                  : tag === "vegetarian"
                                                    ? "green"
                                                    : "info"
                                              }
                                            />
                                          ))}
                                        {dish.allergens.length > 0 && (
                                          <Text
                                            type="supporting"
                                            color="secondary"
                                          >
                                            Alerjen: {dish.allergens.join(", ")}
                                          </Text>
                                        )}
                                      </HStack>
                                    </VStack>
                                  </StackItem>
                                </HStack>
                              </ClickableCard>
                            ))}
                          </Grid>
                        </VStack>
                      ))}
                    </VStack>
                  )}
                </VStack>
              )}

              <Divider />

              <VStack gap={1} hAlign="center" paddingBlock={2}>
                <Text type="supporting" color="secondary" justify="center">
                  {RESTAURANT_BRAND.name} · Fiyatlarımıza KDV dahildir.
                </Text>
                <Text type="supporting" color="secondary" justify="center">
                  {hasTableNumber
                    ? `${tableLabel} — Sipariş detayları için ürünlere dokunun.`
                    : "Porsiyon ve içerik detayı için ürünlere dokunun."}
                </Text>
              </VStack>
            </VStack>
          </LayoutContent>
        }
        footer={
          isDesktop ? undefined : (
            <LayoutFooter hasDivider padding={2}>
              <HStack gap={1} justify="between" vAlign="center" width="100%">
                <StackItem size="fill">
                  <Button
                    variant={showCategoryGrid ? "primary" : "ghost"}
                    size="sm"
                    width="100%"
                    icon={<Icon icon={LayoutGrid} size="sm" />}
                    label="Menü"
                    onClick={resetToGrid}
                  />
                </StackItem>

                <StackItem size="fill">
                  <Button
                    variant={isSearching ? "primary" : "ghost"}
                    size="sm"
                    width="100%"
                    icon={<Icon icon={Search} size="sm" />}
                    label="Ara"
                    onClick={handleFocusSearch}
                  />
                </StackItem>

                <StackItem size="fill">
                  <Button
                    variant={totalCount > 0 ? "primary" : "ghost"}
                    size="sm"
                    width="100%"
                    icon={<Icon icon={ShoppingBag} size="sm" />}
                    label={
                      totalCount > 0 ? `Listem (${totalCount})` : "Listem"
                    }
                    onClick={() => setIsOrderDrawerOpen(true)}
                  />
                </StackItem>

                <StackItem size="fill">
                  <Button
                    variant="ghost"
                    size="sm"
                    width="100%"
                    icon={<Icon icon={Info} size="sm" />}
                    label="Bilgi"
                    onClick={() => setIsInfoSheetOpen(true)}
                  />
                </StackItem>
              </HStack>
            </LayoutFooter>
          )
        }
      />

      {/* ÜRÜN DETAY PENCERESİ */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToTastingList={addEntry}
      />

      {/* MASA SİPARİŞ NOTU */}
      <BottomSheet
        isOpen={isOrderDrawerOpen}
        onOpenChange={setIsOrderDrawerOpen}
        label={`${tableLabel} Seçimlerim`}
        height="capped"
        padding={4}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>{tableLabel} Seçimlerim</Heading>
            <Button
              variant="ghost"
              size="sm"
              label="Kapat"
              onClick={() => setIsOrderDrawerOpen(false)}
            />
          </HStack>

          {orderList.length === 0 ? (
            <Center padding={6}>
              <VStack gap={2} hAlign="center">
                <Text type="body" color="secondary" justify="center">
                  Henüz seçili ürün yok. Menüden bir ürüne dokunup listenize
                  ekleyebilirsiniz.
                </Text>
                <Button
                  variant="primary"
                  size="sm"
                  label="Menüye Dön"
                  onClick={() => setIsOrderDrawerOpen(false)}
                />
              </VStack>
            </Center>
          ) : (
            <>
              <Text type="supporting" color="secondary">
                Sipariş verirken bu ekranı servis ekibimize gösterebilirsiniz.
              </Text>

              <Divider />

              <VStack gap={3}>
                {orderList.map((entry) => (
                  <HStack
                    key={entry.key}
                    gap={3}
                    justify="between"
                    vAlign="center"
                  >
                    <StackItem size="fill">
                      <VStack gap={0}>
                        <Text type="body" weight="semibold">
                          {entry.quantity}× {entry.dish.name}
                        </Text>
                        <Text type="supporting" color="secondary">
                          {entry.portion.label}
                        </Text>
                      </VStack>
                    </StackItem>
                    <Text type="body" weight="bold" hasTabularNumbers>
                      {formatLira(
                        entry.portion.price * entry.quantity,
                        entry.dish.currency
                      )}
                    </Text>
                  </HStack>
                ))}
              </VStack>

              <Divider />

              <HStack gap={2} justify="between" vAlign="center">
                <Text type="large" weight="semibold">
                  Toplam Tutar
                </Text>
                <Text
                  type="large"
                  weight="bold"
                  color="accent"
                  hasTabularNumbers
                >
                  {formatLira(totalPrice)}
                </Text>
              </HStack>

              <HStack gap={2}>
                <StackItem size="fill">
                  <Button
                    variant="secondary"
                    width="100%"
                    label="Temizle"
                    onClick={() => {
                      setOrderList([]);
                      setIsOrderDrawerOpen(false);
                    }}
                  />
                </StackItem>
                <StackItem size="fill">
                  <Button
                    variant="primary"
                    width="100%"
                    label="Menüye Dön"
                    onClick={() => setIsOrderDrawerOpen(false)}
                  />
                </StackItem>
              </HStack>
            </>
          )}
        </VStack>
      </BottomSheet>

      {/* MEKAN BİLGİLERİ, ÇALIŞMA SAATLERİ, İLETİŞİM & YÖNETİM */}
      <BottomSheet
        isOpen={isInfoSheetOpen}
        onOpenChange={setIsInfoSheetOpen}
        label="Mekan Bilgileri ve İletişim"
        height="tall"
        padding={4}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>{RESTAURANT_BRAND.name}</Heading>
            <Button
              variant="ghost"
              size="sm"
              label="Kapat"
              onClick={() => setIsInfoSheetOpen(false)}
            />
          </HStack>

          <Text type="supporting" color="secondary">
            {RESTAURANT_BRAND.slogan}
          </Text>

          <Divider />

          <List hasDividers density="balanced" edge="flush">
            <ListItem
              startContent={<Icon icon={MapPin} size="sm" />}
              label="Adres"
              description={
                <Text type="supporting" color="secondary">
                  {RESTAURANT_BRAND.address}
                </Text>
              }
            />
            <ListItem
              startContent={<Icon icon={Phone} size="sm" />}
              label="Telefon"
              description={RESTAURANT_BRAND.phone}
            />
            <ListItem
              startContent={<Icon icon={Wifi} size="sm" />}
              label="Misafir Wi-Fi"
              description="Ağ: Conqueror_Guest · Şifreyi servis ekibimizden alabilirsiniz"
            />
            <ListItem
              startContent={<Icon icon={Clock} size="sm" />}
              label="Çalışma Saatleri"
              description={
                <VStack gap={1}>
                  {OPENING_HOURS.map((row) => (
                    <Text key={row.id} type="supporting" color="secondary">
                      {row.days}: {row.hours}
                    </Text>
                  ))}
                </VStack>
              }
            />
          </List>

          <Divider />

          <VStack gap={2}>
            <Button
              variant="primary"
              width="100%"
              label="Yol Tarifi Al (Google Haritalar)"
              href={RESTAURANT_BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
            <HStack gap={2}>
              <StackItem size="fill">
                <Button
                  variant="secondary"
                  width="100%"
                  label="Masa Rezervasyonu"
                  onClick={() => {
                    setIsInfoSheetOpen(false);
                    navigate("/rezervasyon");
                  }}
                />
              </StackItem>
              <StackItem size="fill">
                <Button
                  variant="secondary"
                  width="100%"
                  label="Yönetim & QR"
                  onClick={() => {
                    setIsInfoSheetOpen(false);
                    navigate("/admin");
                  }}
                />
              </StackItem>
            </HStack>
            <Button
              variant="ghost"
              size="sm"
              width="100%"
              label="Tanıtım Vitrini (/vitrin)"
              onClick={() => {
                setIsInfoSheetOpen(false);
                navigate("/vitrin");
              }}
            />
          </VStack>
        </VStack>
      </BottomSheet>
    </>
  );
}
