import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Section } from "@astryxdesign/core/Section";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { DishItem, DishTag } from "@/types/restaurant";

export const DISH_TAG_META: Record<
  DishTag,
  {
    label: string;
    variant: "orange" | "yellow" | "blue" | "green" | "red";
  }
> = {
  popular: { label: "Popüler", variant: "orange" },
  chef: { label: "Şefin Tavsiyesi", variant: "yellow" },
  new: { label: "Yeni Sezon", variant: "blue" },
  vegetarian: { label: "Vejetaryen", variant: "green" },
  spicy: { label: "Acılı", variant: "red" },
};

export function formatLira(amount: number, currency = "₺"): string {
  return `${amount.toLocaleString("tr-TR")} ${currency}`;
}

interface DishCardProps {
  dish: DishItem;
  onSelect: (dish: DishItem) => void;
}

export function DishCard({ dish, onSelect }: DishCardProps) {
  return (
    <ClickableCard
      label={`${dish.name} detaylarını ve porsiyon seçeneklerini incele`}
      onClick={() => onSelect(dish)}
      padding={0}
      elevation="low"
    >
      <AspectRatio ratio={16 / 10} fit="cover">
        <img src={dish.imageUrl} alt={dish.name} loading="lazy" />
      </AspectRatio>

      <Section variant="transparent" padding={4}>
        <VStack gap={2}>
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

          <HStack gap={2} justify="between" vAlign="start">
            <StackItem size="fill">
              <Heading level={3}>{dish.name}</Heading>
            </StackItem>
            <Text type="large" weight="bold" color="accent" hasTabularNumbers>
              {formatLira(dish.price, dish.currency)}
            </Text>
          </HStack>

          <Text type="body" color="secondary" maxLines={2}>
            {dish.shortDescription}
          </Text>

          <HStack gap={2} justify="between" vAlign="center">
            <Text type="supporting" color="secondary">
              Hazırlık: ~{dish.prepTimeMinutes} dk
            </Text>
            <Text type="supporting" color="accent" weight="medium">
              Detay &amp; Porsiyon →
            </Text>
          </HStack>
        </VStack>
      </Section>
    </ClickableCard>
  );
}
