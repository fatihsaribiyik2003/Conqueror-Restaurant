import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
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
import { DishCard, DISH_TAG_META, formatLira } from "@/components/DishCard";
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
  { id: "all", label: "Tüm Etiketler" },
  { id: "popular", label: DISH_TAG_META.popular.label },
  { id: "chef", label: DISH_TAG_META.chef.label },
  { id: "new", label: DISH_TAG_META.new.label },
  { id: "vegetarian", label: DISH_TAG_META.vegetarian.label },
  { id: "spicy", label: DISH_TAG_META.spicy.label },
];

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
          : "Menü verileri yüklenirken beklenmeyen bir hata oluştu."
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

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={6}>
      <Center axis="horizontal">
        <VStack gap={6} width="100%" maxWidth={1160}>
        {/* Sayfa Başlığı & QR Masa Göstergesi */}
        <HStack gap={3} justify="between" vAlign="start" wrap="wrap">
          <SectionHeader
            eyebrow="Mevsimsel À La Carte & QR Menü"
            title="Mutfak Seçkimiz"
            subtitle="Meşe odunu ızgaramızdan çıkan dinlendirilmiş kesimler, günlük deniz mahsulleri ve Anadolu dokunuşlu artizan tabaklar."
            level={1}
          />
          <HStack gap={2} vAlign="center" wrap="wrap">
            {tableParam && (
              <Badge label={`Masa ${tableParam} • QR Menü`} variant="info" />
            )}
            {totalTastingCount > 0 && (
              <Button
                variant="primary"
                label={`Tadım Listem (${totalTastingCount}) • ${formatLira(
                  totalTastingPrice
                )}`}
                onClick={() => setIsTastingDrawerOpen(true)}
              />
            )}
          </HStack>
        </HStack>

        {/* Arama, Kategori Sekmeleri ve Diyet/Özellik Filtreleri */}
        <Card padding={4} elevation="none">
          <VStack gap={4}>
            <TextInput
              type="search"
              enterKeyHint="search"
              label="Menüde yemek veya malzeme ara"
              isLabelHidden
              placeholder="Yemek adı veya malzeme ara... (örn. burrata, kaburga, trüf, fıstık)"
              value={searchQuery}
              onChange={setSearchQuery}
              startIcon="search"
              hasClear
              size="lg"
              width="100%"
            />

            <TabList
              value={activeCategory}
              onChange={setActiveCategory}
              overflow="auto"
              hasDivider
            >
              <Tab value="all" label="Tümü" />
              {categories.map((cat) => (
                <Tab key={cat.id} value={cat.id} label={cat.name} />
              ))}
            </TabList>

            <HStack gap={2} wrap="wrap" vAlign="center">
              {TAG_FILTERS.map((filter) => (
                <Button
                  key={filter.id}
                  size="sm"
                  variant={activeTag === filter.id ? "primary" : "secondary"}
                  label={filter.label}
                  onClick={() => setActiveTag(filter.id)}
                />
              ))}
            </HStack>
          </VStack>
        </Card>

        {/* Hata Durumu (Error State) */}
        {errorMessage && (
          <Banner
            status="error"
            title="Menü Yüklenemedi"
            description={errorMessage}
            collapsible={false}
            endContent={
              <Button
                variant="secondary"
                size="sm"
                label="Tekrar Dene"
                onClick={() => {
                  void loadMenu();
                }}
              />
            }
          />
        )}

        {/* Yüklenme Durumu (Loading State - Skeleton) */}
        {isLoading ? (
          <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <Card key={idx} padding={4}>
                <VStack gap={3}>
                  <Skeleton height={180} radius={3} index={idx} />
                  <Skeleton width="65%" height={22} radius={2} index={idx} />
                  <Skeleton width="100%" height={16} radius={2} index={idx} />
                  <Skeleton width="40%" height={18} radius={2} index={idx} />
                </VStack>
              </Card>
            ))}
          </Grid>
        ) : groupedSections.length === 0 ? (
          /* Boş Sonuç Durumu (Empty State) */
          <Card padding={8}>
            <Center>
              <VStack gap={3} hAlign="center" maxWidth={420}>
                <Heading level={3} justify="center">
                  Seçiminizle Eşleşen Tabak Bulunamadı
                </Heading>
                <Text type="supporting" color="secondary" justify="center">
                  Farklı bir malzeme arayabilir veya kategori ve etiket
                  filtrelerini sıfırlayarak tüm menüyü görüntüleyebilirsiniz.
                </Text>
                <Button
                  variant="primary"
                  label="Tüm Filtreleri Sıfırla"
                  onClick={() => {
                    setActiveCategory("all");
                    setActiveTag("all");
                    setSearchQuery("");
                  }}
                />
              </VStack>
            </Center>
          </Card>
        ) : (
          /* Kategorilere Göre Yemek Kartları */
          <VStack gap={8}>
            {groupedSections.map((section, index) => (
              <VStack key={section.category.id} gap={4}>
                {index > 0 && <Divider />}
                <VStack gap={1}>
                  <Heading level={2}>{section.category.name}</Heading>
                  <Text type="supporting" color="secondary">
                    {section.category.description}
                  </Text>
                </VStack>

                <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
                  {section.items.map((dish) => (
                    <DishCard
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

        <Divider />

        <Banner
          status="info"
          title="Alerjen ve Özel Diyet Bilgilendirmesi"
          description="Tüm fiyatlarımıza KDV dahildir. Çölyak, kuruyemiş veya süt ürünü hassasiyetleriniz için her tabağın üzerine tıklayarak alerjen detaylarını inceleyebilir ya da servis ekibimizden destek alabilirsiniz."
          collapsible={false}
        />
        </VStack>
      </Center>

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToTastingList={handleAddToTastingList}
        onNavigateToReservation={() => navigate("/rezervasyon")}
      />

      {/* Misafir Tadım Seçim Notu Çekmecesi */}
      <BottomSheet
        isOpen={isTastingDrawerOpen}
        onOpenChange={setIsTastingDrawerOpen}
        label="Tadım ve Sipariş Notum"
        height="capped"
        padding={4}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>
              {tableParam ? `Masa ${tableParam} Tadım Listem` : "Tadım Listem"}
            </Heading>
            <Button
              variant="ghost"
              size="sm"
              label="Kapat"
              onClick={() => setIsTastingDrawerOpen(false)}
            />
          </HStack>

          <Text type="supporting" color="secondary">
            Masada servis ekibimize sipariş verirken veya rezervasyon notunuzu
            oluştururken seçtiğiniz tabakları buradan takip edebilirsiniz.
          </Text>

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
                    <Text type="body" weight="semibold">
                      {entry.quantity}x {entry.dish.name}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {entry.portion.label}
                    </Text>
                  </VStack>
                </StackItem>
                <Text type="body" weight="bold" color="accent" hasTabularNumbers>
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
              Tahmini Toplam
            </Text>
            <Text type="large" weight="bold" color="accent" hasTabularNumbers>
              {formatLira(totalTastingPrice)}
            </Text>
          </HStack>

          <HStack gap={2}>
            <StackItem size="fill">
              <Button
                variant="secondary"
                width="100%"
                label="Listeyi Temizle"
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
                label="Masa Rezervasyonuna Geç"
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
