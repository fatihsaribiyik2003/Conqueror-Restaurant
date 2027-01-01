import { useEffect, useState } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { formatDishNotes, formatLira } from "@/components/DishCard";
import type { DishItem, DishPortion } from "@/types/restaurant";

interface DishDetailModalProps {
  dish: DishItem | null;
  onClose: () => void;
  onAddToTastingList?: (dish: DishItem, portion: DishPortion) => void;
  onNavigateToReservation?: () => void;
}

function DishDetailContent({
  dish,
  selectedPortionId,
  onSelectPortion,
  onClose,
  onAddToTastingList,
  onNavigateToReservation,
  showInlineTitle,
}: {
  dish: DishItem;
  selectedPortionId: string;
  onSelectPortion: (id: string) => void;
  onClose: () => void;
  onAddToTastingList?: (dish: DishItem, portion: DishPortion) => void;
  onNavigateToReservation?: () => void;
  showInlineTitle: boolean;
}) {
  const activePortion =
    dish.portions.find((p) => p.id === selectedPortionId) ?? dish.portions[0];
  const noteLine = formatDishNotes(dish.tags);

  return (
    <VStack gap={4}>
      {showInlineTitle && (
        <HStack gap={2} justify="between" vAlign="start">
          <StackItem size="fill">
            <VStack gap={0.5}>
              {noteLine && (
                <Text type="supporting" color="accent" weight="medium">
                  {noteLine}
                </Text>
              )}
              <Heading level={2}>{dish.name}</Heading>
            </VStack>
          </StackItem>
          <Button label="Kapat" variant="ghost" size="sm" onClick={onClose} />
        </HStack>
      )}

      <AspectRatio ratio={16 / 10} fit="cover">
        <img src={dish.imageUrl} alt={dish.name} />
      </AspectRatio>

      <HStack gap={2} wrap="wrap" vAlign="center">
        {dish.isChefDailySpecial && (
          <Badge label="Günün Şef Önerisi" variant="warning" />
        )}
        {!dish.inStock && <Badge label="Bugün Tükendi" variant="neutral" />}
        <Text type="supporting" color="secondary">
          Hazırlık ~{dish.prepTimeMinutes} dk · {dish.calories} kcal
        </Text>
      </HStack>

      <Text type="body">{dish.description}</Text>

      {dish.chefRecommendationNote && (
        <VStack gap={1}>
          <Text type="supporting" color="accent" weight="semibold">
            ŞEFİN NOTU
          </Text>
          <Text type="supporting" color="secondary">
            {dish.chefRecommendationNote}
          </Text>
        </VStack>
      )}

      <Divider />

      <RadioList
        label="Porsiyon Seçenekleri"
        value={activePortion.id}
        onChange={onSelectPortion}
        width="100%"
      >
        {dish.portions.map((portion) => (
          <RadioListItem
            key={portion.id}
            value={portion.id}
            label={portion.label}
            description={portion.description}
            endContent={
              <Text type="body" weight="semibold" hasTabularNumbers>
                {formatLira(portion.price, dish.currency)}
              </Text>
            }
          />
        ))}
      </RadioList>

      <Divider />

      <VStack gap={1}>
        <Text type="supporting" weight="semibold">
          İçindekiler: {dish.ingredients.join(", ")}
        </Text>
        <Text type="supporting" color="secondary">
          {dish.allergens.length > 0
            ? `Alerjen Bilgisi: ${dish.allergens.join(", ")}`
            : "Yaygın alerjen içermez"}
        </Text>
      </VStack>

      <HStack gap={2} wrap="wrap">
        {onAddToTastingList && (
          <StackItem size="fill">
            <Button
              variant="primary"
              size="lg"
              width="100%"
              isDisabled={!dish.inStock}
              label={
                dish.inStock
                  ? `Seçime Ekle — ${formatLira(
                      activePortion.price,
                      dish.currency
                    )}`
                  : "Bugün Tükendi"
              }
              onClick={() => {
                onAddToTastingList(dish, activePortion);
                onClose();
              }}
            />
          </StackItem>
        )}

        {onNavigateToReservation && (
          <StackItem size="fill">
            <Button
              variant={onAddToTastingList ? "secondary" : "primary"}
              size="lg"
              width="100%"
              label="Masa Rezervasyonu"
              onClick={() => {
                onClose();
                onNavigateToReservation();
              }}
            />
          </StackItem>
        )}
      </HStack>
    </VStack>
  );
}

export function DishDetailModal({
  dish,
  onClose,
  onAddToTastingList,
  onNavigateToReservation,
}: DishDetailModalProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [selectedPortionId, setSelectedPortionId] = useState<string>("");

  useEffect(() => {
    if (dish) {
      setSelectedPortionId(dish.portions[0]?.id ?? "");
    }
  }, [dish]);

  if (isDesktop) {
    return (
      <Dialog
        isOpen={Boolean(dish)}
        onOpenChange={(open) => {
          if (!open) {
            onClose();
          }
        }}
        width={520}
        maxHeight="88dvh"
        padding={6}
      >
        {dish && (
          <VStack gap={4}>
            <DialogHeader
              title={dish.name}
              subtitle={formatDishNotes(dish.tags) || undefined}
              onOpenChange={(open) => {
                if (!open) {
                  onClose();
                }
              }}
            />
            <DishDetailContent
              dish={dish}
              selectedPortionId={selectedPortionId}
              onSelectPortion={setSelectedPortionId}
              onClose={onClose}
              onAddToTastingList={onAddToTastingList}
              onNavigateToReservation={onNavigateToReservation}
              showInlineTitle={false}
            />
          </VStack>
        )}
      </Dialog>
    );
  }

  return (
    <BottomSheet
      isOpen={Boolean(dish)}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
      label={dish?.name ?? "Tabak Detayı"}
      height="tall"
      padding={5}
    >
      {dish ? (
        <DishDetailContent
          dish={dish}
          selectedPortionId={selectedPortionId}
          onSelectPortion={setSelectedPortionId}
          onClose={onClose}
          onAddToTastingList={onAddToTastingList}
          onNavigateToReservation={onNavigateToReservation}
          showInlineTitle
        />
      ) : (
        <Text>Yükleniyor...</Text>
      )}
    </BottomSheet>
  );
}
