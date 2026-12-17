"use client";

import { useMemo, useState } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
} from "@astryxdesign/core/Layout";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Section } from "@astryxdesign/core/Section";
import { StackItem } from "@astryxdesign/core/Stack";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import type {
  MenuBadgeTag,
  MenuCategory,
  MenuItem,
  MenuPayload,
  PortionOption,
} from "@/types/menu";

interface MenuExperienceProps {
  payload: MenuPayload;
  tableNumber?: string;
}

interface TableSelectionEntry {
  key: string;
  item: MenuItem;
  portion: PortionOption;
  quantity: number;
}

const BADGE_CONFIG: Record<
  MenuBadgeTag,
  {
    label: string;
    variant: "orange" | "blue" | "red" | "green" | "yellow";
  }
> = {
  popular: { label: "Popüler", variant: "orange" },
  new: { label: "Yeni", variant: "blue" },
  spicy: { label: "Acılı", variant: "red" },
  vegetarian: { label: "Vejetaryen", variant: "green" },
  chef: { label: "Şefin İmzası", variant: "yellow" },
};

function formatPrice(amount: number, currency = "₺"): string {
  return `${amount.toLocaleString("tr-TR")} ${currency}`;
}

function MenuItemCard({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}) {
  return (
    <ClickableCard
      label={`${item.name} detaylarını ve porsiyon seçeneklerini aç`}
      onClick={() => onSelect(item)}
      padding={0}
      elevation="low"
    >
      <AspectRatio ratio={16 / 10} fit="cover">
        <img src={item.imageUrl} alt={item.name} loading="lazy" />
      </AspectRatio>

      <Section variant="transparent" padding={4}>
        <VStack gap={2}>
          {item.tags.length > 0 && (
            <HStack gap={1.5} wrap="wrap" vAlign="center">
              {item.tags.map((tag) => (
                <Badge
                  key={tag}
                  label={BADGE_CONFIG[tag].label}
                  variant={BADGE_CONFIG[tag].variant}
                />
              ))}
            </HStack>
          )}

          <HStack gap={2} justify="between" vAlign="start">
            <StackItem size="fill">
              <Heading level={3}>{item.name}</Heading>
            </StackItem>
            <Text type="large" weight="bold" color="accent" hasTabularNumbers>
              {formatPrice(item.price, item.currency)}
            </Text>
          </HStack>

          <Text type="body" color="secondary" maxLines={2}>
            {item.shortDescription}
          </Text>

          <HStack gap={2} justify="between" vAlign="center">
            <Text type="supporting" color="secondary">
              Hazırlık: ~{item.prepTimeMinutes} dk
            </Text>
            <Text type="supporting" color="accent" weight="medium">
              {item.portions.length} porsiyon seçeneği →
            </Text>
          </HStack>
        </VStack>
      </Section>
    </ClickableCard>
  );
}

function CategorySection({
  category,
  items,
  onSelectItem,
}: {
  category: MenuCategory;
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
}) {
  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Heading level={2}>{category.name}</Heading>
        <Text type="supporting" color="secondary">
          {category.description}
        </Text>
      </VStack>

      <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} onSelect={onSelectItem} />
        ))}
      </Grid>
    </VStack>
  );
}

function DishDetailBody({
  item,
  selectedPortionId,
  onSelectPortion,
  onConfirmSelection,
  onClose,
  showTitleHeader,
}: {
  item: MenuItem;
  selectedPortionId: string;
  onSelectPortion: (portionId: string) => void;
  onConfirmSelection: () => void;
  onClose: () => void;
  showTitleHeader: boolean;
}) {
  const activePortion =
    item.portions.find((p) => p.id === selectedPortionId) ?? item.portions[0];

  return (
    <VStack gap={4}>
      {showTitleHeader && (
        <HStack gap={2} justify="between" vAlign="start">
          <StackItem size="fill">
            <VStack gap={1}>
              <Heading level={2}>{item.name}</Heading>
              <Text type="supporting" color="secondary">
                Yaklaşık {item.prepTimeMinutes} dk • {item.calories} kcal
              </Text>
            </VStack>
          </StackItem>
          <Button label="Kapat" variant="ghost" size="sm" onClick={onClose} />
        </HStack>
      )}

      <Card padding={0}>
        <AspectRatio ratio={16 / 9} fit="cover">
          <img src={item.imageUrl} alt={item.name} />
        </AspectRatio>
      </Card>

      {item.tags.length > 0 && (
        <HStack gap={1.5} wrap="wrap" vAlign="center">
          {item.tags.map((tag) => (
            <Badge
              key={tag}
              label={BADGE_CONFIG[tag].label}
              variant={BADGE_CONFIG[tag].variant}
            />
          ))}
        </HStack>
      )}

      <Text type="body">{item.description}</Text>

      <Divider />

      <RadioList
        label="Porsiyon Seçenekleri"
        description="Lütfen tercih ettiğiniz porsiyon boyutunu seçin"
        value={activePortion.id}
        onChange={onSelectPortion}
        width="100%"
      >
        {item.portions.map((portion) => (
          <RadioListItem
            key={portion.id}
            value={portion.id}
            label={portion.label}
            description={portion.description}
            endContent={
              <Text type="body" weight="bold" color="accent" hasTabularNumbers>
                {formatPrice(portion.price, item.currency)}
              </Text>
            }
          />
        ))}
      </RadioList>

      <VStack gap={1.5}>
        <Text type="label" weight="semibold">
          İçindekiler
        </Text>
        <Text type="supporting" color="secondary">
          {item.ingredients.map((ing) => ing.trim()).join(" • ")}
        </Text>
      </VStack>

      {item.allergens.length > 0 && (
        <Banner
          status="warning"
          title="Alerjen Uyarısı"
          description={`${item.allergens.join(", ")} içerir.`}
          collapsible={false}
        />
      )}

      <HStack gap={2} vAlign="center">
        <StackItem size="fill">
          <Button
            variant="primary"
            size="lg"
            width="100%"
            label={`Masa Seçimime Ekle • ${formatPrice(
              activePortion.price,
              item.currency
            )}`}
            onClick={onConfirmSelection}
          />
        </StackItem>
      </HStack>
    </VStack>
  );
}

export default function MenuExperience({
  payload,
  tableNumber = "12",
}: MenuExperienceProps) {
  const { restaurant, categories, items } = payload;
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedPortionId, setSelectedPortionId] = useState<string>("");
  const [tableSelections, setTableSelections] = useState<TableSelectionEntry[]>(
    []
  );
  const [isSelectionOpen, setIsSelectionOpen] = useState<boolean>(false);

  const openItemDetail = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedPortionId(item.portions[0]?.id ?? "");
  };

  const closeItemDetail = () => {
    setSelectedItem(null);
  };

  const handleConfirmSelection = () => {
    if (!selectedItem) {
      return;
    }
    const chosenPortion =
      selectedItem.portions.find((p) => p.id === selectedPortionId) ??
      selectedItem.portions[0];
    if (!chosenPortion) {
      return;
    }

    const entryKey = `${selectedItem.id}:${chosenPortion.id}`;
    setTableSelections((prev) => {
      const existing = prev.find((entry) => entry.key === entryKey);
      if (existing) {
        return prev.map((entry) =>
          entry.key === entryKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          key: entryKey,
          item: selectedItem,
          portion: chosenPortion,
          quantity: 1,
        },
      ];
    });

    closeItemDetail();
  };

  const filteredItems = useMemo(() => {
    const normalized = searchQuery.trim().toLocaleLowerCase("tr-TR");

    return items.filter((item) => {
      if (activeCategory !== "all" && item.categoryId !== activeCategory) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      const inName = item.name
        .toLocaleLowerCase("tr-TR")
        .includes(normalized);
      const inShort = item.shortDescription
        .toLocaleLowerCase("tr-TR")
        .includes(normalized);
      const inIngredients = item.ingredients.some((ing) =>
        ing.toLocaleLowerCase("tr-TR").includes(normalized)
      );
      return inName || inShort || inIngredients;
    });
  }, [items, activeCategory, searchQuery]);

  const visibleSections = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.categoryId === category.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [categories, filteredItems]);

  const totalSelectedCount = useMemo(
    () => tableSelections.reduce((sum, entry) => sum + entry.quantity, 0),
    [tableSelections]
  );

  const totalSelectedAmount = useMemo(
    () =>
      tableSelections.reduce(
        (sum, entry) => sum + entry.portion.price * entry.quantity,
        0
      ),
    [tableSelections]
  );

  return (
    <>
      <Layout
        height="fill"
        contentWidth={960}
        header={
          <LayoutHeader hasDivider padding={4}>
            <VStack gap={3}>
              <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
                <VStack gap={0.5}>
                  <Heading level={1}>{restaurant.name}</Heading>
                  <Text type="supporting" color="secondary">
                    {restaurant.tagline} • Servis: {restaurant.openingHours}
                  </Text>
                </VStack>

                <Badge label={`Masa ${tableNumber}`} variant="info" />
              </HStack>

              <TextInput
                type="search"
                enterKeyHint="search"
                label="Menüde yemek veya malzeme ara"
                isLabelHidden
                placeholder="Yemek veya malzeme ara... (örn. burrata, kaburga, fıstık)"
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
                size="md"
              >
                <Tab value="all" label="Tümü" />
                {categories.map((category) => (
                  <Tab
                    key={category.id}
                    value={category.id}
                    label={category.name}
                  />
                ))}
              </TabList>
            </VStack>
          </LayoutHeader>
        }
        content={
          <LayoutContent role="main" padding={4}>
            <VStack gap={6}>
              {visibleSections.length === 0 ? (
                <Center padding={8}>
                  <VStack gap={3} hAlign="center">
                    <Heading level={3}>Eşleşen lezzet bulunamadı</Heading>
                    <Text type="supporting" color="secondary" justify="center">
                      Arama kelimesini değiştirebilir veya tüm kategorilere
                      dönebilirsiniz.
                    </Text>
                    <Button
                      label="Filtreleri Temizle"
                      variant="secondary"
                      onClick={() => {
                        setActiveCategory("all");
                        setSearchQuery("");
                      }}
                    />
                  </VStack>
                </Center>
              ) : (
                <VStack gap={6}>
                  {visibleSections.map((section, index) => (
                    <VStack key={section.category.id} gap={6}>
                      {index > 0 && <Divider />}
                      <CategorySection
                        category={section.category}
                        items={section.items}
                        onSelectItem={openItemDetail}
                      />
                    </VStack>
                  ))}
                </VStack>
              )}

              <Divider />

              <Center paddingBlock={2}>
                <Text type="supporting" color="secondary" justify="center">
                  {restaurant.serviceNote}
                </Text>
              </Center>
            </VStack>
          </LayoutContent>
        }
        footer={
          totalSelectedCount > 0 ? (
            <LayoutFooter hasDivider padding={3}>
              <HStack gap={3} justify="between" vAlign="center">
                <VStack gap={0.5}>
                  <Text type="label" weight="bold">
                    Masa {tableNumber} Seçim Listesi ({totalSelectedCount} ürün)
                  </Text>
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    Toplam: {formatPrice(totalSelectedAmount)}
                  </Text>
                </VStack>

                <Button
                  variant="primary"
                  size="md"
                  label="Seçimlerimi Gör"
                  onClick={() => setIsSelectionOpen(true)}
                />
              </HStack>
            </LayoutFooter>
          ) : undefined
        }
      />

      {/* Ürün Detayı & Porsiyon Seçimi: Mobilde BottomSheet, Geniş Ekranda Dialog */}
      {isDesktop ? (
        <Dialog
          isOpen={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) {
              closeItemDetail();
            }
          }}
          width={520}
          maxHeight="85dvh"
          padding={5}
        >
          {selectedItem && (
            <VStack gap={4}>
              <DialogHeader
                title={selectedItem.name}
                subtitle={`Yaklaşık ${selectedItem.prepTimeMinutes} dk • ${selectedItem.calories} kcal`}
                onOpenChange={(open) => {
                  if (!open) {
                    closeItemDetail();
                  }
                }}
              />
              <DishDetailBody
                item={selectedItem}
                selectedPortionId={selectedPortionId}
                onSelectPortion={setSelectedPortionId}
                onConfirmSelection={handleConfirmSelection}
                onClose={closeItemDetail}
                showTitleHeader={false}
              />
            </VStack>
          )}
        </Dialog>
      ) : (
        <BottomSheet
          isOpen={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) {
              closeItemDetail();
            }
          }}
          label={selectedItem?.name ?? "Ürün Detayı"}
          height="tall"
          padding={4}
        >
          {selectedItem ? (
            <DishDetailBody
              item={selectedItem}
              selectedPortionId={selectedPortionId}
              onSelectPortion={setSelectedPortionId}
              onConfirmSelection={handleConfirmSelection}
              onClose={closeItemDetail}
              showTitleHeader
            />
          ) : (
            <Text>Yükleniyor...</Text>
          )}
        </BottomSheet>
      )}

      {/* Masa Seçim Özeti: Mobilde BottomSheet, Geniş Ekranda Dialog */}
      <BottomSheet
        isOpen={isSelectionOpen}
        onOpenChange={setIsSelectionOpen}
        label={`Masa ${tableNumber} Seçim Listesi`}
        height="capped"
        padding={4}
      >
        <VStack gap={4}>
          <HStack gap={2} justify="between" vAlign="center">
            <Heading level={2}>Masa {tableNumber} Seçimlerim</Heading>
            <Button
              label="Kapat"
              variant="ghost"
              size="sm"
              onClick={() => setIsSelectionOpen(false)}
            />
          </HStack>

          <Text type="supporting" color="secondary">
            Siparişinizi verirken bu listeyi servis ekibimize gösterebilirsiniz.
          </Text>

          <Divider />

          <VStack gap={3}>
            {tableSelections.map((entry) => (
              <HStack
                key={entry.key}
                gap={3}
                justify="between"
                vAlign="center"
              >
                <StackItem size="fill">
                  <VStack gap={0.5}>
                    <Text type="body" weight="semibold">
                      {entry.quantity}x {entry.item.name}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {entry.portion.label}
                    </Text>
                  </VStack>
                </StackItem>
                <Text type="body" weight="bold" hasTabularNumbers>
                  {formatPrice(
                    entry.portion.price * entry.quantity,
                    entry.item.currency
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
              {formatPrice(totalSelectedAmount)}
            </Text>
          </HStack>

          <HStack gap={2}>
            <StackItem size="fill">
              <Button
                label="Listeyi Temizle"
                variant="secondary"
                width="100%"
                onClick={() => {
                  setTableSelections([]);
                  setIsSelectionOpen(false);
                }}
              />
            </StackItem>
            <StackItem size="fill">
              <Button
                label="Menüye Dön"
                variant="primary"
                width="100%"
                onClick={() => setIsSelectionOpen(false)}
              />
            </StackItem>
          </HStack>
        </VStack>
      </BottomSheet>
    </>
  );
}
