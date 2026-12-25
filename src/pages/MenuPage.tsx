import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Banner } from "@astryxdesign/core/Banner";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Section } from "@astryxdesign/core/Section";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { StackItem } from "@astryxdesign/core/Stack";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import {
  DishCard,
  DISH_TAG_LABEL,
  formatDishNotes,
  formatLira,
} from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { SectionHeader } from "@/components/SectionHeader";
import { fetchMenuCatalog } from "@/services/restaurantService";
import type {
  DishItem,
  DishPortion,
  DishTag,
  MenuCategory,
} from "@/types/restaurant";

interface TastingSelection {
  key: string;
  dish: DishItem;
  portion: DishPortion;
  quantity: number;
}

const TAG_FILTERS: { id: "all" | DishTag; label: string }[] = [
  { id: "all", label: "Tümü" },
  { id: "popular", label: DISH_TAG_LABEL.popular },
  { id: "chef", label: DISH_TAG_LABEL.chef },
  { id: "vegetarian", label: DISH_TAG_LABEL.vegetarian },
  { id: "spicy", label: DISH_TAG_LABEL.spicy },
  { id: "new", label: DISH_TAG_LABEL.new },
];

/**
 * Printed fine-dining menu entry row: typographic ledger line with dish title,
 * tabular price, concise provenance description, and subtle category indicator.
 */
function MenuLedgerRow({
  dish,
  onSelect,
}: {
  dish: DishItem;
  onSelect: (dish: DishItem) => void;
}) {
  const note = formatDishNotes(dish.tags);

  return (
    <ClickableCard
      variant="transparent"
      padding={0}
      elevation="none"
      label={`${dish.name} detaylarını, fotoğrafını ve porsiyonlarını aç`}
      onClick={() => onSelect(dish)}
    >
      <VStack gap={2} paddingBlock={2}>
        <HStack gap={3} justify="between" vAlign="start">
          <StackItem size="fill">
            <VStack gap={0.5}>
              <Heading level={3}>{dish.name}</Heading>
              {note && (
                <Text type="supporting" color="accent">
                  {note}
                </Text>
              )}
            </VStack>
          </StackItem>
          <Text type="body" weight="semibold" hasTabularNumbers>
            {formatLira(dish.price, dish.currency)}
          </Text>
        </HStack>

        <Text type="body" color="secondary">
          {dish.shortDescription}
        </Text>

        <Divider />
      </VStack>
    </ClickableCard>
  );
}

export function MenuPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tableParam = searchParams.get("masa") || searchParams.get("table");

  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [dishes, setDishes] = useState<DishItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<"all" | DishTag>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const [tastingList, setTastingList] = useState<TastingSelection[]>([]);
  const [isTastingDrawerOpen, setIsTastingDrawerOpen] =
    useState<boolean>(false);

  const loadMenu = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const result = await fetchMenuCatalog();
      setCategories(result.categories);
      setDishes(result.dishes);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Menü yüklenirken bağlantı hatası oluştu."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const handleAddToTastingList = (dish: DishItem, portion: DishPortion) => {
    const key = `${dish.id}:${portion.id}`;
    setTastingList((prev) => {
      const found = prev.find((entry) => entry.key === key);
      if (found) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { key, dish, portion, quantity: 1 }];
    });
  };

  const visualSpotlightDishes = useMemo(
    () => dishes.filter((d) => d.featuredOnHome).slice(0, 3),
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase("tr-TR");

    return dishes.filter((dish) => {
      if (activeCategory !== "all" && dish.categoryId !== activeCategory) {
        return false;
      }
      if (activeTag !== "all" && !dish.tags.includes(activeTag)) {
        return false;
      }
      if (!query) {
        return true;
      }
      const inName = dish.name.toLocaleLowerCase("tr-TR").includes(query);
      const inDesc = dish.shortDescription
        .toLocaleLowerCase("tr-TR")
        .includes(query);
      const inIngredients = dish.ingredients.some((ing) =>
        ing.toLocaleLowerCase("tr-TR").includes(query)
      );
      return inName || inDesc || inIngredients;
    });
  }, [dishes, activeCategory, activeTag, searchQuery]);

  const groupedSections = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        items: filteredDishes.filter((d) => d.categoryId === category.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [categories, filteredDishes]);

  const totalTastingCount = useMemo(
    () => tastingList.reduce((acc, item) => acc + item.quantity, 0),
    [tastingList]
  );

  const totalTastingPrice = useMemo(
    () =>
      tastingList.reduce(
        (acc, item) => acc + item.portion.price * item.quantity,
        0
      ),
    [tastingList]
  );

  const showSpotlight =
    !isLoading &&
    activeCategory === "all" &&
    activeTag === "all" &&
    !searchQuery.trim() &&
    visualSpotlightDishes.length > 0;

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={8}>
      <Center axis="horizontal">
        <VStack gap={8} width="100%" maxWidth={1160}>
          {/* Üst Başlık */}
          <SectionHeader
            eyebrow={
              tableParam
                ? `Masa ${tableParam} · Dijital Menü`
                : "Mevsimsel À La Carte"
            }
            title="Mutfak & Bar Menüsü"
            subtitle="Herhangi bir tabağın üzerine dokunarak yüksek çözünürlüklü fotoğrafını, porsiyon alternatiflerini ve alerjen kaydını inceleyebilirsiniz."
            level={1}
            action={
              totalTastingCount > 0 ? (
                <Button
                  variant="primary"
                  label={`Seçimlerim (${totalTastingCount}) — ${formatLira(
                    totalTastingPrice
                  )}`}
                  onClick={() => setIsTastingDrawerOpen(true)}
                />
              ) : undefined
            }
          />

          {/* Çerçevesiz Editoryal Arama ve Kategori Şeridi */}
          <VStack gap={4}>
            <Grid columns={{ minWidth: 280, max: 2 }} gap={4} align="center">
              <TextInput
                type="search"
                enterKeyHint="search"
                label="Menüde yemek veya malzeme ara"
                isLabelHidden
                placeholder="Tabak veya malzeme ara (incir, ahtapot, kaburga, tahin...)"
                value={searchQuery}
                onChange={setSearchQuery}
                startIcon="search"
                hasClear
                size="md"
                width="100%"
              />

              <HStack gap={1.5} wrap="wrap" vAlign="center">
                {TAG_FILTERS.map((filter) => (
                  <Button
                    key={filter.id}
                    size="sm"
                    variant={activeTag === filter.id ? "primary" : "ghost"}
                    label={filter.label}
                    onClick={() => setActiveTag(filter.id)}
                  />
                ))}
              </HStack>
            </Grid>

            <TabList
              value={activeCategory}
              onChange={setActiveCategory}
              overflow="auto"
              hasDivider
            >
              <Tab value="all" label="Tüm Bölümler" />
              {categories.map((cat) => (
                <Tab key={cat.id} value={cat.id} label={cat.name} />
              ))}
            </TabList>
          </VStack>

          {/* Hata Durumu */}
          {errorMessage && (
            <Banner
              status="error"
              title="Menü Kaydına Ulaşılamadı"
              description={errorMessage}
              collapsible={false}
              endContent={
                <Button
                  variant="secondary"
                  size="sm"
                  label="Yeniden Yükle"
                  onClick={() => {
                    void loadMenu();
                  }}
                />
              }
            />
          )}

          {/* Yüklenme Durumu */}
          {isLoading ? (
            <VStack gap={6}>
              <Grid columns={{ minWidth: 280, max: 3 }} gap={6}>
                {[0, 1, 2].map((idx) => (
                  <VStack key={idx} gap={2}>
                    <Skeleton height={210} radius={1} index={idx} />
                    <Skeleton width="70%" height={20} radius={1} index={idx} />
                    <Skeleton width="40%" height={16} radius={1} index={idx} />
                  </VStack>
                ))}
              </Grid>
            </VStack>
          ) : groupedSections.length === 0 ? (
            /* Boş Durum */
            <Section variant="muted" padding={8}>
              <Center>
                <VStack gap={3} hAlign="center" maxWidth={420}>
                  <Heading level={3} justify="center">
                    Eşleşen Tabak Bulunamadı
                  </Heading>
                  <Text type="supporting" color="secondary" justify="center">
                    Arama ifadesini değiştirebilir veya filtreleri temizleyerek
                    tüm menüye dönebilirsiniz.
                  </Text>
                  <Button
                    variant="secondary"
                    label="Filtreleri Temizle"
                    onClick={() => {
                      setActiveCategory("all");
                      setActiveTag("all");
                      setSearchQuery("");
                    }}
                  />
                </VStack>
              </Center>
            </Section>
          ) : (
            <VStack gap={10}>
              {/* Görsel Seçki Üçlüsü (Sadece genel görünümde, kart kutusu olmadan) */}
              {showSpotlight && (
                <VStack gap={4}>
                  <Text type="supporting" color="accent" weight="semibold">
                    MEVSİMİN FOTOĞRAFLI TABAKLARI
                  </Text>
                  <Grid columns={{ minWidth: 280, max: 3 }} gap={6}>
                    {visualSpotlightDishes.map((dish) => (
                      <DishCard
                        key={dish.id}
                        dish={dish}
                        ratio={4 / 3}
                        onSelect={(d) => setSelectedDish(d)}
                      />
                    ))}
                  </Grid>
                </VStack>
              )}

              {/* Basılı Restoran Menüsü Defteri (İki Sütunlu Tipografik Cetvel) */}
              {groupedSections.map((section) => (
                <VStack key={section.category.id} gap={5}>
                  <VStack gap={1}>
                    <Heading level={2}>{section.category.name}</Heading>
                    <Text type="supporting" color="secondary">
                      {section.category.description}
                    </Text>
                  </VStack>

                  <Grid columns={{ minWidth: 320, max: 2 }} gap={8}>
                    {section.items.map((dish) => (
                      <MenuLedgerRow
                        key={dish.id}
                        dish={dish}
                        onSelect={(d) => setSelectedDish(d)}
                      />
                    ))}
                  </Grid>
                </VStack>
              ))}
            </VStack>
          )}

          <VStack gap={2}>
            <Divider />
            <Text type="supporting" color="secondary">
              Fiyatlarımıza KDV dahildir. Gıda alerjisi veya çapraz bulaşma
              hassasiyetlerinizi sipariş öncesinde servis ekibimizle paylaşmanızı
              rica ederiz.
            </Text>
          </VStack>
        </VStack>
      </Center>

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToTastingList={handleAddToTastingList}
        onNavigateToReservation={() => navigate("/rezervasyon")}
      />

      <BottomSheet
        isOpen={isTastingDrawerOpen}
        onOpenChange={setIsTastingDrawerOpen}
        label="Masa Seçim Notum"
        height="capped"
        padding={5}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>
              {tableParam ? `Masa ${tableParam} Seçimlerim` : "Seçimlerim"}
            </Heading>
            <Button
              variant="ghost"
              size="sm"
              label="Kapat"
              onClick={() => setIsTastingDrawerOpen(false)}
            />
          </HStack>

          <Divider />

          <VStack gap={3}>
            {tastingList.map((entry) => (
              <HStack
                key={entry.key}
                gap={3}
                justify="between"
                vAlign="center"
              >
                <StackItem size="fill">
                  <VStack gap={0.5}>
                    <Text type="body" weight="medium">
                      {entry.quantity}× {entry.dish.name}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {entry.portion.label}
                    </Text>
                  </VStack>
                </StackItem>
                <Text type="body" weight="semibold" hasTabularNumbers>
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
            <Text type="body" weight="semibold">
              Toplam
            </Text>
            <Text type="large" weight="semibold" hasTabularNumbers>
              {formatLira(totalTastingPrice)}
            </Text>
          </HStack>

          <HStack gap={2}>
            <StackItem size="fill">
              <Button
                variant="secondary"
                width="100%"
                label="Temizle"
                onClick={() => {
                  setTastingList([]);
                  setIsTastingDrawerOpen(false);
                }}
              />
            </StackItem>
            <StackItem size="fill">
              <Button
                variant="primary"
                width="100%"
                label="Masa Ayırt"
                onClick={() => {
                  setIsTastingDrawerOpen(false);
                  navigate("/rezervasyon");
                }}
              />
            </StackItem>
          </HStack>
        </VStack>
      </BottomSheet>
    </Section>
  );
}
