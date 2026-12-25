import type { ReactNode } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  level?: 1 | 2;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "start",
  level = 2,
  action,
}: SectionHeaderProps) {
  if (align === "center") {
    return (
      <VStack gap={2} hAlign="center" maxWidth={680}>
        <Text type="label" color="accent" weight="semibold" justify="center">
          {eyebrow.toLocaleUpperCase("tr-TR")}
        </Text>
        <Heading
          level={level}
          type={level === 1 ? "display-2" : undefined}
          justify="center"
          textWrap="balance"
        >
          {title}
        </Heading>
        {subtitle && (
          <Text
            type="body"
            color="secondary"
            justify="center"
            textWrap="pretty"
          >
            {subtitle}
          </Text>
        )}
        {action}
      </VStack>
    );
  }

  return (
    <HStack gap={4} justify="between" vAlign="end" wrap="wrap">
      <StackItem size="fill">
        <VStack gap={1.5} maxWidth={680}>
          <Text type="label" color="accent" weight="semibold">
            {eyebrow.toLocaleUpperCase("tr-TR")}
          </Text>
          <Heading
            level={level}
            type={level === 1 ? "display-2" : undefined}
            textWrap="balance"
          >
            {title}
          </Heading>
          {subtitle && (
            <Text type="body" color="secondary" textWrap="pretty">
              {subtitle}
            </Text>
          )}
        </VStack>
      </StackItem>
      {action}
    </HStack>
  );
}
