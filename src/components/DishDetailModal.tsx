import { useEffect, useState } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { DISH_TAG_META, formatLira } from "@/components/DishCard";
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

  return (
    <VStack gap={4}>
      {showInlineTitle && (
        <HStack gap={2} justify="between" vAlign="start">
          <StackItem size="fill">
            <VStack gap={0.5}>
              <Heading level={2}>{dish.name}</Heading>
              <Text type="supporting" color="secondary">
                Hazırlık ~{dish.prepTimeMinutes} dk • {dish.calories} kcal
              </Text>
            </VStack>
          </StackItem>
          <Button label="Kapat" variant="ghost" size="sm" onClick={onClose} />
        </HStack>
      )}

      <Card padding={0}>
        <AspectRatio ratio={16 / 9} fit="cover">
          <img src={dish.imageUrl} alt={dish.name} />
        </AspectRatio>
      </Card>

      {dish.tags.length > 0 && (
        <HStack gap={1.5} wrap="wrap" vAlign="center">
          {dish.tags.map((tag) => (
            <Badge
              key={tag}
              label={DISH_TAG_META[tag].label}
              variant={DISH_TAG_META[tag].variant}
            />
          ))}
        </HStack>
      )}

      <Text type="body">{dish.description}</Text>

      {dish.chefRecommendationNote && (
        <Banner
          status="info"
          title="Baş Şefin Notu"
          description={dish.chefRecommendationNote}
          collapsible={false}
        />
      )}

      <Divider />

      <RadioList
        label="Sunum ve Porsiyon Seçenekleri"
        description="Tercih ettiğiniz porsiyon boyutunu seçebilirsiniz"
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
              <Text type="body" weight="bold" color="accent" hasTabularNumbers>
                {formatLira(portion.price, dish.currency)}
              </Text>
            }
          />
        ))}
      </RadioList>

      <VStack gap={1}>
        <Text type="label" weight="semibold">
          Öne Çıkan Bileşenler
        </Text>
        <Text type="supporting" color="secondary">
          {dish.ingredients.join(" • ")}
        </Text>
      </VStack>

      {dish.allergens.length > 0 && (
        <Banner
          status="warning"
          title="Alerjen Bilgisi"
          description={`${dish.allergens.join(", ")} içerir.`}
          collapsible={false}
        />
      )}

      <HStack gap={2} wrap="wrap">
        {onAddToTastingList && (
          <StackItem size="fill">
            <Button
              variant="primary"
              size="lg"
              width="100%"
              label={`Tadım Listeme Ekle • ${formatLira(
                activePortion.price,
                dish.currency
              )}`}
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
              label="Bu Lezzet İçin Masa Ayırt"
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
        width={540}
        maxHeight="86dvh"
        padding={5}
      >
        {dish && (
          <VStack gap={4}>
            <DialogHeader
              title={dish.name}
              subtitle={`Hazırlık ~${dish.prepTimeMinutes} dk • ${dish.calories} kcal`}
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
      label={dish?.name ?? "Yemek Detayı"}
      height="tall"
      padding={4}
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
