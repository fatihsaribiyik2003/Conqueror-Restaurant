import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { StackItem } from "@astryxdesign/core/Stack";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Theme } from "@astryxdesign/core/theme";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { DISH_TAG_LABEL, formatLira } from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { RESTAURANT_BRAND } from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
import type { DishItem, DishPortion, DishTag } from "@/types/restaurant";

interface TableOrderEntry {
  key: string;
  dish: DishItem;
  portion: DishPortion;
  quantity: number;
}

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
  const masaNo = searchParams.get("masa") || searchParams.get("table") || "5";

  const { categories, dishes } = useRestaurantStore();

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeDietary, setActiveDietary] = useState<"all" | DishTag>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [orderList, setOrderList] = useState<TableOrderEntry[]>([]);
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState<boolean>(false);

  const chefSpecials = useMemo(
    () => dishes.filter((d) => d.isChefDailySpecial && d.inStock),
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return dishes.filter((dish) => {
      if (activeCategory !== "all" && dish.categoryId !== activeCategory) {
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

  return (
    <>
      <Layout
        height="fill"
        contentWidth={640}
        header={
          <Theme theme={themes[defaultThemeSlug]} mode="dark">
            <LayoutHeader hasDivider padding={3}>
              <VStack gap={2}>
                <HStack gap={2} justify="between" vAlign="center">
                  <HStack gap={2} vAlign="center">
                    <Heading level={3}>{RESTAURANT_BRAND.shortName}</Heading>
                    <Badge label={`Masa ${masaNo}`} variant="warning" />
                  </HStack>

                  <Button
                    variant="ghost"
                    size="sm"
                    label="Web Sitesi"
                    onClick={() => navigate("/")}
                  />
                </HStack>

                <TextInput
                  type="search"
                  enterKeyHint="search"
                  label="QR menüde hızlı ara"
                  isLabelHidden
                  placeholder="Yemek, malzeme veya diyet ara..."
                  value={searchQuery}
                  onChange={setSearchQuery}
                  startIcon="search"
                  hasClear
                  size="md"
                  width="100%"
                />

                {/* Sabit Kategori Hapları: Başlangıçlar, Ana Yemekler, Taş Fırın, Tatlılar, İçecekler */}
                <TabList
                  value={activeCategory}
                  onChange={setActiveCategory}
                  overflow="auto"
                  size="sm"
                >
                  <Tab value="all" label="Tümü" />
                  {categories.map((cat) => (
                    <Tab key={cat.id} value={cat.id} label={cat.name} />
                  ))}
                </TabList>

                <HStack gap={1.5} wrap="wrap" vAlign="center">
                  {DIETARY_QUICK_FILTERS.map((f) => (
                    <Button
                      key={f.id}
                      size="sm"
                      variant={activeDietary === f.id ? "primary" : "secondary"}
                      label={f.label}
                      onClick={() => setActiveDietary(f.id)}
                    />
                  ))}
                </HStack>
              </VStack>
            </LayoutHeader>
          </Theme>
        }
        content={
          <LayoutContent padding={3}>
            <VStack gap={5}>
              {/* Günün Şef Önerisi Vurgusu */}
              {activeCategory === "all" &&
                activeDietary === "all" &&
                !searchQuery.trim() &&
                chefSpecials.length > 0 && (
                  <Card variant="muted" padding={3}>
                    <VStack gap={2}>
                      <HStack gap={2} justify="between" vAlign="center">
                        <Badge
                          label="Günün Şef Önerisi"
                          variant="warning"
                        />
                        <Text type="supporting" color="secondary">
                          Günlük Taze Hazırlık
                        </Text>
                      </HStack>

                      {chefSpecials.slice(0, 2).map((special, idx) => (
                        <VStack key={special.id} gap={2}>
                          {idx > 0 && <Divider />}
                          <ClickableCard
                            variant="transparent"
                            padding={0}
                            elevation="none"
                            label={`${special.name} şef önerisini incele`}
                            onClick={() => setSelectedDish(special)}
                          >
                            <HStack gap={3} vAlign="center">
                              <StackItem>
                                <Card padding={0} width={76}>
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
                                    {formatLira(special.price, special.currency)}
                                  </Text>
                                </VStack>
                              </StackItem>
                            </HStack>
                          </ClickableCard>
                        </VStack>
                      ))}
                    </VStack>
                  </Card>
                )}

              {/* Menü Listesi */}
              {groupedSections.length === 0 ? (
                <Center padding={8}>
                  <VStack gap={3} hAlign="center">
                    <Heading level={3} justify="center">
                      Sonuç Bulunamadı
                    </Heading>
                    <Text type="supporting" color="secondary" justify="center">
                      Filtreleri sıfırlayarak tüm QR menüyü görebilirsiniz.
                    </Text>
                    <Button
                      variant="primary"
                      size="sm"
                      label="Tüm Menüyü Göster"
                      onClick={() => {
                        setActiveCategory("all");
                        setActiveDietary("all");
                        setSearchQuery("");
                      }}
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

                      <VStack gap={2}>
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
                                      <Heading level={4}>{dish.name}</Heading>
                                    </StackItem>
                                    <Text
                                      type="body"
                                      weight="bold"
                                      color={
                                        dish.inStock ? "accent" : "disabled"
                                      }
                                      hasTabularNumbers
                                    >
                                      {formatLira(dish.price, dish.currency)}
                                    </Text>
                                  </HStack>

                                  <Text
                                    type="supporting"
                                    color="secondary"
                                    maxLines={2}
                                  >
                                    {dish.shortDescription}
                                  </Text>

                                  <HStack gap={1.5} wrap="wrap" vAlign="center">
                                    {!dish.inStock && (
                                      <Badge
                                        label="Bugün Tükendi"
                                        variant="neutral"
                                      />
                                    )}
                                    {dish.isChefDailySpecial && dish.inStock && (
                                      <Badge
                                        label="Günün Şef Önerisi"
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
                      </VStack>
                    </VStack>
                  ))}
                </VStack>
              )}

              <Divider />

              <Center paddingBlock={2}>
                <Text type="supporting" color="secondary" justify="center">
                  Masa {masaNo} · Fiyatlarımıza KDV dahildir · Porsiyon ve
                  alerjen detayı için ürüne dokunun.
                </Text>
              </Center>
            </VStack>
          </LayoutContent>
        }
        footer={
          totalCount > 0 ? (
            <LayoutFooter hasDivider padding={3}>
              <HStack gap={3} justify="between" vAlign="center">
                <VStack gap={0}>
                  <Text type="label" weight="bold">
                    Masa {masaNo} Sipariş Notum ({totalCount} ürün)
                  </Text>
                  <Text
                    type="supporting"
                    color="accent"
                    weight="semibold"
                    hasTabularNumbers
                  >
                    Toplam: {formatLira(totalPrice)}
                  </Text>
                </VStack>

                <Button
                  variant="primary"
                  size="md"
                  label="Listemi Gör"
                  onClick={() => setIsOrderDrawerOpen(true)}
                />
              </HStack>
            </LayoutFooter>
          ) : undefined
        }
      />

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToTastingList={addEntry}
      />

      <BottomSheet
        isOpen={isOrderDrawerOpen}
        onOpenChange={setIsOrderDrawerOpen}
        label={`Masa ${masaNo} Sipariş Özeti`}
        height="capped"
        padding={4}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>Masa {masaNo} Seçimlerim</Heading>
            <Button
              variant="ghost"
              size="sm"
              label="Kapat"
              onClick={() => setIsOrderDrawerOpen(false)}
            />
          </HStack>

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
            <Text type="large" weight="bold" color="accent" hasTabularNumbers>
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
        </VStack>
      </BottomSheet>
    </>
  );
}
