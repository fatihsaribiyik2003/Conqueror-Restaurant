import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Link } from "@astryxdesign/core/Link";
import { Section } from "@astryxdesign/core/Section";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
} from "@astryxdesign/core/TopNav";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Moon, Sun } from "lucide-react";
import { OPENING_HOURS, RESTAURANT_BRAND } from "@/data/restaurantData";

interface RestaurantShellProps {
  children: ReactNode;
  colorMode: "light" | "dark";
  onToggleColorMode: () => void;
}

const NAV_LINKS = [
  { path: "/", label: "Ana Sayfa" },
  { path: "/menu", label: "Menü" },
  { path: "/hakkimizda", label: "Hikaye & Mekan" },
  { path: "/rezervasyon", label: "Rezervasyon" },
  { path: "/iletisim", label: "İletişim" },
] as const;

export function RestaurantShell({
  children,
  colorMode,
  onToggleColorMode,
}: RestaurantShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppShell
      height="auto"
      variant="section"
      contentPadding={0}
      topNav={
        <TopNav
          label="Conqueror ana gezinti çubuğu"
          heading={
            <TopNavHeading
              heading={RESTAURANT_BRAND.shortName}
              subheading="Boğazkesen No. 42"
              headingHref="/"
            />
          }
          centerContent={
            <>
              {NAV_LINKS.map((item) => (
                <TopNavItem
                  key={item.path}
                  label={item.label}
                  href={item.path}
                  isSelected={location.pathname === item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                />
              ))}
            </>
          }
          endContent={
            <HStack gap={2} vAlign="center">
              <IconButton
                variant="ghost"
                label={
                  colorMode === "light"
                    ? "Akşam görünümüne geç"
                    : "Gündüz görünümüne geç"
                }
                tooltip={
                  colorMode === "light" ? "Akşam Görünümü" : "Gündüz Görünümü"
                }
                icon={
                  <Icon
                    icon={colorMode === "light" ? Moon : Sun}
                    size="sm"
                  />
                }
                onClick={onToggleColorMode}
              />
              <Button
                variant="primary"
                size="md"
                label="Masa Ayırt"
                onClick={() => handleNav("/rezervasyon")}
              />
            </HStack>
          }
        />
      }
    >
      <VStack gap={0} width="100%">
        {children}

        <Section
          variant="muted"
          dividers={["top"]}
          paddingInline={6}
          paddingBlock={10}
          width="100%"
        >
          <Center axis="horizontal">
            <VStack gap={8} width="100%" maxWidth={1160}>
              <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
                <GridSpan columns={isDesktop ? 5 : 1}>
                  <VStack gap={3} maxWidth={420}>
                    <Heading level={2}>{RESTAURANT_BRAND.name}</Heading>
                    <Text type="body" color="secondary">
                      {RESTAURANT_BRAND.heroSubheadline}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {RESTAURANT_BRAND.address}
                    </Text>
                  </VStack>
                </GridSpan>

                <GridSpan columns={isDesktop ? 3 : 1}>
                  <VStack gap={2}>
                    <Text type="supporting" color="accent" weight="semibold">
                      SAYFALAR
                    </Text>
                    <VStack gap={1.5} hAlign="start">
                      {NAV_LINKS.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          type="body"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav(item.path);
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </VStack>
                  </VStack>
                </GridSpan>

                <GridSpan columns={isDesktop ? 4 : 1}>
                  <VStack gap={3}>
                    <Text type="supporting" color="accent" weight="semibold">
                      SERVİS &amp; REZERVASYON
                    </Text>
                    <VStack gap={1.5}>
                      {OPENING_HOURS.map((row) => (
                        <HStack
                          key={row.id}
                          gap={2}
                          justify="between"
                          vAlign="start"
                        >
                          <Text type="supporting" weight="medium">
                            {row.days}
                          </Text>
                          <Text
                            type="supporting"
                            color="secondary"
                            hasTabularNumbers
                          >
                            {row.hours}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>
                    <Divider />
                    <Text type="supporting" weight="medium" hasTabularNumbers>
                      {RESTAURANT_BRAND.phone} · {RESTAURANT_BRAND.email}
                    </Text>
                  </VStack>
                </GridSpan>
              </Grid>

              <Divider />

              <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
                <Text type="supporting" color="secondary">
                  © {new Date().getFullYear()} Conqueror Karaköy.
                </Text>
                <Text type="supporting" color="secondary">
                  {RESTAURANT_BRAND.dressCode} · {RESTAURANT_BRAND.valetInfo}
                </Text>
              </HStack>
            </VStack>
          </Center>
        </Section>
      </VStack>
    </AppShell>
  );
}
