import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { DishItem, DishTag } from "@/types/restaurant";

export const DISH_TAG_LABEL: Record<DishTag, string> = {
  popular: "İmza Tabak",
  chef: "Şefin Seçimi",
  new: "Mevsim",
  vegetarian: "Vejetaryen",
  spicy: "Acılı",
  "gluten-free": "Glutensiz",
};

export function formatLira(amount: number, currency = "₺"): string {
  return `${amount.toLocaleString("tr-TR")} ${currency}`;
}

export function formatDishNotes(tags: DishTag[]): string {
  return tags.map((t) => DISH_TAG_LABEL[t]).join(" · ");
}

interface DishCardProps {
  dish: DishItem;
  onSelect: (dish: DishItem) => void;
  ratio?: number;
}

export function DishCard({ dish, onSelect, ratio = 4 / 3 }: DishCardProps) {
  const noteLine = formatDishNotes(dish.tags);

  return (
    <ClickableCard
      variant="transparent"
      padding={0}
      elevation="none"
      label={`${dish.name} detaylarını ve porsiyonlarını görüntüle`}
      onClick={() => onSelect(dish)}
    >
      <VStack gap={3}>
        <AspectRatio ratio={ratio} fit="cover">
          <img src={dish.imageUrl} alt={dish.name} loading="lazy" />
        </AspectRatio>

        <VStack gap={1.5}>
          <HStack gap={2} justify="between" vAlign="center" wrap="wrap">
            {noteLine ? (
              <Text type="supporting" color="accent" weight="medium">
                {noteLine}
              </Text>
            ) : (
              <Text type="supporting" color="secondary">
                Günlük Hazırlık
              </Text>
            )}
            {!dish.inStock ? (
              <Badge label="Bugün Tükendi" variant="neutral" />
            ) : dish.isChefDailySpecial ? (
              <Badge label="Günün Şef Önerisi" variant="warning" />
            ) : null}
          </HStack>

          <HStack gap={3} justify="between" vAlign="start">
            <StackItem size="fill">
              <Heading level={3}>{dish.name}</Heading>
            </StackItem>
            <Text type="body" weight="semibold" hasTabularNumbers>
              {formatLira(dish.price, dish.currency)}
            </Text>
          </HStack>

          <Text type="supporting" color="secondary" maxLines={2}>
            {dish.shortDescription}
          </Text>
        </VStack>

        <Divider />
      </VStack>
    </ClickableCard>
  );
}
